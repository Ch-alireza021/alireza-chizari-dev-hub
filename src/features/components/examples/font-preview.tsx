"use client";
import { useState } from "react";
export default function FontPreview({
  title = "Typography",
}: { title?: string } = {}) {
  const [size, set] = useState(28);
  const [bold, toggle] = useState(false);
  return (
    <section className="font-preview-ui">
      <style>
        {`.font-preview-ui {box-sizing:border-box; font:14px/1.5 system-ui; color:inherit; width:100%; max-width:430px; margin:auto}
 .font-preview-ui :is(button,input,select,textarea){font:inherit; color:inherit; background:transparent; border:1px solid #948baa80; padding:8px 12px; border-radius:9px; min-width:0; box-sizing:border-box}
 .font-preview-ui button{cursor:pointer}
 .font-preview-ui .accent{background:#7139d9; color:white; border-color:transparent; font-weight:600}
 .font-preview-ui{display:grid; gap:14px; overflow-wrap:anywhere}
.font-preview-ui strong{font-size:18px}
.font-preview-ui header{display:flex; align-items:center; justify-content:space-between; gap:8px; flex-wrap:wrap}
.font-preview-ui label{display:grid; gap:6px}
.font-preview-ui input{accent-color:#9059ec}
.font-preview-ui button[aria-pressed=true]{background:#7034c9; color:white}
.font-preview-ui option{color:#222; background:white}
.font-preview-ui button:disabled{opacity:.5}
.font-preview-ui output{font-size:18px; font-weight:600}
`}
      </style>
      <strong>{title}</strong>
      <p style={{ fontSize: size, fontWeight: bold ? 700 : 400 }}>
        Design systems
      </p>
      <label>
        {size}px
        <input
          type="range"
          min={14}
          max={48}
          value={size}
          onChange={(e) => set(+e.target.value)}
        />
      </label>
      <button aria-pressed={bold} onClick={() => toggle(!bold)}>
        Bold
      </button>
    </section>
  );
}
