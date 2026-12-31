"use client";

export interface AccordionProps {
  title?: string;
  children?: React.ReactNode;
}

export default function Accordion({
  title = "What is Chizari UI?",
  children = "A gallery of reusable React components.",
}: AccordionProps) {
  return (
    <details
      style={{
        maxWidth: 420,
        margin: "auto",
        padding: 16,
        border: "1px solid currentColor",
        borderRadius: 10,
      }}
    >
      <summary style={{ cursor: "pointer" }}>{title}</summary>
      <p style={{ marginTop: 12 }}>{children}</p>
    </details>
  );
}
