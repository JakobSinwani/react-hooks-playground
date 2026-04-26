import { Card as ChakraCard, type CardRootProps } from "@chakra-ui/react";
import { type ReactNode } from "react";

interface Props extends CardRootProps {
  children: ReactNode;
}

export function Card({ children, ...props }: Props) {
  return (
    <ChakraCard.Root variant="outline" size="sm" {...props}>
      <ChakraCard.Body display="flex" flexDirection="column" gap={3}>
        {children}
      </ChakraCard.Body>
    </ChakraCard.Root>
  );
}
