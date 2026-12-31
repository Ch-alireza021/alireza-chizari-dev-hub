"use client";

import { useState } from "react";

export interface ActionButtonProps {
  label?: string;
  activeLabel?: string;
}

export default function ActionButton({
  label = "Save",
  activeLabel = "Saved",
}: ActionButtonProps) {
  const [active, setActive] = useState(false);
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={() => setActive(!active)}
      style={{
        display: "block",
        margin: "auto",
        padding: "9px 18px",
        border: 0,
        borderRadius: 8,
        background: "#6e28cc",
        color: "#fff",
      }}
    >
      {active ? activeLabel : label}
    </button>
  );
}
