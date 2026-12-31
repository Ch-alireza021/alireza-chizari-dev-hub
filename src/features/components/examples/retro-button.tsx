"use client";
import { useState } from "react";
export default function RetroButton({
  label = "Play",
}: { label?: string } = {}) {
  const [on, set] = useState(false);
  return (
    <div className="retro-button-demo">
      <style>{`.retro-button-demo{font:500 16px/1.5 system-ui; display:grid; place-items:center; min-height:180px; padding:20px; box-sizing:border-box; width:100%; isolation:isolate; border-radius:20px; position:relative}
.retro-button-demo *{box-sizing:border-box}
.retro-button-demo button,.retro-button-demo input{font:inherit; color:inherit; min-width:0}
.retro-button-demo button{cursor:pointer; background:none; border:none}
.retro-button-demo button{display:flex; align-items:center; gap:14px; padding:14px 30px; position:relative; font-size:18px; font-weight:bold; color:white; border-radius:14px; transition:.3s; color:#33123e; background:#a4f5c2; border:3px solid #33123e; box-shadow:5px 5px #ef84ac,10px 10px #9465d1}
.retro-button-demo span{font-size:22px; transition:.3s}
.retro-button-demo button[aria-pressed=true]{background:#12634e; color:white; animation:none}
.retro-button-demo button:hover{transform:translate(-3px,-3px)}
@media(prefers-reduced-motion:reduce){.retro-button-demo *,.retro-button-demo *::before,.retro-button-demo *::after,.retro-button-demo{animation:none!important; transition:none!important}
}
`}</style>
      <button type="button" aria-pressed={on} onClick={() => set(!on)}>
        <span>{on ? "✓" : "★"}</span>
        {label}
      </button>
    </div>
  );
}
