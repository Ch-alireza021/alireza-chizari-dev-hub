"use client";
import { useState } from "react";
export default function MultiSelect({
  title = "Choose topics",
}: { title?: string } = {}) {
  const [selected, set] = useState(["Design"]);
  const topics = ["Design", "Code", "Business", "Research"];
  return (
    <section className="multi-select-ui">
      <style>
        {`.multi-select-ui {box-sizing:border-box; font:14px/1.5 system-ui; color:inherit; width:100%; max-width:430px; margin:auto}
 .multi-select-ui :is(button,input,select,textarea){font:inherit; color:inherit; background:transparent; border:1px solid #948baa80; padding:8px 12px; border-radius:9px; min-width:0; box-sizing:border-box}
 .multi-select-ui button{cursor:pointer}
 .multi-select-ui .accent{background:#7139d9; color:white; border-color:transparent; font-weight:600}
 .multi-select-ui{display:grid; gap:14px; overflow-wrap:anywhere}
.multi-select-ui strong{font-size:18px}
.multi-select-ui header{display:flex; align-items:center; justify-content:space-between; gap:8px; flex-wrap:wrap}
.multi-select-ui label{display:grid; gap:6px}
.multi-select-ui input{accent-color:#9059ec}
.multi-select-ui button[aria-pressed=true]{background:#7034c9; color:white}
.multi-select-ui option{color:#222; background:white}
.multi-select-ui button:disabled{opacity:.5}
.multi-select-ui output{font-size:18px; font-weight:600}
`}
      </style>
      <strong>{title}</strong>
      <header>
        {topics.map((t) => (
          <button
            key={t}
            aria-pressed={selected.includes(t)}
            onClick={() =>
              set(
                selected.includes(t)
                  ? selected.filter((v) => v !== t)
                  : [...selected, t],
              )
            }
          >
            {t}
          </button>
        ))}
      </header>
      <output>{selected.length} selected</output>
      <button
        onClick={() => set(selected.length === topics.length ? [] : topics)}
      >
        {selected.length === topics.length ? "Clear" : "Select all"}
      </button>
    </section>
  );
}
