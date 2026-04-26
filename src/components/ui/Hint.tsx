import { Box, type BoxProps } from "@chakra-ui/react";
import { type ReactNode } from "react";

export function Hint({ children, ...props }: { children: ReactNode } & BoxProps) {
  return (
    <Box
      fontSize="xs"
      color="fg.muted"
      borderLeft="3px solid"
      borderColor="border"
      pl={3}
      mt={1}
      {...props}
    >
      {children}
    </Box>
  );
}
