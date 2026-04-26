import { useRef, useEffect, type CSSProperties } from "react";

interface Props {
  label: string;
  style?: CSSProperties;
}

/**
 * Flashes yellow on every render so you can visually spot re-renders.
 * Shows a cumulative render count.
 */
export function RenderTracker({ label, style }: Props) {
  const renders = useRef(0);
  const boxRef = useRef<HTMLDivElement>(null);
  renders.current += 1;

  useEffect(() => {
    const el = boxRef.current;
    if (!el) return;
    el.style.background = "#facc15";
    const id = setTimeout(() => (el.style.background = ""), 300);
    return () => clearTimeout(id);
  });

  return (
    <div
      ref={boxRef}
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 6,
        padding: "2px 8px",
        borderRadius: 4,
        fontSize: 12,
        border: "1px solid #d1d5db",
        transition: "background 0.3s",
        ...style,
      }}
    >
      <span>🔄</span>
      <span>
        <strong>{label}</strong> rendered <strong>{renders.current}×</strong>
      </span>
    </div>
  );
}
