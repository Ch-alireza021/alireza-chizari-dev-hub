"use client";
import { useState } from "react";
export default function LikeButton({
  label = "Like",
}: { label?: string } = {}) {
  const [on, set] = useState(false);
  return (
    <div className="like-button-demo">
      <style>{`.like-button-demo{font:500 16px/1.5 system-ui; display:grid; place-items:center; min-height:180px; padding:20px; box-sizing:border-box; width:100%; isolation:isolate; border-radius:20px; position:relative}
.like-button-demo *{box-sizing:border-box}
.like-button-demo button,.like-button-demo input{font:inherit; color:inherit; min-width:0}
.like-button-demo button{cursor:pointer; background:none; border:none}
.like-button-demo button{display:flex; align-items:center; gap:14px; padding:14px 30px; position:relative; font-size:18px; font-weight:bold; color:white; border-radius:14px; transition:.3s; background:#ffe5ee; color:#aa194d; border-radius:50px}
.like-button-demo span{font-size:22px; transition:.3s}
.like-button-demo button[aria-pressed=true]{background:#12634e; color:white; animation:none}
.like-button-demo button:hover span{transform:scale(1.6) rotate(-12deg)}
@media(prefers-reduced-motion:reduce){.like-button-demo *,.like-button-demo *::before,.like-button-demo *::after,.like-button-demo{animation:none!important; transition:none!important}
}
`}</style>
      <button type="button" aria-pressed={on} onClick={() => set(!on)}>
        <span>{on ? "✓" : "♥"}</span>
        {label}
      </button>
    </div>
  );
}
