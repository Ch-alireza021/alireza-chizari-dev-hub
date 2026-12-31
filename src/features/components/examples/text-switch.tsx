"use client";
import { useState } from "react";
export default function TextSwitch({
  label = "Notifications",
}: { label?: string } = {}) {
  const [on, set] = useState(true);
  return (
    <div className="text-switch-demo">
      <style>{`.text-switch-demo{font:500 16px/1.5 system-ui; display:grid; place-items:center; min-height:180px; padding:20px; box-sizing:border-box; width:100%; isolation:isolate; border-radius:20px; position:relative}
.text-switch-demo *{box-sizing:border-box}
.text-switch-demo button,.text-switch-demo input{font:inherit; color:inherit; min-width:0}
.text-switch-demo button{cursor:pointer; background:none; border:none}
.text-switch-demo{align-content:center; gap:18px}
.text-switch-demo button{background:#536179; border-radius:60px; width:104px; padding:6px; transition:.35s}
.text-switch-demo i{display:grid; place-items:center; font-style:normal; color:#29243c; border-radius:50%; background:white; width:40px; height:40px; transition:margin .35s}
.text-switch-demo button[aria-checked=true]{background:#315bcd}
.text-switch-demo button[aria-checked=true] i{margin-inline-start:calc(100% - 40px)}
.text-switch-demo i{font-size:10px; font-weight:bold}
.text-switch-demo button{border-radius:6px}
.text-switch-demo i{border-radius:4px}
@media(prefers-reduced-motion:reduce){.text-switch-demo *,.text-switch-demo *::before,.text-switch-demo *::after,.text-switch-demo{animation:none!important; transition:none!important}
}
`}</style>
      <button
        type="button"
        role="switch"
        aria-label={label}
        aria-checked={on}
        onClick={() => set(!on)}
      >
        <i>{on ? "ON" : "OFF"}</i>
      </button>
      <span>{label}</span>
    </div>
  );
}
