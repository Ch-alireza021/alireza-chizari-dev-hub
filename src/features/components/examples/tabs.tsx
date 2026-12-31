"use client";
import { useState } from "react";
export default function Tabs({ title = "Workspace" }: { title?: string } = {}) {
  const [active, set] = useState(0);
  return (
    <section className="tabs-ui">
      <style>
        {`.tabs-ui {box-sizing:border-box; font:14px/1.5 system-ui; color:inherit; width:100%; max-width:430px; margin:auto}
 .tabs-ui :is(button,input,select,textarea){font:inherit; color:inherit; background:transparent; border:1px solid #948baa80; padding:8px 12px; border-radius:9px; min-width:0; box-sizing:border-box}
 .tabs-ui button{cursor:pointer}
 .tabs-ui .accent{background:#7139d9; color:white; border-color:transparent; font-weight:600}
 .tabs-ui nav{display:flex; flex-wrap:wrap; gap:6px; margin:12px 0}
.tabs-ui button{border:0}
`}
      </style>
      <strong>{title}</strong>
      <nav>
        {["Overview", "Members", "Billing"].map((item, i) => (
          <button
            key={item}
            className={active === i ? "accent" : ""}
            aria-pressed={i === active}
            onClick={() => set(i)}
          >
            {item}
          </button>
        ))}
      </nav>
      <p>
        {
          [
            "12 projects · 4 in progress",
            "3 editors · 2 viewers",
            "Pro plan · $20 per month",
          ][active]
        }
      </p>
    </section>
  );
}
