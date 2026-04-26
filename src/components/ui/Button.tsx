import { Button as ChakraButton, type ButtonProps } from "@chakra-ui/react";

export function Button({ size = "sm", ...props }: ButtonProps) {
  return <ChakraButton size={size} {...props} />;
}
