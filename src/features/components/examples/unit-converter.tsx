"use client";
import { useState } from "react";
export default function UnitConverter({
  title = "Length converter",
}: { title?: string } = {}) {
  const [m, set] = useState(1);
  return (
    <section className="unit-converter-ui">
      <style>
        {`.unit-converter-ui {box-sizing:border-box; font:14px/1.5 system-ui; color:inherit; width:100%; max-width:430px; margin:auto}
 .unit-converter-ui :is(button,input,select,textarea){font:inherit; color:inherit; background:transparent; border:1px solid #948baa80; padding:8px 12px; border-radius:9px; min-width:0; box-sizing:border-box}
 .unit-converter-ui button{cursor:pointer}
 .unit-converter-ui .accent{background:#7139d9; color:white; border-color:transparent; font-weight:600}
 .unit-converter-ui{display:grid; gap:14px; overflow-wrap:anywhere}
.unit-converter-ui strong{font-size:18px}
.unit-converter-ui header{display:flex; align-items:center; justify-content:space-between; gap:8px; flex-wrap:wrap}
.unit-converter-ui label{display:grid; gap:6px}
.unit-converter-ui input{accent-color:#9059ec}
.unit-converter-ui button[aria-pressed=true]{background:#7034c9; color:white}
.unit-converter-ui option{color:#222; background:white}
.unit-converter-ui button:disabled{opacity:.5}
.unit-converter-ui output{font-size:18px; font-weight:600}
`}
      </style>
      <strong>{title}</strong>
      <label>
        Metres
        <input type="number" value={m} onChange={(e) => set(+e.target.value)} />
      </label>
      <output>{(m * 100).toFixed(2)} cm</output>
      <output>{(m / 0.3048).toFixed(2)} ft</output>
    </section>
  );
}
