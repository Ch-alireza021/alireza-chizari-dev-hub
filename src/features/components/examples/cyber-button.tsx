"use client";
import { useState } from "react";
export default function CyberButton({
  label = "Connect",
}: { label?: string } = {}) {
  const [on, set] = useState(false);
  return (
    <div className="cyber-button-demo">
      <style>{`.cyber-button-demo{font:500 16px/1.5 system-ui; display:grid; place-items:center; min-height:180px; padding:20px; box-sizing:border-box; width:100%; isolation:isolate; border-radius:20px; position:relative}
.cyber-button-demo *{box-sizing:border-box}
.cyber-button-demo button,.cyber-button-demo input{font:inherit; color:inherit; min-width:0}
.cyber-button-demo button{cursor:pointer; background:none; border:none}
.cyber-button-demo button{display:flex; align-items:center; gap:14px; padding:14px 30px; position:relative; font-size:18px; font-weight:bold; color:white; border-radius:14px; transition:.3s; background:#d7ff32; color:black; clip-path:polygon(10% 0,100% 0,100% 70%,90% 100%,0 100%,0 30%); border-radius:0}
.cyber-button-demo span{font-size:22px; transition:.3s}
.cyber-button-demo button[aria-pressed=true]{background:#12634e; color:white; animation:none}
.cyber-button-demo button:hover{letter-spacing:2px}
@media(prefers-reduced-motion:reduce){.cyber-button-demo *,.cyber-button-demo *::before,.cyber-button-demo *::after,.cyber-button-demo{animation:none!important; transition:none!important}
}
`}</style>
      <button type="button" aria-pressed={on} onClick={() => set(!on)}>
        <span>{on ? "✓" : "ϟ"}</span>
        {label}
      </button>
    </div>
  );
}
