"use client";
import { useState } from "react";
export default function DateRange({
  title = "Book a stay",
}: { title?: string } = {}) {
  const [start, from] = useState("2027-05-01");
  const [end, to] = useState("2027-05-04");
  const days = (Date.parse(end) - Date.parse(start)) / 86400000;
  return (
    <section className="date-range-ui">
      <style>
        {`.date-range-ui {box-sizing:border-box; font:14px/1.5 system-ui; color:inherit; width:100%; max-width:430px; margin:auto}
 .date-range-ui :is(button,input,select,textarea){font:inherit; color:inherit; background:transparent; border:1px solid #948baa80; padding:8px 12px; border-radius:9px; min-width:0; box-sizing:border-box}
 .date-range-ui button{cursor:pointer}
 .date-range-ui .accent{background:#7139d9; color:white; border-color:transparent; font-weight:600}
 .date-range-ui{display:grid; gap:14px; overflow-wrap:anywhere}
.date-range-ui strong{font-size:18px}
.date-range-ui header{display:flex; align-items:center; justify-content:space-between; gap:8px; flex-wrap:wrap}
.date-range-ui label{display:grid; gap:6px}
.date-range-ui input{accent-color:#9059ec}
.date-range-ui button[aria-pressed=true]{background:#7034c9; color:white}
.date-range-ui option{color:#222; background:white}
.date-range-ui button:disabled{opacity:.5}
.date-range-ui output{font-size:18px; font-weight:600}
`}
      </style>
      <strong>{title}</strong>
      <label>
        Check in
        <input
          type="date"
          value={start}
          onChange={(e) => from(e.target.value)}
        />
      </label>
      <label>
        Check out
        <input
          type="date"
          min={start}
          value={end}
          onChange={(e) => to(e.target.value)}
        />
      </label>
      <output>{days > 0 ? days + " nights" : "Choose a later checkout"}</output>
    </section>
  );
}
