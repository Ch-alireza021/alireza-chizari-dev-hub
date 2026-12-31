"use client";
import { useState } from "react";
export default function PercentageTool({
  title = "Percentage",
}: { title?: string } = {}) {
  const [n, set] = useState(250);
  const [p, change] = useState(20);
  return (
    <section className="percentage-tool-ui">
      <style>{`.percentage-tool-ui {box-sizing:border-box;font:14px/1.5 system-ui;color:inherit;width:100%;max-width:430px;margin:auto} .percentage-tool-ui :is(button,input,select,textarea){font:inherit;color:inherit;background:transparent;border:1px solid #948baa80;padding:8px 12px;border-radius:9px;min-width:0;box-sizing:border-box} .percentage-tool-ui button{cursor:pointer} .percentage-tool-ui .accent{background:#7139d9;color:white;border-color:transparent;font-weight:600} .percentage-tool-ui{display:grid;gap:14px;overflow-wrap:anywhere}.percentage-tool-ui strong{font-size:18px}.percentage-tool-ui header{display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap}.percentage-tool-ui label{display:grid;gap:6px}.percentage-tool-ui input{accent-color:#9059ec}.percentage-tool-ui button[aria-pressed=true]{background:#7034c9;color:white}.percentage-tool-ui option{color:#222;background:white}.percentage-tool-ui button:disabled{opacity:.5}.percentage-tool-ui output{font-size:18px;font-weight:600}`}</style>
      <strong>{title}</strong>
      <label>
        Amount
        <input type="number" value={n} onChange={(e) => set(+e.target.value)} />
      </label>
      <label>
        {p}%
        <input
          type="range"
          value={p}
          onChange={(e) => change(+e.target.value)}
        />
      </label>
      <output>
        {p}% of {n} = {(p * n) / 100}
      </output>
    </section>
  );
}
