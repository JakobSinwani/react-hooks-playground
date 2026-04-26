import { Box } from "@chakra-ui/react";

export function CodeBlock({ children }: { children: string }) {
  return (
    <Box
      as="pre"
      bg={{ base: "gray.50", _dark: "gray.900" }}
      borderWidth={1}
      borderRadius="md"
      p={4}
      fontSize="xs"
      fontFamily="mono"
      lineHeight={1.7}
      overflowX="auto"
      my={1}
      color={{ base: "gray.800", _dark: "gray.100" }}
    >
      {children}
    </Box>
  );
}
