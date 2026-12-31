"use client";
import { useState } from "react";
export default function BarChart({
  title = "Weekly visits",
}: { title?: string } = {}) {
  const [period, setPeriod] = useState("This week");
  const visits =
    period === "This week"
      ? [340, 580, 420, 810, 620, 960, 730]
      : [610, 300, 860, 470, 800, 400, 320];
  return (
    <div className="bar-chart-ui">
      <style>
        {`.bar-chart-ui {box-sizing:border-box; font:14px/1.5 system-ui; color:inherit; width:100%; max-width:430px; margin:auto}
 .bar-chart-ui :is(button,input,select,textarea){font:inherit; color:inherit; background:transparent; border:1px solid #948baa80; padding:8px 12px; border-radius:9px; min-width:0; box-sizing:border-box}
 .bar-chart-ui button{cursor:pointer}
 .bar-chart-ui .accent{background:#7139d9; color:white; border-color:transparent; font-weight:600}
 .bar-chart-ui header,.bar-chart-ui div{display:flex; align-items:center; justify-content:space-between}
.bar-chart-ui strong{font-size:28px}
.bar-chart-ui div{align-items:flex-end; gap:8px}
.bar-chart-ui span{flex:1; text-align:center; font-size:11px}
.bar-chart-ui i{display:block; background:linear-gradient(#ba94ff,#743ae1); border-radius:6px; margin:5px 0}
.bar-chart-ui select{font-size:12px}
.bar-chart-ui option{color:#222; background:white}
`}
      </style>
      <header>
        {title}
        <select
          aria-label="Period"
          value={period}
          onChange={(e) => setPeriod(e.target.value)}
        >
          <option>This week</option>
          <option>Last week</option>
        </select>
      </header>
      <strong>{visits.reduce((a, b) => a + b).toLocaleString("en-US")}</strong>
      <div>
        {visits.map((v, i) => (
          <span key={i}>
            {v}
            <i style={{ height: v / 8 }} />
            {["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"][i]}
          </span>
        ))}
      </div>
    </div>
  );
}
