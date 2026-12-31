"use client";
import { useState } from "react";
export default function Poll({
  title = "Which platform?",
}: { title?: string } = {}) {
  const [vote, set] = useState(-1);
  return (
    <section className="poll-ui">
      <style>
        {`.poll-ui {box-sizing:border-box; font:14px/1.5 system-ui; color:inherit; width:100%; max-width:430px; margin:auto}
 .poll-ui :is(button,input,select,textarea){font:inherit; color:inherit; background:transparent; border:1px solid #948baa80; padding:8px 12px; border-radius:9px; min-width:0; box-sizing:border-box}
 .poll-ui button{cursor:pointer}
 .poll-ui .accent{background:#7139d9; color:white; border-color:transparent; font-weight:600}
 .poll-ui{display:grid; gap:14px; overflow-wrap:anywhere}
.poll-ui strong{font-size:18px}
.poll-ui header{display:flex; align-items:center; justify-content:space-between; gap:8px; flex-wrap:wrap}
.poll-ui label{display:grid; gap:6px}
.poll-ui input{accent-color:#9059ec}
.poll-ui button[aria-pressed=true]{background:#7034c9; color:white}
.poll-ui option{color:#222; background:white}
.poll-ui button:disabled{opacity:.5}
.poll-ui output{font-size:18px; font-weight:600}
.poll-ui progress{display:block; width:100%; accent-color:#ae83ff}
`}
      </style>
      <strong>{title}</strong>
      {["Web", "Mobile", "Desktop"].map((x, i) => {
        const count = [55, 30, 15][i] + Number(i === vote);
        return (
          <button
            key={x}
            aria-pressed={vote === i}
            onClick={() => set(i === vote ? -1 : i)}
          >
            {x} · {count} votes
            <progress value={count} max={vote < 0 ? 100 : 101} />
          </button>
        );
      })}
    </section>
  );
}
