import {
  useQuery,
  useMutation,
  useQueryClient,
  QueryClient,
  QueryClientProvider,
} from "@tanstack/react-query";
import { useState } from "react";
import { Text, VStack, Spinner, Input } from "@chakra-ui/react";
import { Card, Button, CodeBlock, DemoSection, SectionLabel, Hint, HStack } from "../components/ui";

interface Post { id: number; title: string; body: string; }

async function fetchPost(id: number): Promise<Post> {
  const res = await fetch(`https://jsonplaceholder.typicode.com/posts/${id}`);
  if (!res.ok) throw new Error("Network error");
  return res.json();
}

async function fetchPosts(): Promise<Post[]> {
  const res = await fetch("https://jsonplaceholder.typicode.com/posts?_limit=5");
  if (!res.ok) throw new Error("Network error");
  return res.json();
}

async function createPost(data: Omit<Post, "id">): Promise<Post> {
  const res = await fetch("https://jsonplaceholder.typicode.com/posts", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  return res.json();
}

function PostFetcher() {
  const [postId, setPostId] = useState(1);
  const { data, isLoading, isError, isFetching, error } = useQuery({
    queryKey: ["post", postId],
    queryFn: () => fetchPost(postId),
    staleTime: 30_000,
  });

  return (
    <Card>
      <HStack flexWrap="wrap">
        {[1, 2, 3, 4, 5].map((id) => (
          <Button
            key={id}
            variant={postId === id ? "solid" : "outline"}
            colorPalette={postId === id ? "purple" : undefined}
            onClick={() => setPostId(id)}
          >
            Post {id}
          </Button>
        ))}
      </HStack>

      {isLoading && <Spinner size="sm" />}
      {isError && <Text color="red.500" fontSize="sm">Error: {(error as Error).message}</Text>}
      {data && (
        <VStack align="stretch" gap={1}>
          {isFetching && <Text fontSize="xs" color="fg.muted">Refreshing…</Text>}
          <Text fontSize="sm"><strong>#{data.id}</strong> {data.title}</Text>
          <Text fontSize="xs" color="fg.muted">{data.body}</Text>
        </VStack>
      )}
      <Hint>
        Switch posts — cached results load instantly. A fresh fetch only happens after
        the 30s <code>staleTime</code> window expires.
      </Hint>
    </Card>
  );
}

function PostCreator() {
  const queryClient = useQueryClient();
  const [title, setTitle] = useState("");
  const [created, setCreated] = useState<Post | null>(null);

  const mutation = useMutation({
    mutationFn: (t: string) => createPost({ title: t, body: "Demo post" }),
    onSuccess: (data) => {
      setCreated(data);
      setTitle("");
      queryClient.invalidateQueries({ queryKey: ["posts"] });
    },
  });

  return (
    <Card>
      <VStack align="stretch" gap={1}>
        <Text fontSize="sm" fontWeight="medium">Post title</Text>
        <Input size="sm" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="My new post…" />
      </VStack>
      <Button
        variant="solid"
        colorPalette="blue"
        w="fit-content"
        disabled={mutation.isPending || !title}
        onClick={() => mutation.mutate(title)}
      >
        {mutation.isPending ? "Creating…" : "Create Post"}
      </Button>
      {mutation.isError && (
        <Text color="red.500" fontSize="sm">Error: {(mutation.error as Error).message}</Text>
      )}
      {created && (
        <Text fontSize="sm" color="green.600">
          Created #{created.id}: "{created.title}"
        </Text>
      )}
      <Hint>
        <code>useMutation</code> manages loading / error / success states for writes,
        and can invalidate queries on success to trigger a refetch.
      </Hint>
    </Card>
  );
}

function PostsList() {
  const { data, isLoading } = useQuery({
    queryKey: ["posts"],
    queryFn: fetchPosts,
    staleTime: 60_000,
  });

  return (
    <Card>
      {isLoading ? (
        <Spinner size="sm" />
      ) : (
        <VStack as="ul" align="stretch" gap={1} fontSize="sm" listStyleType="none" pl={0}>
          {data?.map((p) => (
            <Text as="li" key={p.id}>
              <strong>#{p.id}</strong> {p.title}
            </Text>
          ))}
        </VStack>
      )}
      <Hint>
        Cached under the <code>["posts"]</code> key. Creating a post above invalidates
        this cache, triggering an automatic refetch.
      </Hint>
    </Card>
  );
}

const queryClient = new QueryClient();

export function ReactQueryDemo() {
  return (
    <QueryClientProvider client={queryClient}>
      <DemoSection
        title="React Query (TanStack)"
        color="#0ea5e9"
        description={
          <>
            TanStack Query manages server state — fetching, caching, background updates,
            and mutations — so you don't need to juggle <code>useEffect</code> +{" "}
            <code>useState</code> for every API call.
          </>
        }
      >
        <SectionLabel>useQuery — fetch & cache</SectionLabel>
        <PostFetcher />
        <CodeBlock>{`const { data, isLoading, isFetching } = useQuery({
  queryKey: ["post", postId],   // changes here trigger a refetch
  queryFn: () => fetchPost(postId),
  staleTime: 30_000,            // treat as fresh for 30s
});`}</CodeBlock>

        <SectionLabel>useMutation — write operations</SectionLabel>
        <PostCreator />
        <CodeBlock>{`const mutation = useMutation({
  mutationFn: (title: string) => createPost({ title }),
  onSuccess: () => {
    queryClient.invalidateQueries({ queryKey: ["posts"] });
  },
});

mutation.mutate("My new post");
// mutation.isPending / isError / isSuccess / data`}</CodeBlock>

        <SectionLabel>Cached posts list</SectionLabel>
        <PostsList />
      </DemoSection>
    </QueryClientProvider>
  );
}
