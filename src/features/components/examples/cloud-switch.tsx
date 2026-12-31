"use client";
import { useState } from "react";
export default function CloudSwitch({
  label = "Cloud sync",
}: { label?: string } = {}) {
  const [on, set] = useState(true);
  return (
    <div className="cloud-switch-demo">
      <style>{`.cloud-switch-demo{font:500 16px/1.5 system-ui; display:grid; place-items:center; min-height:180px; padding:20px; box-sizing:border-box; width:100%; isolation:isolate; border-radius:20px; position:relative}
.cloud-switch-demo *{box-sizing:border-box}
.cloud-switch-demo button,.cloud-switch-demo input{font:inherit; color:inherit; min-width:0}
.cloud-switch-demo button{cursor:pointer; background:none; border:none}
.cloud-switch-demo{align-content:center; gap:18px}
.cloud-switch-demo button{background:#777c95; border-radius:60px; width:104px; padding:6px; transition:.35s}
.cloud-switch-demo i{display:grid; place-items:center; font-style:normal; color:#29243c; border-radius:50%; background:white; width:40px; height:40px; transition:margin .35s}
.cloud-switch-demo button[aria-checked=true]{background:#3083db}
.cloud-switch-demo button[aria-checked=true] i{margin-inline-start:calc(100% - 40px)}
.cloud-switch-demo i{border-radius:45% 60% 40% 40%; font-size:24px}
@media(prefers-reduced-motion:reduce){.cloud-switch-demo *,.cloud-switch-demo *::before,.cloud-switch-demo *::after,.cloud-switch-demo{animation:none!important; transition:none!important}
}
`}</style>
      <button
        type="button"
        role="switch"
        aria-label={label}
        aria-checked={on}
        onClick={() => set(!on)}
      >
        <i>{on ? "↑" : "☁"}</i>
      </button>
      <span>{label}</span>
    </div>
  );
}
