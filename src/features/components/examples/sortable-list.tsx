"use client";
import { useState } from "react";
export default function SortableList({
  title = "Priority queue",
}: { title?: string } = {}) {
  const [rows, set] = useState(["QA review", "Release", "Documentation"]);
  function move(i: number, j: number) {
    const next = [...rows];
    [next[i], next[j]] = [next[j], next[i]];
    set(next);
  }
  return (
    <section className="sortable-list-ui">
      <style>
        {`.sortable-list-ui {box-sizing:border-box; font:14px/1.5 system-ui; color:inherit; width:100%; max-width:430px; margin:auto}
 .sortable-list-ui :is(button,input,select,textarea){font:inherit; color:inherit; background:transparent; border:1px solid #948baa80; padding:8px 12px; border-radius:9px; min-width:0; box-sizing:border-box}
 .sortable-list-ui button{cursor:pointer}
 .sortable-list-ui .accent{background:#7139d9; color:white; border-color:transparent; font-weight:600}
 .sortable-list-ui{display:grid; gap:14px; overflow-wrap:anywhere}
.sortable-list-ui strong{font-size:18px}
.sortable-list-ui header{display:flex; align-items:center; justify-content:space-between; gap:8px; flex-wrap:wrap}
.sortable-list-ui label{display:grid; gap:6px}
.sortable-list-ui input{accent-color:#9059ec}
.sortable-list-ui button[aria-pressed=true]{background:#7034c9; color:white}
.sortable-list-ui option{color:#222; background:white}
.sortable-list-ui button:disabled{opacity:.5}
.sortable-list-ui output{font-size:18px; font-weight:600}
`}
      </style>
      <strong>{title}</strong>
      {rows.map((r, i) => (
        <header key={r}>
          {i + 1}. {r}
          <div>
            <button
              disabled={!i}
              aria-label={"Move up " + r}
              onClick={() => move(i, i - 1)}
            >
              ↑
            </button>{" "}
            <button
              disabled={i === rows.length - 1}
              aria-label={"Move down " + r}
              onClick={() => move(i, i + 1)}
            >
              ↓
            </button>
          </div>
        </header>
      ))}
    </section>
  );
}
