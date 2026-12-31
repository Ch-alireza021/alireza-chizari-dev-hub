"use client";
import { useState } from "react";
export default function ShoppingCart({
  title = "Your basket",
}: { title?: string } = {}) {
  const [qty, set] = useState([2, 1]);
  const prices = [24, 39];
  return (
    <section className="shopping-cart-ui">
      <style>
        {`.shopping-cart-ui {box-sizing:border-box; font:14px/1.5 system-ui; color:inherit; width:100%; max-width:430px; margin:auto}
 .shopping-cart-ui :is(button,input,select,textarea){font:inherit; color:inherit; background:transparent; border:1px solid #948baa80; padding:8px 12px; border-radius:9px; min-width:0; box-sizing:border-box}
 .shopping-cart-ui button{cursor:pointer}
 .shopping-cart-ui .accent{background:#7139d9; color:white; border-color:transparent; font-weight:600}
 .shopping-cart-ui{display:grid; gap:14px; overflow-wrap:anywhere}
.shopping-cart-ui strong{font-size:18px}
.shopping-cart-ui header{display:flex; align-items:center; justify-content:space-between; gap:8px; flex-wrap:wrap}
.shopping-cart-ui label{display:grid; gap:6px}
.shopping-cart-ui input{accent-color:#9059ec}
.shopping-cart-ui button[aria-pressed=true]{background:#7034c9; color:white}
.shopping-cart-ui option{color:#222; background:white}
.shopping-cart-ui button:disabled{opacity:.5}
.shopping-cart-ui output{font-size:18px; font-weight:600}
`}
      </style>
      <strong>{title}</strong>
      {["Notebook", "Desk mat"].map((item, i) => (
        <header key={item}>
          <span>
            {item} · ${prices[i]}
          </span>
          <div>
            <button
              disabled={!qty[i]}
              aria-label={"Remove " + item}
              onClick={() => set(qty.map((q, j) => (i === j ? q - 1 : q)))}
            >
              −
            </button>{" "}
            {qty[i]}{" "}
            <button
              aria-label={"Add " + item}
              onClick={() => set(qty.map((q, j) => (i === j ? q + 1 : q)))}
            >
              +
            </button>
          </div>
        </header>
      ))}
      <output>
        Total · ${qty.reduce((sum, q, i) => sum + q * prices[i], 0)}
      </output>
    </section>
  );
}
