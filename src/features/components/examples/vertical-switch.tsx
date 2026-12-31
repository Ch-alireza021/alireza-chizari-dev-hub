"use client";
import { useState } from "react";
export default function VerticalSwitch({
  label = "Standby",
}: { label?: string } = {}) {
  const [on, set] = useState(true);
  return (
    <div className="vertical-switch-demo">
      <style>{`.vertical-switch-demo{font:500 16px/1.5 system-ui; display:grid; place-items:center; min-height:180px; padding:20px; box-sizing:border-box; width:100%; isolation:isolate; border-radius:20px; position:relative}
.vertical-switch-demo *{box-sizing:border-box}
.vertical-switch-demo button,.vertical-switch-demo input{font:inherit; color:inherit; min-width:0}
.vertical-switch-demo button{cursor:pointer; background:none; border:none}
.vertical-switch-demo{align-content:center; gap:18px}
.vertical-switch-demo button{background:#6b5b90; border-radius:60px; width:104px; padding:6px; transition:.35s}
.vertical-switch-demo i{display:grid; place-items:center; font-style:normal; color:#29243c; border-radius:50%; background:white; width:40px; height:40px; transition:margin .35s}
.vertical-switch-demo button[aria-checked=true]{background:#af4c83}
.vertical-switch-demo button[aria-checked=true] i{margin-inline-start:calc(100% - 40px)}
.vertical-switch-demo button{transform:rotate(-90deg); margin:26px}
.vertical-switch-demo i{transform:rotate(90deg)}
@media(prefers-reduced-motion:reduce){.vertical-switch-demo *,.vertical-switch-demo *::before,.vertical-switch-demo *::after,.vertical-switch-demo{animation:none!important; transition:none!important}
}
`}</style>
      <button
        type="button"
        role="switch"
        aria-label={label}
        aria-checked={on}
        onClick={() => set(!on)}
      >
        <i>{on ? "+" : "−"}</i>
      </button>
      <span>{label}</span>
    </div>
  );
}
