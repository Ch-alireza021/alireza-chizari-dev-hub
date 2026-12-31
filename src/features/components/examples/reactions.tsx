"use client";
import { useState } from "react";
export default function Reactions({
  title = "React to this post",
}: { title?: string } = {}) {
  const [emoji, set] = useState("");
  return (
    <section className="reactions-ui">
      <style>
        {`.reactions-ui {box-sizing:border-box; font:14px/1.5 system-ui; color:inherit; width:100%; max-width:430px; margin:auto}
 .reactions-ui :is(button,input,select,textarea){font:inherit; color:inherit; background:transparent; border:1px solid #948baa80; padding:8px 12px; border-radius:9px; min-width:0; box-sizing:border-box}
 .reactions-ui button{cursor:pointer}
 .reactions-ui .accent{background:#7139d9; color:white; border-color:transparent; font-weight:600}
 .reactions-ui{display:grid; gap:14px; overflow-wrap:anywhere}
.reactions-ui strong{font-size:18px}
.reactions-ui header{display:flex; align-items:center; justify-content:space-between; gap:8px; flex-wrap:wrap}
.reactions-ui label{display:grid; gap:6px}
.reactions-ui input{accent-color:#9059ec}
.reactions-ui button[aria-pressed=true]{background:#7034c9; color:white}
.reactions-ui option{color:#222; background:white}
.reactions-ui button:disabled{opacity:.5}
.reactions-ui output{font-size:18px; font-weight:600}
`}
      </style>
      <strong>{title}</strong>
      <p>We just launched our new component library!</p>
      <header>
        {["🔥", "❤️", "👏", "🎉"].map((e, i) => (
          <button
            key={e}
            aria-pressed={e === emoji}
            onClick={() => set(emoji === e ? "" : e)}
          >
            {e} {9 - i + Number(emoji === e)}
          </button>
        ))}
      </header>
    </section>
  );
}
