"use client";
import { useState } from "react";
export default function GlassButton({
  label = "Discover",
}: { label?: string } = {}) {
  const [on, set] = useState(false);
  return (
    <div className="glass-button-demo">
      <style>{`.glass-button-demo{font:500 16px/1.5 system-ui; display:grid; place-items:center; min-height:180px; padding:20px; box-sizing:border-box; width:100%; isolation:isolate; border-radius:20px; position:relative}
.glass-button-demo *{box-sizing:border-box}
.glass-button-demo button,.glass-button-demo input{font:inherit; color:inherit; min-width:0}
.glass-button-demo button{cursor:pointer; background:none; border:none}
.glass-button-demo button{display:flex; align-items:center; gap:14px; padding:14px 30px; position:relative; font-size:18px; font-weight:bold; color:white; border-radius:14px; transition:.3s; background:#ffffff24; border:1px solid #fff9; backdrop-filter:blur(8px)}
.glass-button-demo span{font-size:22px; transition:.3s}
.glass-button-demo button[aria-pressed=true]{background:#12634e; color:white; animation:none}
.glass-button-demo{background:radial-gradient(circle at 30% 65%,#ff998c,transparent 35%),linear-gradient(125deg,#4c2390,#2782ca)}
.glass-button-demo button:hover{background:#ffffff50}
@media(prefers-reduced-motion:reduce){.glass-button-demo *,.glass-button-demo *::before,.glass-button-demo *::after,.glass-button-demo{animation:none!important; transition:none!important}
}
`}</style>
      <button type="button" aria-pressed={on} onClick={() => set(!on)}>
        <span>{on ? "✓" : "◇"}</span>
        {label}
      </button>
    </div>
  );
}
