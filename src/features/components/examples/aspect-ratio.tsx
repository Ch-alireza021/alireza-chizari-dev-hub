"use client";
import { useState } from "react";
export default function AspectRatio({
  title = "Image dimensions",
}: { title?: string } = {}) {
  const [w, set] = useState(1920);
  const [r, pick] = useState(16 / 9);
  return (
    <section className="aspect-ratio-ui">
      <style>{`.aspect-ratio-ui {box-sizing:border-box;font:14px/1.5 system-ui;color:inherit;width:100%;max-width:430px;margin:auto} .aspect-ratio-ui :is(button,input,select,textarea){font:inherit;color:inherit;background:transparent;border:1px solid #948baa80;padding:8px 12px;border-radius:9px;min-width:0;box-sizing:border-box} .aspect-ratio-ui button{cursor:pointer} .aspect-ratio-ui .accent{background:#7139d9;color:white;border-color:transparent;font-weight:600} .aspect-ratio-ui{display:grid;gap:14px;overflow-wrap:anywhere}.aspect-ratio-ui strong{font-size:18px}.aspect-ratio-ui header{display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap}.aspect-ratio-ui label{display:grid;gap:6px}.aspect-ratio-ui input{accent-color:#9059ec}.aspect-ratio-ui button[aria-pressed=true]{background:#7034c9;color:white}.aspect-ratio-ui option{color:#222;background:white}.aspect-ratio-ui button:disabled{opacity:.5}.aspect-ratio-ui output{font-size:18px;font-weight:600}`}</style>
      <strong>{title}</strong>
      <header>
        {[
          [16, 9],
          [4, 3],
          [1, 1],
          [9, 16],
        ].map(([x, y]) => (
          <button
            key={x}
            aria-pressed={x / y === r}
            onClick={() => pick(x / y)}
          >
            {x}:{y}
          </button>
        ))}
      </header>
      <label>
        Width
        <input
          type="number"
          value={w}
          onChange={(e) => set(Math.max(0, +e.target.value))}
        />
      </label>
      <output>
        {w} × {Math.round(w / r)} px
      </output>
    </section>
  );
}
