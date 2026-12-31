"use client";
import { useState } from "react";
export default function Invoice({
  title = "Invoice #1042",
}: { title?: string } = {}) {
  const [tax, set] = useState(true);
  return (
    <section className="invoice-ui">
      <style>
        {`.invoice-ui {box-sizing:border-box; font:14px/1.5 system-ui; color:inherit; width:100%; max-width:430px; margin:auto}
 .invoice-ui :is(button,input,select,textarea){font:inherit; color:inherit; background:transparent; border:1px solid #948baa80; padding:8px 12px; border-radius:9px; min-width:0; box-sizing:border-box}
 .invoice-ui button{cursor:pointer}
 .invoice-ui .accent{background:#7139d9; color:white; border-color:transparent; font-weight:600}
 .invoice-ui{display:grid; gap:14px; overflow-wrap:anywhere}
.invoice-ui strong{font-size:18px}
.invoice-ui header{display:flex; align-items:center; justify-content:space-between; gap:8px; flex-wrap:wrap}
.invoice-ui label{display:grid; gap:6px}
.invoice-ui input{accent-color:#9059ec}
.invoice-ui button[aria-pressed=true]{background:#7034c9; color:white}
.invoice-ui option{color:#222; background:white}
.invoice-ui button:disabled{opacity:.5}
.invoice-ui output{font-size:18px; font-weight:600}
.invoice-ui label{display:flex}
.invoice-ui header{border-top:1px solid #9995; padding-top:10px}
`}
      </style>
      <strong>{title}</strong>
      <header>
        Design · 8 hrs <b>$400</b>
      </header>
      <header>
        Development · 12 hrs <b>$720</b>
      </header>
      <header>
        <label>
          <input type="checkbox" checked={tax} onChange={() => set(!tax)} />
          Include tax (10%)
        </label>
        <output>${tax ? "1,232" : "1,120"}</output>
      </header>
    </section>
  );
}
