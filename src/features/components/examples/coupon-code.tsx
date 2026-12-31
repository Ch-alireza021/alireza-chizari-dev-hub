"use client";
import { useState } from "react";
export default function CouponCode({
  title = "Apply coupon",
}: { title?: string } = {}) {
  const [discount, set] = useState<number | null>(null);
  return (
    <section className="coupon-code-ui">
      <style>
        {`.coupon-code-ui {box-sizing:border-box; font:14px/1.5 system-ui; color:inherit; width:100%; max-width:430px; margin:auto}
 .coupon-code-ui :is(button,input,select,textarea){font:inherit; color:inherit; background:transparent; border:1px solid #948baa80; padding:8px 12px; border-radius:9px; min-width:0; box-sizing:border-box}
 .coupon-code-ui button{cursor:pointer}
 .coupon-code-ui .accent{background:#7139d9; color:white; border-color:transparent; font-weight:600}
 .coupon-code-ui{display:grid; gap:14px; overflow-wrap:anywhere}
.coupon-code-ui strong{font-size:18px}
.coupon-code-ui header{display:flex; align-items:center; justify-content:space-between; gap:8px; flex-wrap:wrap}
.coupon-code-ui label{display:grid; gap:6px}
.coupon-code-ui input{accent-color:#9059ec}
.coupon-code-ui button[aria-pressed=true]{background:#7034c9; color:white}
.coupon-code-ui option{color:#222; background:white}
.coupon-code-ui button:disabled{opacity:.5}
.coupon-code-ui output{font-size:18px; font-weight:600}
`}
      </style>
      <strong>{title}</strong>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          set(
            String(new FormData(e.currentTarget).get("code"))
              .trim()
              .toUpperCase() === "SAVE20"
              ? 20
              : 0,
          );
        }}
      >
        <header>
          <input
            aria-label="Coupon"
            placeholder="Try SAVE20"
            name="code"
            required
            onChange={() => set(null)}
          />
          <button className="accent">Apply</button>
        </header>
      </form>
      <output>
        {discount === 0 ? "Invalid code · " : discount ? "20% off · " : ""}Total
        ${100 - (discount ?? 0)}
      </output>
    </section>
  );
}
