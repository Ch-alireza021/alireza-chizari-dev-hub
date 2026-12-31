"use client";
import { useState } from "react";
export default function PowerSwitch({
  label = "Power",
}: { label?: string } = {}) {
  const [on, set] = useState(true);
  return (
    <div className="power-switch-demo">
      <style>{`.power-switch-demo{font:500 16px/1.5 system-ui; display:grid; place-items:center; min-height:180px; padding:20px; box-sizing:border-box; width:100%; isolation:isolate; border-radius:20px; position:relative}
.power-switch-demo *{box-sizing:border-box}
.power-switch-demo button,.power-switch-demo input{font:inherit; color:inherit; min-width:0}
.power-switch-demo button{cursor:pointer; background:none; border:none}
.power-switch-demo{align-content:center; gap:18px}
.power-switch-demo button{background:#444451; border-radius:60px; width:104px; padding:6px; transition:.35s}
.power-switch-demo i{display:grid; place-items:center; font-style:normal; color:#29243c; border-radius:50%; background:white; width:40px; height:40px; transition:margin .35s}
.power-switch-demo button[aria-checked=true]{background:#129875}
.power-switch-demo button[aria-checked=true] i{margin-inline-start:calc(100% - 40px)}
.power-switch-demo button{box-shadow:inset 0 4px 10px #0008}
.power-switch-demo i{font-size:22px}
@media(prefers-reduced-motion:reduce){.power-switch-demo *,.power-switch-demo *::before,.power-switch-demo *::after,.power-switch-demo{animation:none!important; transition:none!important}
}
`}</style>
      <button
        type="button"
        role="switch"
        aria-label={label}
        aria-checked={on}
        onClick={() => set(!on)}
      >
        <i>{on ? "⏻" : "⏻"}</i>
      </button>
      <span>{label}</span>
    </div>
  );
}
