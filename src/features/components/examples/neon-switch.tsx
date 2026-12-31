"use client";
import { useState } from "react";
export default function NeonSwitch({
  label = "Glow",
}: { label?: string } = {}) {
  const [on, set] = useState(true);
  return (
    <div className="neon-switch-demo">
      <style>{`.neon-switch-demo{font:500 16px/1.5 system-ui; display:grid; place-items:center; min-height:180px; padding:20px; box-sizing:border-box; width:100%; isolation:isolate; border-radius:20px; position:relative}
.neon-switch-demo *{box-sizing:border-box}
.neon-switch-demo button,.neon-switch-demo input{font:inherit; color:inherit; min-width:0}
.neon-switch-demo button{cursor:pointer; background:none; border:none}
.neon-switch-demo{align-content:center; gap:18px}
.neon-switch-demo button{background:#242238; border-radius:60px; width:104px; padding:6px; transition:.35s}
.neon-switch-demo i{display:grid; place-items:center; font-style:normal; color:#29243c; border-radius:50%; background:white; width:40px; height:40px; transition:margin .35s}
.neon-switch-demo button[aria-checked=true]{background:#6412b4}
.neon-switch-demo button[aria-checked=true] i{margin-inline-start:calc(100% - 40px)}
.neon-switch-demo button{box-shadow:0 0 24px #c759ff80}
.neon-switch-demo i{background:#efbbff; box-shadow:0 0 15px #fff}
@media(prefers-reduced-motion:reduce){.neon-switch-demo *,.neon-switch-demo *::before,.neon-switch-demo *::after,.neon-switch-demo{animation:none!important; transition:none!important}
}
`}</style>
      <button
        type="button"
        role="switch"
        aria-label={label}
        aria-checked={on}
        onClick={() => set(!on)}
      >
        <i>{on ? "●" : "○"}</i>
      </button>
      <span>{label}</span>
    </div>
  );
}
