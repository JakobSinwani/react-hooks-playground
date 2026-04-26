import { type ReactNode } from "react";

interface DemoSectionProps {
  title: string;
  color: string;
  children: ReactNode;
}

export function DemoSection({ title, color, children }: DemoSectionProps) {
  return (
    <section className="demo-section">
      <h2 style={{ borderLeft: `4px solid ${color}`, paddingLeft: 12, color }}>
        {title}
      </h2>
      {children}
    </section>
  );
}

export function CodeBlock({ children }: { children: string }) {
  return (
    <pre className="code-block">
      <code>{children}</code>
    </pre>
  );
}
