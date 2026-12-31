"use client";
import { useState } from "react";
export default function ShadowBuilder({
  title = "Box shadow",
}: { title?: string } = {}) {
  const [blur, set] = useState(24);
  const [y, move] = useState(8);
  const shadow = "0 " + y + "px " + blur + "px #975aff99";
  return (
    <section className="shadow-builder-ui">
      <style>
        {`.shadow-builder-ui {box-sizing:border-box; font:14px/1.5 system-ui; color:inherit; width:100%; max-width:430px; margin:auto}
 .shadow-builder-ui :is(button,input,select,textarea){font:inherit; color:inherit; background:transparent; border:1px solid #948baa80; padding:8px 12px; border-radius:9px; min-width:0; box-sizing:border-box}
 .shadow-builder-ui button{cursor:pointer}
 .shadow-builder-ui .accent{background:#7139d9; color:white; border-color:transparent; font-weight:600}
 .shadow-builder-ui{display:grid; gap:14px; overflow-wrap:anywhere}
.shadow-builder-ui strong{font-size:18px}
.shadow-builder-ui header{display:flex; align-items:center; justify-content:space-between; gap:8px; flex-wrap:wrap}
.shadow-builder-ui label{display:grid; gap:6px}
.shadow-builder-ui input{accent-color:#9059ec}
.shadow-builder-ui button[aria-pressed=true]{background:#7034c9; color:white}
.shadow-builder-ui option{color:#222; background:white}
.shadow-builder-ui button:disabled{opacity:.5}
.shadow-builder-ui output{font-size:18px; font-weight:600}
`}
      </style>
      <strong>{title}</strong>
      <div
        style={{
          boxShadow: shadow,
          margin: "18px auto",
          padding: 24,
          borderRadius: 12,
        }}
      >
        Preview
      </div>
      <label>
        Blur
        <input
          type="range"
          max={60}
          value={blur}
          onChange={(e) => set(+e.target.value)}
        />
      </label>
      <label>
        Offset
        <input
          type="range"
          min={-20}
          max={20}
          value={y}
          onChange={(e) => move(+e.target.value)}
        />
      </label>
      <code>{shadow}</code>
    </section>
  );
}
