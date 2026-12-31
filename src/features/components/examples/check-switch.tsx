"use client";
import { useState } from "react";
export default function CheckSwitch({
  label = "Enabled",
}: { label?: string } = {}) {
  const [on, set] = useState(true);
  return (
    <div className="check-switch-demo">
      <style>{`.check-switch-demo{font:500 16px/1.5 system-ui; display:grid; place-items:center; min-height:180px; padding:20px; box-sizing:border-box; width:100%; isolation:isolate; border-radius:20px; position:relative}
.check-switch-demo *{box-sizing:border-box}
.check-switch-demo button,.check-switch-demo input{font:inherit; color:inherit; min-width:0}
.check-switch-demo button{cursor:pointer; background:none; border:none}
.check-switch-demo{align-content:center; gap:18px}
.check-switch-demo button{background:#b63952; border-radius:60px; width:104px; padding:6px; transition:.35s}
.check-switch-demo i{display:grid; place-items:center; font-style:normal; color:#29243c; border-radius:50%; background:white; width:40px; height:40px; transition:margin .35s}
.check-switch-demo button[aria-checked=true]{background:#178256}
.check-switch-demo button[aria-checked=true] i{margin-inline-start:calc(100% - 40px)}
.check-switch-demo i{font-size:26px; font-weight:900}
@media(prefers-reduced-motion:reduce){.check-switch-demo *,.check-switch-demo *::before,.check-switch-demo *::after,.check-switch-demo{animation:none!important; transition:none!important}
}
`}</style>
      <button
        type="button"
        role="switch"
        aria-label={label}
        aria-checked={on}
        onClick={() => set(!on)}
      >
        <i>{on ? "✓" : "×"}</i>
      </button>
      <span>{label}</span>
    </div>
  );
}
