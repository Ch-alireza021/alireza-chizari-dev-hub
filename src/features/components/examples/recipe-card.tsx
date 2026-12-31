"use client";
import { useState } from "react";
export default function RecipeCard({
  label = "Kitchen notes",
}: { label?: string } = {}) {
  const [open, set] = useState(false);
  return (
    <div className="recipe-card-demo">
      <style>{`.recipe-card-demo{font:500 16px/1.5 system-ui; display:grid; place-items:center; min-height:180px; padding:20px; box-sizing:border-box; width:100%; isolation:isolate; border-radius:20px; position:relative}
.recipe-card-demo *{box-sizing:border-box}
.recipe-card-demo button,.recipe-card-demo input{font:inherit; color:inherit; min-width:0}
.recipe-card-demo button{cursor:pointer; background:none; border:none}
.recipe-card-demo{padding:6px}
.recipe-card-demo article{color:white; background:linear-gradient(120deg,#1d503b,#50732f); display:grid; gap:12px; width:100%; max-width:355px; padding:26px; border-radius:20px; box-shadow:0 12px 26px #0002}
.recipe-card-demo small{text-transform:uppercase; letter-spacing:2px}
.recipe-card-demo b{font-size:clamp(23px,5vw,32px)}
.recipe-card-demo button{justify-self:start; border-radius:22px; border:1px solid #fff9; padding:5px 16px; font-size:14px}
.recipe-card-demo button:hover{background:#ffffff33}
@media(prefers-reduced-motion:reduce){.recipe-card-demo *,.recipe-card-demo *::before,.recipe-card-demo *::after,.recipe-card-demo{animation:none!important; transition:none!important}
}
`}</style>
      <article>
        <small>{label}</small>
        <b>Basil pasta</b>
        <span>
          {open ? "Pasta, basil, olive oil, garlic" : "20 minutes · 2 portions"}
        </span>
        <button type="button" aria-expanded={open} onClick={() => set(!open)}>
          {open ? "← Back" : "Details →"}
        </button>
      </article>
    </div>
  );
}
