import { useState, useMemo, useCallback, useRef, memo } from "react";
import { Text, VStack } from "@chakra-ui/react";
import { Card, Button, RenderTracker, CodeBlock, DemoSection, SectionLabel, Hint } from "../components/ui";

// ── useMemo ───────────────────────────────────────────────────────────────────
function expensiveFilter(list: number[], threshold: number): number[] {
  const start = performance.now();
  while (performance.now() - start < 50) { /* spin to simulate cost */ }
  return list.filter((n) => n >= threshold);
}

function MemoDemo() {
  const [threshold, setThreshold] = useState(50);
  const [unrelated, setUnrelated] = useState(0);
  const computeCount = useRef(0);

  const list = useMemo(() => Array.from({ length: 200 }, (_, i) => i + 1), []);

  const filtered = useMemo(() => {
    computeCount.current += 1;
    return expensiveFilter(list, threshold);
  }, [list, threshold]);

  return (
    <Card>
      <RenderTracker label="MemoDemo" />
      <Text fontSize="sm">
        Computed <strong>{computeCount.current}×</strong> — unrelated counter:{" "}
        <strong>{unrelated}</strong>
      </Text>
      <VStack align="stretch" gap={1}>
        <Text fontSize="sm" fontWeight="medium">Threshold: {threshold}</Text>
        <input
          type="range"
          min={1}
          max={200}
          value={threshold}
          onChange={(e) => setThreshold(Number(e.target.value))}
          style={{ width: "100%" }}
        />
      </VStack>
      <Button variant="outline" w="fit-content" onClick={() => setUnrelated((c) => c + 1)}>
        Trigger unrelated re-render
      </Button>
      <Text fontSize="xs" color="fg.muted">
        Results ({filtered.length}): {filtered.slice(0, 10).join(", ")}
        {filtered.length > 10 ? "…" : ""}
      </Text>
      <Hint>
        Click "Trigger unrelated re-render" repeatedly — the compute count stays
        the same because <code>threshold</code> didn't change.
      </Hint>
    </Card>
  );
}

// ── useCallback ───────────────────────────────────────────────────────────────
function ChildButton({ onClick, label }: { onClick: () => void; label: string }) {
  const renders = useRef(0);
  renders.current += 1;
  return (
    <Button
      variant="outline"
      onClick={onClick}
      size="sm"
      bg={renders.current > 1 ? "yellow.100" : undefined}
    >
      {label} ({renders.current}×)
    </Button>
  );
}
const MemoizedChild = memo(ChildButton);

function CallbackDemo() {
  const [countA, setCountA] = useState(0);
  const [countB, setCountB] = useState(0);

  const incrementA = useCallback(() => setCountA((c) => c + 1), []);
  const incrementB = () => setCountB((c) => c + 1);

  return (
    <Card>
      <RenderTracker label="CallbackDemo" />
      <Text fontSize="sm">A: <strong>{countA}</strong> | B: <strong>{countB}</strong></Text>
      <VStack align="stretch" gap={2}>
        <MemoizedChild onClick={incrementA} label="Stable — useCallback + memo" />
        <MemoizedChild onClick={incrementB} label="Unstable — no useCallback" />
      </VStack>
      <Hint>
        Both buttons update the parent. The "Unstable" child re-renders every time the parent
        does because its <code>onClick</code> prop is a new function on each render.
        The "Stable" one only re-renders when you click it directly.
      </Hint>
    </Card>
  );
}

export function UseMemoCallbackDemo() {
  return (
    <DemoSection
      title="useMemo & useCallback"
      color="#f59e0b"
      description={
        <>
          Both hooks <em>memoize</em> across renders. <code>useMemo</code> caches a computed{" "}
          <strong>value</strong>; <code>useCallback</code> caches a <strong>function reference</strong>.
          Both only re-compute when their dependencies change.
        </>
      }
    >
      <SectionLabel>useMemo — skip expensive calculations</SectionLabel>
      <MemoDemo />
      <CodeBlock>{`const filtered = useMemo(() => {
  return expensiveFilter(list, threshold); // only runs when threshold changes
}, [list, threshold]);`}</CodeBlock>

      <SectionLabel>useCallback + React.memo — stable function references</SectionLabel>
      <CallbackDemo />
      <CodeBlock>{`// Stable: same function reference across renders
const incrementA = useCallback(() => setCountA(c => c + 1), []);

// Unstable: brand-new function created on every render
const incrementB = () => setCountB(c => c + 1);

// memo() skips re-render if all props are referentially equal
const MemoizedChild = memo(ChildButton);`}</CodeBlock>
    </DemoSection>
  );
}
