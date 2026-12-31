"use client";
import { useState } from "react";
export default function OrbitButton({
  label = "Launch",
}: { label?: string } = {}) {
  const [on, set] = useState(false);
  return (
    <div className="orbit-button-demo">
      <style>{`.orbit-button-demo{font:500 16px/1.5 system-ui; display:grid; place-items:center; min-height:180px; padding:20px; box-sizing:border-box; width:100%; isolation:isolate; border-radius:20px; position:relative}
.orbit-button-demo *{box-sizing:border-box}
.orbit-button-demo button,.orbit-button-demo input{font:inherit; color:inherit; min-width:0}
.orbit-button-demo button{cursor:pointer; background:none; border:none}
.orbit-button-demo button{display:flex; align-items:center; gap:14px; padding:14px 30px; position:relative; font-size:18px; font-weight:bold; color:white; border-radius:14px; transition:.3s; border-radius:100px; background:#13172b; outline:1px solid #908ffc}
.orbit-button-demo span{font-size:22px; transition:.3s}
.orbit-button-demo button[aria-pressed=true]{background:#12634e; color:white; animation:none}
.orbit-button-demo button:before{content:''; position:absolute; inset:-9px; border:1px dashed #817ee9; border-radius:100px; transition:.4s}
.orbit-button-demo button:hover:before{transform:rotate(-9deg)}
@media(prefers-reduced-motion:reduce){.orbit-button-demo *,.orbit-button-demo *::before,.orbit-button-demo *::after,.orbit-button-demo{animation:none!important; transition:none!important}
}
`}</style>
      <button type="button" aria-pressed={on} onClick={() => set(!on)}>
        <span>{on ? "✓" : "↗"}</span>
        {label}
      </button>
    </div>
  );
}
