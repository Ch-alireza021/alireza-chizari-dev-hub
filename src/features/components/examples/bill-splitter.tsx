"use client";
import { useState } from "react";
export default function BillSplitter({
  title = "Split a bill",
}: { title?: string } = {}) {
  const [cost, set] = useState(120);
  const [n, count] = useState(4);
  return (
    <section className="bill-splitter-ui">
      <style>
        {`.bill-splitter-ui {box-sizing:border-box; font:14px/1.5 system-ui; color:inherit; width:100%; max-width:430px; margin:auto}
 .bill-splitter-ui :is(button,input,select,textarea){font:inherit; color:inherit; background:transparent; border:1px solid #948baa80; padding:8px 12px; border-radius:9px; min-width:0; box-sizing:border-box}
 .bill-splitter-ui button{cursor:pointer}
 .bill-splitter-ui .accent{background:#7139d9; color:white; border-color:transparent; font-weight:600}
 .bill-splitter-ui{display:grid; gap:14px; overflow-wrap:anywhere}
.bill-splitter-ui strong{font-size:18px}
.bill-splitter-ui header{display:flex; align-items:center; justify-content:space-between; gap:8px; flex-wrap:wrap}
.bill-splitter-ui label{display:grid; gap:6px}
.bill-splitter-ui input{accent-color:#9059ec}
.bill-splitter-ui button[aria-pressed=true]{background:#7034c9; color:white}
.bill-splitter-ui option{color:#222; background:white}
.bill-splitter-ui button:disabled{opacity:.5}
.bill-splitter-ui output{font-size:18px; font-weight:600}
`}
      </style>
      <strong>{title}</strong>
      <label>
        Amount ($)
        <input
          type="number"
          min={0}
          value={cost}
          onChange={(e) => set(Math.max(0, +e.target.value))}
        />
      </label>
      <label>
        {n} people
        <input
          type="range"
          min={1}
          max={20}
          value={n}
          onChange={(e) => count(+e.target.value)}
        />
      </label>
      <output>${(cost / n).toFixed(2)} each</output>
    </section>
  );
}
