"use client";
import { useState } from "react";
export default function GradientBuilder({
  title = "Gradient builder",
}: { title?: string } = {}) {
  const [start, a] = useState("#5c3cd6");
  const [end, b] = useState("#ff799b");
  const [angle, set] = useState(110);
  const gradient =
    "linear-gradient(" + angle + "deg, " + start + ", " + end + ")";
  return (
    <section className="gradient-builder-ui">
      <style>
        {`.gradient-builder-ui {box-sizing:border-box; font:14px/1.5 system-ui; color:inherit; width:100%; max-width:430px; margin:auto}
 .gradient-builder-ui :is(button,input,select,textarea){font:inherit; color:inherit; background:transparent; border:1px solid #948baa80; padding:8px 12px; border-radius:9px; min-width:0; box-sizing:border-box}
 .gradient-builder-ui button{cursor:pointer}
 .gradient-builder-ui .accent{background:#7139d9; color:white; border-color:transparent; font-weight:600}
 .gradient-builder-ui{display:grid; gap:14px; overflow-wrap:anywhere}
.gradient-builder-ui strong{font-size:18px}
.gradient-builder-ui header{display:flex; align-items:center; justify-content:space-between; gap:8px; flex-wrap:wrap}
.gradient-builder-ui label{display:grid; gap:6px}
.gradient-builder-ui input{accent-color:#9059ec}
.gradient-builder-ui button[aria-pressed=true]{background:#7034c9; color:white}
.gradient-builder-ui option{color:#222; background:white}
.gradient-builder-ui button:disabled{opacity:.5}
.gradient-builder-ui output{font-size:18px; font-weight:600}
.gradient-builder-ui input[type=color]{padding:0}
`}
      </style>
      <strong>{title}</strong>
      <div style={{ background: gradient, height: 110, borderRadius: 14 }} />
      <header>
        <input
          aria-label="Start"
          type="color"
          value={start}
          onChange={(e) => a(e.target.value)}
        />
        <input
          aria-label="Angle"
          type="range"
          max={360}
          value={angle}
          onChange={(e) => set(+e.target.value)}
        />
        <input
          aria-label="End"
          type="color"
          value={end}
          onChange={(e) => b(e.target.value)}
        />
      </header>
      <code>{gradient}</code>
    </section>
  );
}
