"use client";
import { useState } from "react";
export default function HeartSwitch({
  label = "Favorites",
}: { label?: string } = {}) {
  const [on, set] = useState(true);
  return (
    <div className="heart-switch-demo">
      <style>{`.heart-switch-demo{font:500 16px/1.5 system-ui; display:grid; place-items:center; min-height:180px; padding:20px; box-sizing:border-box; width:100%; isolation:isolate; border-radius:20px; position:relative}
.heart-switch-demo *{box-sizing:border-box}
.heart-switch-demo button,.heart-switch-demo input{font:inherit; color:inherit; min-width:0}
.heart-switch-demo button{cursor:pointer; background:none; border:none}
.heart-switch-demo{align-content:center; gap:18px}
.heart-switch-demo button{background:#834361; border-radius:60px; width:104px; padding:6px; transition:.35s}
.heart-switch-demo i{display:grid; place-items:center; font-style:normal; color:#29243c; border-radius:50%; background:white; width:40px; height:40px; transition:margin .35s}
.heart-switch-demo button[aria-checked=true]{background:#eb497c}
.heart-switch-demo button[aria-checked=true] i{margin-inline-start:calc(100% - 40px)}
.heart-switch-demo i{color:#bd1947; font-size:24px}
.heart-switch-demo button{transform:rotate(-6deg)}
@media(prefers-reduced-motion:reduce){.heart-switch-demo *,.heart-switch-demo *::before,.heart-switch-demo *::after,.heart-switch-demo{animation:none!important; transition:none!important}
}
`}</style>
      <button
        type="button"
        role="switch"
        aria-label={label}
        aria-checked={on}
        onClick={() => set(!on)}
      >
        <i>{on ? "♥" : "♡"}</i>
      </button>
      <span>{label}</span>
    </div>
  );
}
