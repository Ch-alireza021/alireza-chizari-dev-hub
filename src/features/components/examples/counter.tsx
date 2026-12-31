"use client";

import { useState } from "react";

export interface CounterProps {
  initial?: number;
  step?: number;
}

export default function Counter({ initial = 0, step = 1 }: CounterProps) {
  const [count, setCount] = useState(initial);
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        gap: 16,
      }}
    >
      <button
        type="button"
        aria-label="Decrease"
        onClick={() => setCount(count - step)}
      >
        −
      </button>
      <output aria-live="polite" style={{ fontSize: 24 }}>
        {count}
      </output>
      <button
        type="button"
        aria-label="Increase"
        onClick={() => setCount(count + step)}
      >
        +
      </button>
    </div>
  );
}
