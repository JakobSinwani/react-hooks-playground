import { Box, Heading, Text } from "@chakra-ui/react";
import { type ReactNode } from "react";

interface DemoSectionProps {
  title: string;
  color?: string;
  description: ReactNode;
  children: ReactNode;
}

export function DemoSection({ title, color = "#6366f1", description, children }: DemoSectionProps) {
  return (
    <Box as="section">
      <Heading
        size="xl"
        mb={3}
        pl={3}
        style={{ borderLeft: `4px solid ${color}`, color }}
      >
        {title}
      </Heading>
      <Text color="fg.muted" mb={6} maxW="2xl" fontSize="sm">
        {description}
      </Text>
      {children}
    </Box>
  );
}

export function SectionLabel({ children }: { children: ReactNode }) {
  return (
    <Text
      fontSize="xs"
      fontWeight="semibold"
      textTransform="uppercase"
      letterSpacing="wider"
      color="fg.muted"
      mt={7}
      mb={2}
    >
      {children}
    </Text>
  );
}
