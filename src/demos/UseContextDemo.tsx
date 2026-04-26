import { createContext, useContext, useState, type ReactNode } from "react";
import { Text, Input, VStack } from "@chakra-ui/react";
import { useColorMode } from "../components/ui/colorMode";
import { Card, Button, RenderTracker, CodeBlock, DemoSection, SectionLabel, Hint } from "../components/ui";

// ── Local context scoped to this demo ────────────────────────────────────────
interface UserCtx {
  user: string;
  setUser: (u: string) => void;
}
const UserContext = createContext<UserCtx | null>(null);

function UserProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState("Guest");
  return (
    <UserContext.Provider value={{ user, setUser }}>
      {children}
    </UserContext.Provider>
  );
}

function useUser() {
  const ctx = useContext(UserContext);
  if (!ctx) throw new Error("useUser must be inside UserProvider");
  return ctx;
}

function UserDisplay() {
  const { user } = useUser();
  return (
    <Card>
      <RenderTracker label="UserDisplay" />
      <Text fontSize="sm">
        Logged in as: <strong>{user}</strong>
      </Text>
      <Hint>
        Reads from context — re-renders only when <code>user</code> changes, not
        when unrelated state elsewhere changes.
      </Hint>
    </Card>
  );
}

function UserEditor() {
  const { user, setUser } = useUser();
  return (
    <Card>
      <RenderTracker label="UserEditor" />
      <VStack align="stretch" gap={1}>
        <Text fontSize="sm" fontWeight="medium">Change username</Text>
        <Input size="sm" value={user} onChange={(e) => setUser(e.target.value)} />
      </VStack>
    </Card>
  );
}

// ── Chakra's color mode as "global context" example ───────────────────────────
function ColorModeDemo() {
  const { colorMode, toggleColorMode } = useColorMode();
  return (
    <Card>
      <RenderTracker label="ColorModeDemo" />
      <Text fontSize="sm">
        Chakra color mode: <strong>{colorMode}</strong>
      </Text>
      <Button variant="outline" onClick={toggleColorMode} w="fit-content">
        Toggle theme
      </Button>
      <Hint>
        <code>useColorMode()</code> reads from Chakra's internal context — the same pattern
        as any custom context. The <code>ChakraProvider</code> in <code>main.tsx</code> is
        the Provider that makes it available everywhere without prop drilling.
      </Hint>
    </Card>
  );
}

export function UseContextDemo() {
  return (
    <DemoSection
      title="useContext"
      color="#ec4899"
      description={
        <>
          <code>useContext</code> lets any component in the tree read (and update) shared state
          without passing props through every layer. The Provider defines the boundary.
        </>
      }
    >
      <SectionLabel>Local UserContext — provider scoped to this demo</SectionLabel>
      <UserProvider>
        <VStack align="stretch" gap={3}>
          <UserDisplay />
          <UserEditor />
        </VStack>
      </UserProvider>
      <CodeBlock>{`const UserContext = createContext<UserCtx | null>(null);

function UserProvider({ children }) {
  const [user, setUser] = useState("Guest");
  return (
    <UserContext.Provider value={{ user, setUser }}>
      {children}
    </UserContext.Provider>
  );
}

// Any component inside UserProvider:
const { user } = useContext(UserContext);`}</CodeBlock>

      <SectionLabel>Global context — Chakra's color mode (wraps whole app)</SectionLabel>
      <ColorModeDemo />
      <CodeBlock>{`// main.tsx — provider wraps the entire app
<ChakraProvider value={defaultSystem}>
  <RouterProvider router={router} />
</ChakraProvider>

// Any component anywhere in the tree:
const { colorMode, toggleColorMode } = useColorMode();`}</CodeBlock>
    </DemoSection>
  );
}
