import { Box, Flex, Heading, Text, VStack, IconButton } from "@chakra-ui/react";
import { useColorMode } from "../ui/colorMode";
import { NavLink, Outlet } from "react-router-dom";

const NAV_ROUTES = [
  { path: "/use-state",     label: "useState",             color: "#6366f1" },
  { path: "/use-effect",    label: "useEffect",            color: "#8b5cf6" },
  { path: "/use-context",   label: "useContext",           color: "#ec4899" },
  { path: "/use-memo",      label: "useMemo & useCallback",color: "#f59e0b" },
  { path: "/custom-hooks",  label: "Custom Hooks",         color: "#10b981" },
  { path: "/react-query",   label: "React Query",          color: "#0ea5e9" },
  { path: "/hook-form",     label: "React Hook Form",      color: "#f43f5e" },
] as const;

function ColorModeToggle() {
  const { colorMode, toggleColorMode } = useColorMode();
  return (
    <IconButton
      aria-label="Toggle color mode"
      variant="ghost"
      size="sm"
      onClick={toggleColorMode}
    >
      {colorMode === "light" ? "🌙" : "☀️"}
    </IconButton>
  );
}

function SidebarNavItem({ path, label, color }: (typeof NAV_ROUTES)[number]) {
  return (
    <NavLink to={path} end>
      {({ isActive }) => (
        <Box
          px={3}
          py="7px"
          borderRadius="md"
          fontSize="sm"
          fontWeight={isActive ? "semibold" : "medium"}
          cursor="pointer"
          userSelect="none"
          transition="all 0.15s"
          style={{
            color: isActive ? color : undefined,
            background: isActive ? `${color}18` : "transparent",
            borderLeft: `3px solid ${isActive ? color : "transparent"}`,
          }}
          _hover={{ bg: "bg.subtle" }}
        >
          {label}
        </Box>
      )}
    </NavLink>
  );
}

export function AppShell() {
  return (
    <Flex minH="100vh">
      {/* Sidebar */}
      <Box
        as="nav"
        w="230px"
        flexShrink={0}
        borderRightWidth={1}
        py={6}
        px={3}
        display="flex"
        flexDirection="column"
        position="sticky"
        top={0}
        h="100vh"
        overflowY="auto"
      >
        <Box px={2} mb={6}>
          <Heading size="md" fontWeight="700" letterSpacing="tight">
            React Hooks
          </Heading>
          <Text fontSize="xs" color="fg.muted" mt={1}>
            Interactive demo project
          </Text>
        </Box>

        <Text
          fontSize="10px"
          fontWeight="semibold"
          textTransform="uppercase"
          letterSpacing="wider"
          color="fg.muted"
          px={2}
          mb={2}
        >
          Demos
        </Text>

        <VStack align="stretch" gap={0.5} flex={1}>
          {NAV_ROUTES.map((r) => (
            <SidebarNavItem key={r.path} {...r} />
          ))}
        </VStack>

        <Box px={2} pt={4} borderTopWidth={1} mt={4} display="flex" justifyContent="space-between" alignItems="center">
          <Text fontSize="xs" color="fg.muted">Theme</Text>
          <ColorModeToggle />
        </Box>
      </Box>

      {/* Main content */}
      <Box flex={1} overflowY="auto" py={10} px={10} maxW="720px">
        <Outlet />
      </Box>
    </Flex>
  );
}
