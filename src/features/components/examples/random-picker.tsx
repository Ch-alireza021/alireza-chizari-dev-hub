"use client";
import { useState } from "react";
export default function RandomPicker({
  title = "Pick a name",
}: { title?: string } = {}) {
  const [names, set] = useState("Ali, Nika, Sam, Jo");
  const [result, pick] = useState("");
  const list = names
    .split(",")
    .map((x) => x.trim())
    .filter(Boolean);
  return (
    <section className="random-picker-ui">
      <style>
        {`.random-picker-ui {box-sizing:border-box; font:14px/1.5 system-ui; color:inherit; width:100%; max-width:430px; margin:auto}
 .random-picker-ui :is(button,input,select,textarea){font:inherit; color:inherit; background:transparent; border:1px solid #948baa80; padding:8px 12px; border-radius:9px; min-width:0; box-sizing:border-box}
 .random-picker-ui button{cursor:pointer}
 .random-picker-ui .accent{background:#7139d9; color:white; border-color:transparent; font-weight:600}
 .random-picker-ui{display:grid; gap:14px; overflow-wrap:anywhere}
.random-picker-ui strong{font-size:18px}
.random-picker-ui header{display:flex; align-items:center; justify-content:space-between; gap:8px; flex-wrap:wrap}
.random-picker-ui label{display:grid; gap:6px}
.random-picker-ui input{accent-color:#9059ec}
.random-picker-ui button[aria-pressed=true]{background:#7034c9; color:white}
.random-picker-ui option{color:#222; background:white}
.random-picker-ui button:disabled{opacity:.5}
.random-picker-ui output{font-size:18px; font-weight:600}
`}
      </style>
      <strong>{title}</strong>
      <label>
        Separate names with commas
        <input
          value={names}
          onChange={(e) => {
            set(e.target.value);
            pick("");
          }}
        />
      </label>
      <button
        className="accent"
        disabled={!list.length}
        onClick={() => pick(list[Math.floor(Math.random() * list.length)])}
      >
        Pick one
      </button>
      <output>{result}</output>
    </section>
  );
}
