"use client";
import { useState } from "react";
export default function ProductCard({
  title = "Studio headphones",
}: { title?: string } = {}) {
  const [color, pick] = useState("Lilac");
  const [cart, add] = useState(0);
  return (
    <section className="product-card-ui">
      <style>
        {`.product-card-ui {box-sizing:border-box; font:14px/1.5 system-ui; color:inherit; width:100%; max-width:430px; margin:auto}
 .product-card-ui :is(button,input,select,textarea){font:inherit; color:inherit; background:transparent; border:1px solid #948baa80; padding:8px 12px; border-radius:9px; min-width:0; box-sizing:border-box}
 .product-card-ui button{cursor:pointer}
 .product-card-ui .accent{background:#7139d9; color:white; border-color:transparent; font-weight:600}
 .product-card-ui{display:grid; gap:14px; overflow-wrap:anywhere}
.product-card-ui strong{font-size:18px}
.product-card-ui header{display:flex; align-items:center; justify-content:space-between; gap:8px; flex-wrap:wrap}
.product-card-ui label{display:grid; gap:6px}
.product-card-ui input{accent-color:#9059ec}
.product-card-ui button[aria-pressed=true]{background:#7034c9; color:white}
.product-card-ui option{color:#222; background:white}
.product-card-ui button:disabled{opacity:.5}
.product-card-ui output{font-size:18px; font-weight:600}
.product-card-ui div{text-align:center; border-radius:16px; font-size:72px}
`}
      </style>
      <strong>{title}</strong>
      <div style={{ background: color === "Lilac" ? "#c5acf9" : "#88bddd" }}>
        🎧
      </div>
      <header>
        {["Lilac", "Blue"].map((c) => (
          <button key={c} aria-pressed={color === c} onClick={() => pick(c)}>
            {c}
          </button>
        ))}
        <b>$89</b>
      </header>
      <button className="accent" onClick={() => add(cart + 1)}>
        Add {color} · {cart} in cart
      </button>
    </section>
  );
}
