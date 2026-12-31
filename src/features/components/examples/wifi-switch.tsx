"use client";
import { useState } from "react";
export default function WifiSwitch({
  label = "Wireless",
}: { label?: string } = {}) {
  const [on, set] = useState(true);
  return (
    <div className="wifi-switch-demo">
      <style>{`.wifi-switch-demo{font:500 16px/1.5 system-ui; display:grid; place-items:center; min-height:180px; padding:20px; box-sizing:border-box; width:100%; isolation:isolate; border-radius:20px; position:relative}
.wifi-switch-demo *{box-sizing:border-box}
.wifi-switch-demo button,.wifi-switch-demo input{font:inherit; color:inherit; min-width:0}
.wifi-switch-demo button{cursor:pointer; background:none; border:none}
.wifi-switch-demo{align-content:center; gap:18px}
.wifi-switch-demo button{background:#393c41; border-radius:60px; width:104px; padding:6px; transition:.35s}
.wifi-switch-demo i{display:grid; place-items:center; font-style:normal; color:#29243c; border-radius:50%; background:white; width:40px; height:40px; transition:margin .35s}
.wifi-switch-demo button[aria-checked=true]{background:#0d7164}
.wifi-switch-demo button[aria-checked=true] i{margin-inline-start:calc(100% - 40px)}
.wifi-switch-demo button{outline:2px solid #59bdac; outline-offset:5px}
@media(prefers-reduced-motion:reduce){.wifi-switch-demo *,.wifi-switch-demo *::before,.wifi-switch-demo *::after,.wifi-switch-demo{animation:none!important; transition:none!important}
}
`}</style>
      <button
        type="button"
        role="switch"
        aria-label={label}
        aria-checked={on}
        onClick={() => set(!on)}
      >
        <i>{on ? "◉" : "−"}</i>
      </button>
      <span>{label}</span>
    </div>
  );
}
