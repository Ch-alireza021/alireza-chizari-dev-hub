"use client";
import { useState } from "react";
export default function TextTransform({
  title = "Case converter",
}: { title?: string } = {}) {
  const [text, set] = useState("Hello World");
  return (
    <section className="text-transform-ui">
      <style>
        {`.text-transform-ui {box-sizing:border-box; font:14px/1.5 system-ui; color:inherit; width:100%; max-width:430px; margin:auto}
 .text-transform-ui :is(button,input,select,textarea){font:inherit; color:inherit; background:transparent; border:1px solid #948baa80; padding:8px 12px; border-radius:9px; min-width:0; box-sizing:border-box}
 .text-transform-ui button{cursor:pointer}
 .text-transform-ui .accent{background:#7139d9; color:white; border-color:transparent; font-weight:600}
 .text-transform-ui{display:grid; gap:14px; overflow-wrap:anywhere}
.text-transform-ui strong{font-size:18px}
.text-transform-ui header{display:flex; align-items:center; justify-content:space-between; gap:8px; flex-wrap:wrap}
.text-transform-ui label{display:grid; gap:6px}
.text-transform-ui input{accent-color:#9059ec}
.text-transform-ui button[aria-pressed=true]{background:#7034c9; color:white}
.text-transform-ui option{color:#222; background:white}
.text-transform-ui button:disabled{opacity:.5}
.text-transform-ui output{font-size:18px; font-weight:600}
`}
      </style>
      <strong>{title}</strong>
      <textarea
        rows={3}
        aria-label="Text"
        value={text}
        onChange={(e) => set(e.target.value)}
      />
      <header>
        <button onClick={() => set(text.toUpperCase())}>UPPER</button>
        <button onClick={() => set(text.toLowerCase())}>lower</button>
        <button
          onClick={() => set(text.trim().toLowerCase().replace(/\s+/g, "-"))}
        >
          slug
        </button>
      </header>
    </section>
  );
}
