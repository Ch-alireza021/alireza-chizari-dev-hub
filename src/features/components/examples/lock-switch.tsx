"use client";
import { useState } from "react";
export default function LockSwitch({
  label = "Private",
}: { label?: string } = {}) {
  const [on, set] = useState(true);
  return (
    <div className="lock-switch-demo">
      <style>{`.lock-switch-demo{font:500 16px/1.5 system-ui; display:grid; place-items:center; min-height:180px; padding:20px; box-sizing:border-box; width:100%; isolation:isolate; border-radius:20px; position:relative}
.lock-switch-demo *{box-sizing:border-box}
.lock-switch-demo button,.lock-switch-demo input{font:inherit; color:inherit; min-width:0}
.lock-switch-demo button{cursor:pointer; background:none; border:none}
.lock-switch-demo{align-content:center; gap:18px}
.lock-switch-demo button{background:#486291; border-radius:60px; width:104px; padding:6px; transition:.35s}
.lock-switch-demo i{display:grid; place-items:center; font-style:normal; color:#29243c; border-radius:50%; background:white; width:40px; height:40px; transition:margin .35s}
.lock-switch-demo button[aria-checked=true]{background:#c77829}
.lock-switch-demo button[aria-checked=true] i{margin-inline-start:calc(100% - 40px)}
.lock-switch-demo button{border:3px solid #ffde9a}
@media(prefers-reduced-motion:reduce){.lock-switch-demo *,.lock-switch-demo *::before,.lock-switch-demo *::after,.lock-switch-demo{animation:none!important; transition:none!important}
}
`}</style>
      <button
        type="button"
        role="switch"
        aria-label={label}
        aria-checked={on}
        onClick={() => set(!on)}
      >
        <i>{on ? "🔒" : "🔓"}</i>
      </button>
      <span>{label}</span>
    </div>
  );
}
