import { useState } from "react";
import { Text, Input, VStack } from "@chakra-ui/react";
import { useDebounce } from "../hooks/useDebounce";
import { useLocalStorage } from "../hooks/useLocalStorage";
import { useWindowSize } from "../hooks/useWindowSize";
import { Card, Button, RenderTracker, CodeBlock, DemoSection, SectionLabel, Hint } from "../components/ui";

function DebounceDemo() {
  const [input, setInput] = useState("");
  const debounced = useDebounce(input, 500);

  return (
    <Card>
      <RenderTracker label="DebounceDemo" />
      <VStack align="stretch" gap={1}>
        <Text fontSize="sm" fontWeight="medium">Type something (500ms debounce)</Text>
        <Input size="sm" value={input} onChange={(e) => setInput(e.target.value)} placeholder="Start typing…" />
      </VStack>
      <Text fontSize="xs" fontFamily="mono">
        Raw: <strong>{input || "—"}</strong>
      </Text>
      <Text fontSize="xs" fontFamily="mono">
        Debounced: <strong>{debounced || "—"}</strong>
      </Text>
      <Hint>
        The debounced value only updates 500ms after you stop typing — ideal for
        search inputs to avoid an API call on every keystroke.
      </Hint>
    </Card>
  );
}

function LocalStorageDemo() {
  const [name, setName, removeName] = useLocalStorage("demo-name", "");

  return (
    <Card>
      <RenderTracker label="LocalStorageDemo" />
      <VStack align="stretch" gap={1}>
        <Text fontSize="sm" fontWeight="medium">Your name (persisted in localStorage)</Text>
        <Input size="sm" value={name} onChange={(e) => setName(e.target.value)} placeholder="Enter a name…" />
      </VStack>
      <Button variant="outline" size="sm" w="fit-content" onClick={removeName}>
        Clear
      </Button>
      <Hint>
        Refresh the page — your name is still there. The hook reads from{" "}
        <code>localStorage</code> during initialisation via a lazy initial state function.
      </Hint>
    </Card>
  );
}

function WindowSizeDemo() {
  const { width, height } = useWindowSize();
  return (
    <Card>
      <RenderTracker label="WindowSizeDemo" />
      <Text fontSize="3xl" fontWeight="bold" textAlign="center" py={2}>
        {width} × {height}
      </Text>
      <Hint>
        <code>useWindowSize</code> encapsulates the resize listener. Any component calls the
        hook and gets live dimensions — no event listener boilerplate in the component body.
      </Hint>
    </Card>
  );
}

export function CustomHooksDemo() {
  return (
    <DemoSection
      title="Custom Hooks"
      color="#10b981"
      description={
        <>
          Custom hooks are plain functions whose names start with <code>use</code>. They let
          you extract and reuse stateful logic, keeping components clean and the logic
          independently testable.
        </>
      }
    >
      <SectionLabel>useDebounce</SectionLabel>
      <DebounceDemo />
      <CodeBlock>{`function useDebounce<T>(value: T, delay: number): T {
  const [debounced, setDebounced] = useState(value);
  useEffect(() => {
    const id = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(id);
  }, [value, delay]);
  return debounced;
}

const debounced = useDebounce(searchInput, 500);`}</CodeBlock>

      <SectionLabel>useLocalStorage</SectionLabel>
      <LocalStorageDemo />
      <CodeBlock>{`function useLocalStorage<T>(key: string, initialValue: T) {
  const [stored, setStored] = useState<T>(() => {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : initialValue;
  });
  const setValue = (value: T) => {
    setStored(value);
    localStorage.setItem(key, JSON.stringify(value));
  };
  return [stored, setValue] as const;
}`}</CodeBlock>

      <SectionLabel>useWindowSize</SectionLabel>
      <WindowSizeDemo />
      <CodeBlock>{`function useWindowSize() {
  const [size, setSize] = useState({ width: innerWidth, height: innerHeight });
  useEffect(() => {
    const h = () => setSize({ width: innerWidth, height: innerHeight });
    window.addEventListener("resize", h);
    return () => window.removeEventListener("resize", h);
  }, []);
  return size;
}`}</CodeBlock>
    </DemoSection>
  );
}
