"use client";
import { useState } from "react";
export default function ProductFilter({
  title = "Shop by price",
}: { title?: string } = {}) {
  const [max, set] = useState(80);
  return (
    <section className="product-filter-ui">
      <style>
        {`.product-filter-ui {box-sizing:border-box; font:14px/1.5 system-ui; color:inherit; width:100%; max-width:430px; margin:auto}
 .product-filter-ui :is(button,input,select,textarea){font:inherit; color:inherit; background:transparent; border:1px solid #948baa80; padding:8px 12px; border-radius:9px; min-width:0; box-sizing:border-box}
 .product-filter-ui button{cursor:pointer}
 .product-filter-ui .accent{background:#7139d9; color:white; border-color:transparent; font-weight:600}
 .product-filter-ui{display:grid; gap:14px; overflow-wrap:anywhere}
.product-filter-ui strong{font-size:18px}
.product-filter-ui header{display:flex; align-items:center; justify-content:space-between; gap:8px; flex-wrap:wrap}
.product-filter-ui label{display:grid; gap:6px}
.product-filter-ui input{accent-color:#9059ec}
.product-filter-ui button[aria-pressed=true]{background:#7034c9; color:white}
.product-filter-ui option{color:#222; background:white}
.product-filter-ui button:disabled{opacity:.5}
.product-filter-ui output{font-size:18px; font-weight:600}
`}
      </style>
      <strong>{title}</strong>
      <label>
        Up to ${max}
        <input
          type="range"
          min="10"
          max="120"
          value={max}
          onChange={(e) => set(+e.target.value)}
        />
      </label>
      {[10, 40, 75, 120].map(
        (price, i) =>
          price <= max && (
            <header key={price}>
              {["Cable", "Mouse", "Keyboard", "Monitor"][i]}
              <b>${price}</b>
            </header>
          ),
      )}
    </section>
  );
}
