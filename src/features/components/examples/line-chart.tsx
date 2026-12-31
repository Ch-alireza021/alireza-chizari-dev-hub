"use client";
import { useState } from "react";
export default function LineChart({
  title = "Daily traffic",
}: { title?: string } = {}) {
  const [week, set] = useState(true);
  const values = week
    ? [45, 68, 31, 76, 51, 80, 91]
    : [28, 35, 72, 48, 90, 51, 65];
  return (
    <section className="line-chart-ui">
      <style>
        {`.line-chart-ui {box-sizing:border-box; font:14px/1.5 system-ui; color:inherit; width:100%; max-width:430px; margin:auto}
 .line-chart-ui :is(button,input,select,textarea){font:inherit; color:inherit; background:transparent; border:1px solid #948baa80; padding:8px 12px; border-radius:9px; min-width:0; box-sizing:border-box}
 .line-chart-ui button{cursor:pointer}
 .line-chart-ui .accent{background:#7139d9; color:white; border-color:transparent; font-weight:600}
 .line-chart-ui{display:grid; gap:14px; overflow-wrap:anywhere}
.line-chart-ui strong{font-size:18px}
.line-chart-ui header{display:flex; align-items:center; justify-content:space-between; gap:8px; flex-wrap:wrap}
.line-chart-ui label{display:grid; gap:6px}
.line-chart-ui input{accent-color:#9059ec}
.line-chart-ui button[aria-pressed=true]{background:#7034c9; color:white}
.line-chart-ui option{color:#222; background:white}
.line-chart-ui button:disabled{opacity:.5}
.line-chart-ui output{font-size:18px; font-weight:600}
`}
      </style>
      <strong>{title}</strong>
      <svg viewBox="0 0 310 110" role="img" aria-label={values.join(", ")}>
        <polyline
          points={values.map((v, i) => 5 + 50 * i + "," + (100 - v)).join(" ")}
          fill="none"
          stroke="#9963ef"
          strokeWidth="4"
        />
        {values.map((v, i) => (
          <circle
            key={i}
            cx={5 + 50 * i}
            cy={100 - v}
            r={5}
            fill="currentColor"
          >
            <title>{v}</title>
          </circle>
        ))}
      </svg>
      <header>
        <output>{values.reduce((a, b) => a + b)} visits</output>
        <button onClick={() => set(!week)}>
          {week ? "Last week" : "This week"}
        </button>
      </header>
    </section>
  );
}
