"use client";
import { useState } from "react";
export default function Calendar({
  title = "Calendar",
}: { title?: string } = {}) {
  const [month, set] = useState(0);
  const [day, pick] = useState(1);
  const start = new Date(2027, month, 1);
  const count = new Date(2027, month + 1, 0).getDate();
  function jump(n: number) {
    set(month + n);
    pick(1);
  }
  return (
    <section className="calendar-ui">
      <style>
        {`.calendar-ui {box-sizing:border-box; font:14px/1.5 system-ui; color:inherit; width:100%; max-width:430px; margin:auto}
 .calendar-ui :is(button,input,select,textarea){font:inherit; color:inherit; background:transparent; border:1px solid #948baa80; padding:8px 12px; border-radius:9px; min-width:0; box-sizing:border-box}
 .calendar-ui button{cursor:pointer}
 .calendar-ui .accent{background:#7139d9; color:white; border-color:transparent; font-weight:600}
 .calendar-ui{display:grid; gap:14px; overflow-wrap:anywhere}
.calendar-ui strong{font-size:18px}
.calendar-ui header{display:flex; align-items:center; justify-content:space-between; gap:8px; flex-wrap:wrap}
.calendar-ui label{display:grid; gap:6px}
.calendar-ui input{accent-color:#9059ec}
.calendar-ui button[aria-pressed=true]{background:#7034c9; color:white}
.calendar-ui option{color:#222; background:white}
.calendar-ui button:disabled{opacity:.5}
.calendar-ui output{font-size:18px; font-weight:600}
.calendar-ui div{display:grid; grid-template-columns:repeat(7,1fr); gap:4px; text-align:center}
.calendar-ui button{padding:4px; border:none}
`}
      </style>
      <strong>{title}</strong>
      <header>
        <button aria-label="Previous month" onClick={() => jump(-1)}>
          ‹
        </button>
        {start.toLocaleDateString("en-US", { month: "long", year: "numeric" })}
        <button aria-label="Next month" onClick={() => jump(1)}>
          ›
        </button>
      </header>
      <div>
        {["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"].map((d) => (
          <b key={d}>{d}</b>
        ))}
        {Array.from({ length: count }, (_, i) => (
          <button
            key={i}
            style={{ gridColumn: i === 0 ? start.getDay() + 1 : undefined }}
            aria-pressed={day === i + 1}
            onClick={() => pick(i + 1)}
          >
            {i + 1}
          </button>
        ))}
      </div>
    </section>
  );
}
