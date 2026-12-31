"use client";
import { useState } from "react";
export default function ComparisonTable({
  title = "Compare plans",
}: { title?: string } = {}) {
  const [diff, set] = useState(false);
  return (
    <section className="comparison-table-ui">
      <style>
        {`.comparison-table-ui {box-sizing:border-box; font:14px/1.5 system-ui; color:inherit; width:100%; max-width:430px; margin:auto}
 .comparison-table-ui :is(button,input,select,textarea){font:inherit; color:inherit; background:transparent; border:1px solid #948baa80; padding:8px 12px; border-radius:9px; min-width:0; box-sizing:border-box}
 .comparison-table-ui button{cursor:pointer}
 .comparison-table-ui .accent{background:#7139d9; color:white; border-color:transparent; font-weight:600}
 .comparison-table-ui{display:grid; gap:14px; overflow-wrap:anywhere}
.comparison-table-ui strong{font-size:18px}
.comparison-table-ui header{display:flex; align-items:center; justify-content:space-between; gap:8px; flex-wrap:wrap}
.comparison-table-ui label{display:grid; gap:6px}
.comparison-table-ui input{accent-color:#9059ec}
.comparison-table-ui button[aria-pressed=true]{background:#7034c9; color:white}
.comparison-table-ui option{color:#222; background:white}
.comparison-table-ui button:disabled{opacity:.5}
.comparison-table-ui output{font-size:18px; font-weight:600}
.comparison-table-ui table{text-align:left; border-collapse:collapse}
.comparison-table-ui td,.comparison-table-ui th{padding:8px; border-bottom:1px solid #9995}
`}
      </style>
      <strong>{title}</strong>
      <table>
        <thead>
          <tr>
            <th>Plan</th>
            <th>Free</th>
            <th>Pro</th>
          </tr>
        </thead>
        <tbody>
          {[
            ["Projects", "3", "Unlimited"],
            ["Members", "1", "8"],
            ["Export", "Yes", "Yes"],
            ["Support", "Forum", "Email"],
          ]
            .filter((r) => !diff || r[1] !== r[2])
            .map((r) => (
              <tr key={r[0]}>
                {r.map((v, i) => (
                  <td key={i}>{v}</td>
                ))}
              </tr>
            ))}
        </tbody>
      </table>
      <button aria-pressed={diff} onClick={() => set(!diff)}>
        Differences only
      </button>
    </section>
  );
}
