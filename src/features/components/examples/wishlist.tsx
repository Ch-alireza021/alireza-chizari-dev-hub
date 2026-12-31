"use client";
import { useState } from "react";
export default function Wishlist({
  title = "Wishlist",
}: { title?: string } = {}) {
  const [items, set] = useState(["Camera", "Lens"]);
  return (
    <section className="wishlist-ui">
      <style>
        {`.wishlist-ui {box-sizing:border-box; font:14px/1.5 system-ui; color:inherit; width:100%; max-width:430px; margin:auto}
 .wishlist-ui :is(button,input,select,textarea){font:inherit; color:inherit; background:transparent; border:1px solid #948baa80; padding:8px 12px; border-radius:9px; min-width:0; box-sizing:border-box}
 .wishlist-ui button{cursor:pointer}
 .wishlist-ui .accent{background:#7139d9; color:white; border-color:transparent; font-weight:600}
 .wishlist-ui{display:grid; gap:14px; overflow-wrap:anywhere}
.wishlist-ui strong{font-size:18px}
.wishlist-ui header{display:flex; align-items:center; justify-content:space-between; gap:8px; flex-wrap:wrap}
.wishlist-ui label{display:grid; gap:6px}
.wishlist-ui input{accent-color:#9059ec}
.wishlist-ui button[aria-pressed=true]{background:#7034c9; color:white}
.wishlist-ui option{color:#222; background:white}
.wishlist-ui button:disabled{opacity:.5}
.wishlist-ui output{font-size:18px; font-weight:600}
`}
      </style>
      <strong>{title}</strong>
      {["Camera", "Lens", "Tripod"].map((x) => (
        <header key={x}>
          {x}
          <button
            aria-label={"Favorite " + x}
            aria-pressed={items.includes(x)}
            onClick={() =>
              set(
                items.includes(x)
                  ? items.filter((y) => y !== x)
                  : [...items, x],
              )
            }
          >
            {items.includes(x) ? "♥" : "♡"}
          </button>
        </header>
      ))}
      <output>{items.length} saved</output>
    </section>
  );
}
