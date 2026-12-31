"use client";
import { useState } from "react";
export default function DonutChart({
  title = "Storage",
}: { title?: string } = {}) {
  const [used, set] = useState(68);
  return (
    <section className="donut-chart-ui">
      <style>
        {`.donut-chart-ui {box-sizing:border-box; font:14px/1.5 system-ui; color:inherit; width:100%; max-width:430px; margin:auto}
 .donut-chart-ui :is(button,input,select,textarea){font:inherit; color:inherit; background:transparent; border:1px solid #948baa80; padding:8px 12px; border-radius:9px; min-width:0; box-sizing:border-box}
 .donut-chart-ui button{cursor:pointer}
 .donut-chart-ui .accent{background:#7139d9; color:white; border-color:transparent; font-weight:600}
 .donut-chart-ui{display:grid; gap:14px; overflow-wrap:anywhere}
.donut-chart-ui strong{font-size:18px}
.donut-chart-ui header{display:flex; align-items:center; justify-content:space-between; gap:8px; flex-wrap:wrap}
.donut-chart-ui label{display:grid; gap:6px}
.donut-chart-ui input{accent-color:#9059ec}
.donut-chart-ui button[aria-pressed=true]{background:#7034c9; color:white}
.donut-chart-ui option{color:#222; background:white}
.donut-chart-ui button:disabled{opacity:.5}
.donut-chart-ui output{font-size:18px; font-weight:600}
.donut-chart-ui div{display:grid; place-items:center; width:145px; height:145px; margin:auto; border-radius:50%}
.donut-chart-ui b{background:#211834; color:white; font-size:24px; width:110px; text-align:center; line-height:110px; border-radius:50%}
`}
      </style>
      <strong>{title}</strong>
      <div
        style={{ background: "conic-gradient(#975dfa " + used + "%,#ccc5 0)" }}
      >
        <b>{used}%</b>
      </div>
      <label>
        {used} GB of 100 GB
        <input
          type="range"
          value={used}
          onChange={(e) => set(+e.target.value)}
        />
      </label>
    </section>
  );
}
