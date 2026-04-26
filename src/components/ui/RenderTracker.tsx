import { useRef, useEffect } from "react";
import { Box } from "@chakra-ui/react";

export function RenderTracker({ label }: { label: string }) {
  const renders = useRef(0);
  const ref = useRef<HTMLDivElement>(null);
  renders.current += 1;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.style.background = "#facc15";
    el.style.color = "#000";
    const id = setTimeout(() => {
      el.style.background = "";
      el.style.color = "";
    }, 300);
    return () => clearTimeout(id);
  });

  return (
    <Box
      ref={ref}
      as="span"
      display="inline-flex"
      alignItems="center"
      gap="1"
      px={2}
      py="1px"
      borderRadius="md"
      fontSize="xs"
      borderWidth={1}
      width="fit-content"
      style={{ transition: "background 0.3s, color 0.3s" }}
    >
      🔄 <strong>{label}</strong>&nbsp;rendered&nbsp;<strong>{renders.current}×</strong>
    </Box>
  );
}
