import { useState } from "react";
import { VStack, HStack, Text, Input } from "@chakra-ui/react";
import { Card, Button, RenderTracker, CodeBlock, DemoSection, SectionLabel, Hint } from "../components/ui";

function Counter() {
  const [count, setCount] = useState(0);
  return (
    <Card>
      <RenderTracker label="Counter" />
      <Text fontSize="5xl" fontWeight="bold" textAlign="center" py={2}>{count}</Text>
      <HStack justify="center">
        <Button variant="outline" onClick={() => setCount((c) => c - 1)}>−</Button>
        <Button variant="outline" onClick={() => setCount(0)}>Reset</Button>
        <Button variant="outline" onClick={() => setCount((c) => c + 1)}>+</Button>
      </HStack>
      <Hint>
        Each click calls <code>setCount</code> → React schedules a re-render with the new value.
        Watch the tracker flash on every update.
      </Hint>
    </Card>
  );
}

function ObjectState() {
  const [form, setForm] = useState({ name: "", age: "" });

  const update =
    (field: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement>) =>
      setForm((prev) => ({ ...prev, [field]: e.target.value }));

  return (
    <Card>
      <RenderTracker label="ObjectState" />
      <VStack align="stretch" gap={2}>
        <VStack align="stretch" gap={1}>
          <Text fontSize="sm" fontWeight="medium">Name</Text>
          <Input size="sm" value={form.name} onChange={update("name")} placeholder="Alice" />
        </VStack>
        <VStack align="stretch" gap={1}>
          <Text fontSize="sm" fontWeight="medium">Age</Text>
          <Input size="sm" value={form.age} onChange={update("age")} placeholder="30" />
        </VStack>
      </VStack>
      <Text as="pre" fontSize="xs" fontFamily="mono" bg={{ base: "gray.50", _dark: "gray.900" }} p={2} borderRadius="md">
        {JSON.stringify(form, null, 2)}
      </Text>
      <Hint>
        Always spread <code>{`{ ...prev }`}</code> when updating object state —{" "}
        <code>setState</code> replaces the whole object, it doesn't merge fields.
      </Hint>
    </Card>
  );
}

export function UseStateDemo() {
  return (
    <DemoSection
      title="useState"
      color="#6366f1"
      description={
        <>
          <code>useState</code> stores a value between renders and triggers a re-render when updated.
          The yellow flash on each tracker shows exactly when a component re-renders.
        </>
      }
    >
      <SectionLabel>Simple counter</SectionLabel>
      <Counter />
      <CodeBlock>{`const [count, setCount] = useState(0);

// Always use functional update when new value depends on previous
setCount(c => c + 1);`}</CodeBlock>

      <SectionLabel>Object state</SectionLabel>
      <ObjectState />
      <CodeBlock>{`const [form, setForm] = useState({ name: "", age: "" });

// Spread previous state — setState replaces, it does NOT merge
setForm(prev => ({ ...prev, name: "Alice" }));`}</CodeBlock>
    </DemoSection>
  );
}
