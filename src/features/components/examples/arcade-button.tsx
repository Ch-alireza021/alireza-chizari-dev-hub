"use client";
import { useState } from "react";
export default function ArcadeButton({
  label = "Start",
}: { label?: string } = {}) {
  const [on, set] = useState(false);
  return (
    <div className="arcade-button-demo">
      <style>{`.arcade-button-demo{font:500 16px/1.5 system-ui; display:grid; place-items:center; min-height:180px; padding:20px; box-sizing:border-box; width:100%; isolation:isolate; border-radius:20px; position:relative}
.arcade-button-demo *{box-sizing:border-box}
.arcade-button-demo button,.arcade-button-demo input{font:inherit; color:inherit; min-width:0}
.arcade-button-demo button{cursor:pointer; background:none; border:none}
.arcade-button-demo button{display:flex; align-items:center; gap:14px; padding:14px 30px; position:relative; font-size:18px; font-weight:bold; color:white; border-radius:14px; transition:.3s; background:#ff565a; box-shadow:0 7px #8c2635,0 12px 20px #0004; border-radius:8px; letter-spacing:3px}
.arcade-button-demo span{font-size:22px; transition:.3s}
.arcade-button-demo button[aria-pressed=true]{background:#12634e; color:white; animation:none}
.arcade-button-demo button:active{transform:translateY(6px); box-shadow:0 1px #8c2635}
@media(prefers-reduced-motion:reduce){.arcade-button-demo *,.arcade-button-demo *::before,.arcade-button-demo *::after,.arcade-button-demo{animation:none!important; transition:none!important}
}
`}</style>
      <button type="button" aria-pressed={on} onClick={() => set(!on)}>
        <span>{on ? "✓" : "▶"}</span>
        {label}
      </button>
    </div>
  );
}
