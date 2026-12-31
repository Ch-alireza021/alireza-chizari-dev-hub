"use client";
import { useState } from "react";
export default function SizePicker({
  title = "Select a size",
}: { title?: string } = {}) {
  const [size, pick] = useState(1);
  return (
    <section className="size-picker-ui">
      <style>
        {`.size-picker-ui {box-sizing:border-box; font:14px/1.5 system-ui; color:inherit; width:100%; max-width:430px; margin:auto}
 .size-picker-ui :is(button,input,select,textarea){font:inherit; color:inherit; background:transparent; border:1px solid #948baa80; padding:8px 12px; border-radius:9px; min-width:0; box-sizing:border-box}
 .size-picker-ui button{cursor:pointer}
 .size-picker-ui .accent{background:#7139d9; color:white; border-color:transparent; font-weight:600}
 .size-picker-ui{display:grid; gap:14px; overflow-wrap:anywhere}
.size-picker-ui strong{font-size:18px}
.size-picker-ui header{display:flex; align-items:center; justify-content:space-between; gap:8px; flex-wrap:wrap}
.size-picker-ui label{display:grid; gap:6px}
.size-picker-ui input{accent-color:#9059ec}
.size-picker-ui button[aria-pressed=true]{background:#7034c9; color:white}
.size-picker-ui option{color:#222; background:white}
.size-picker-ui button:disabled{opacity:.5}
.size-picker-ui output{font-size:18px; font-weight:600}
`}
      </style>
      <strong>{title}</strong>
      <header>
        {["XS", "S", "M", "L", "XL"].map((s, i) => (
          <button
            key={s}
            disabled={i === 3}
            aria-pressed={size === i}
            onClick={() => pick(i)}
          >
            {s}
          </button>
        ))}
      </header>
      <output>Chest · {84 + size * 4} cm</output>
      <small>Grey sizes are out of stock.</small>
    </section>
  );
}
