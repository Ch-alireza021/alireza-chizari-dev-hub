"use client";
import { useState } from "react";
export default function ColorPicker({
  title = "Brand color",
}: { title?: string } = {}) {
  const [color, set] = useState("#9158ef");
  return (
    <section className="color-picker-ui">
      <style>
        {`.color-picker-ui {box-sizing:border-box; font:14px/1.5 system-ui; color:inherit; width:100%; max-width:430px; margin:auto}
 .color-picker-ui :is(button,input,select,textarea){font:inherit; color:inherit; background:transparent; border:1px solid #948baa80; padding:8px 12px; border-radius:9px; min-width:0; box-sizing:border-box}
 .color-picker-ui button{cursor:pointer}
 .color-picker-ui .accent{background:#7139d9; color:white; border-color:transparent; font-weight:600}
 .color-picker-ui{display:grid; gap:14px; overflow-wrap:anywhere}
.color-picker-ui strong{font-size:18px}
.color-picker-ui header{display:flex; align-items:center; justify-content:space-between; gap:8px; flex-wrap:wrap}
.color-picker-ui label{display:grid; gap:6px}
.color-picker-ui input{accent-color:#9059ec}
.color-picker-ui button[aria-pressed=true]{background:#7034c9; color:white}
.color-picker-ui option{color:#222; background:white}
.color-picker-ui button:disabled{opacity:.5}
.color-picker-ui output{font-size:18px; font-weight:600}
.color-picker-ui input{width:100%; height:100px; padding:0; border:0}
.color-picker-ui button{height:32px; width:32px}
`}
      </style>
      <strong>{title}</strong>
      <input
        type="color"
        aria-label="Brand color"
        value={color}
        onChange={(e) => set(e.target.value)}
      />
      <header>
        {["#5057d6", "#9158ef", "#dd4578", "#3b9682"].map((c) => (
          <button
            style={{ background: c }}
            key={c}
            aria-label={c}
            onClick={() => set(c)}
          />
        ))}
        <output>{color}</output>
      </header>
    </section>
  );
}
