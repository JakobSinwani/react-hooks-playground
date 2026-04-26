import { useState, useEffect, useRef } from "react";
import { Text, Input, VStack } from "@chakra-ui/react";
import { Card, Button, RenderTracker, CodeBlock, DemoSection, SectionLabel, Hint, HStack } from "../components/ui";

function Timer() {
  const [seconds, setSeconds] = useState(0);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => clearInterval(id);
  }, [running]);

  return (
    <Card>
      <RenderTracker label="Timer" />
      <Text fontSize="5xl" fontWeight="bold" textAlign="center" py={2}>{seconds}s</Text>
      <HStack justify="center">
        <Button variant="outline" onClick={() => setRunning((r) => !r)}>
          {running ? "Pause" : "Start"}
        </Button>
        <Button variant="outline" onClick={() => { setRunning(false); setSeconds(0); }}>
          Reset
        </Button>
      </HStack>
      <Hint>
        The <code>return {"() => clearInterval(id)"}</code> cleanup fires when the effect
        re-runs or the component unmounts — preventing memory leaks.
      </Hint>
    </Card>
  );
}

function WindowSize() {
  const [size, setSize] = useState({ w: window.innerWidth, h: window.innerHeight });

  useEffect(() => {
    const handler = () => setSize({ w: window.innerWidth, h: window.innerHeight });
    window.addEventListener("resize", handler);
    return () => window.removeEventListener("resize", handler);
  }, []);

  return (
    <Card>
      <RenderTracker label="WindowSize" />
      <Text fontSize="3xl" fontWeight="bold" textAlign="center" py={2}>
        {size.w} × {size.h}
      </Text>
      <Hint>
        Empty <code>[]</code> dependency array → effect runs <em>once</em> on mount, cleanup on unmount.
        Resize the browser to see the value update.
      </Hint>
    </Card>
  );
}

function DepsExample() {
  const [query, setQuery] = useState("");
  const [log, setLog] = useState<string[]>([]);
  const count = useRef(0);

  useEffect(() => {
    count.current += 1;
    setLog((l) => [...l.slice(-4), `Effect #${count.current}: query="${query}"`]);
  }, [query]);

  return (
    <Card>
      <RenderTracker label="DepsExample" />
      <VStack align="stretch" gap={1}>
        <Text fontSize="sm" fontWeight="medium">Search query</Text>
        <Input size="sm" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Type to trigger effect…" />
      </VStack>
      <VStack align="stretch" gap={0} fontSize="xs" fontFamily="mono">
        {log.map((l, i) => <Text key={i}>{l}</Text>)}
      </VStack>
      <Hint>
        Effect only fires when <code>query</code> changes, not on every render.
      </Hint>
    </Card>
  );
}

export function UseEffectDemo() {
  return (
    <DemoSection
      title="useEffect"
      color="#8b5cf6"
      description={
        <>
          <code>useEffect</code> synchronises a component with an external system (timers, DOM events,
          network). The dependency array controls <em>when</em> it re-runs.
        </>
      }
    >
      <SectionLabel>Interval timer — with cleanup</SectionLabel>
      <Timer />
      <CodeBlock>{`useEffect(() => {
  if (!running) return;
  const id = setInterval(() => setSeconds(s => s + 1), 1000);
  return () => clearInterval(id); // ← cleanup on re-run / unmount
}, [running]);`}</CodeBlock>

      <SectionLabel>Window resize — run once on mount</SectionLabel>
      <WindowSize />
      <CodeBlock>{`useEffect(() => {
  const handler = () => setSize({ w: innerWidth, h: innerHeight });
  window.addEventListener("resize", handler);
  return () => window.removeEventListener("resize", handler);
}, []); // empty array = mount/unmount only`}</CodeBlock>

      <SectionLabel>Dependency array demo</SectionLabel>
      <DepsExample />
      <CodeBlock>{`useEffect(() => {
  console.log("query changed:", query);
}, [query]); // re-runs ONLY when query changes`}</CodeBlock>
    </DemoSection>
  );
}
