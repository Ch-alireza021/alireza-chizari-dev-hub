"use client";
import { useState } from "react";
export default function ShippingMethod({
  title = "Delivery options",
}: { title?: string } = {}) {
  const [fee, set] = useState(5);
  return (
    <section className="shipping-method-ui">
      <style>
        {`.shipping-method-ui {box-sizing:border-box; font:14px/1.5 system-ui; color:inherit; width:100%; max-width:430px; margin:auto}
 .shipping-method-ui :is(button,input,select,textarea){font:inherit; color:inherit; background:transparent; border:1px solid #948baa80; padding:8px 12px; border-radius:9px; min-width:0; box-sizing:border-box}
 .shipping-method-ui button{cursor:pointer}
 .shipping-method-ui .accent{background:#7139d9; color:white; border-color:transparent; font-weight:600}
 .shipping-method-ui{display:grid; gap:14px; overflow-wrap:anywhere}
.shipping-method-ui strong{font-size:18px}
.shipping-method-ui header{display:flex; align-items:center; justify-content:space-between; gap:8px; flex-wrap:wrap}
.shipping-method-ui label{display:grid; gap:6px}
.shipping-method-ui input{accent-color:#9059ec}
.shipping-method-ui button[aria-pressed=true]{background:#7034c9; color:white}
.shipping-method-ui option{color:#222; background:white}
.shipping-method-ui button:disabled{opacity:.5}
.shipping-method-ui output{font-size:18px; font-weight:600}
`}
      </style>
      <strong>{title}</strong>
      {[0, 5, 12].map((n, i) => (
        <button key={n} aria-pressed={fee === n} onClick={() => set(n)}>
          {["Pickup", "Standard · 3 days", "Express · Tomorrow"][i]} — ${n}
        </button>
      ))}
      <output>Total · ${80 + fee}</output>
    </section>
  );
}
