"use client";
import { useState } from "react";
export default function MuteSwitch({
  label = "Audio",
}: { label?: string } = {}) {
  const [on, set] = useState(true);
  return (
    <div className="mute-switch-demo">
      <style>{`.mute-switch-demo{font:500 16px/1.5 system-ui; display:grid; place-items:center; min-height:180px; padding:20px; box-sizing:border-box; width:100%; isolation:isolate; border-radius:20px; position:relative}
.mute-switch-demo *{box-sizing:border-box}
.mute-switch-demo button,.mute-switch-demo input{font:inherit; color:inherit; min-width:0}
.mute-switch-demo button{cursor:pointer; background:none; border:none}
.mute-switch-demo{align-content:center; gap:18px}
.mute-switch-demo button{background:#734669; border-radius:60px; width:104px; padding:6px; transition:.35s}
.mute-switch-demo i{display:grid; place-items:center; font-style:normal; color:#29243c; border-radius:50%; background:white; width:40px; height:40px; transition:margin .35s}
.mute-switch-demo button[aria-checked=true]{background:#8542d2}
.mute-switch-demo button[aria-checked=true] i{margin-inline-start:calc(100% - 40px)}
.mute-switch-demo button,.mute-switch-demo i{border-radius:10px}
@media(prefers-reduced-motion:reduce){.mute-switch-demo *,.mute-switch-demo *::before,.mute-switch-demo *::after,.mute-switch-demo{animation:none!important; transition:none!important}
}
`}</style>
      <button
        type="button"
        role="switch"
        aria-label={label}
        aria-checked={on}
        onClick={() => set(!on)}
      >
        <i>{on ? "♫" : "×"}</i>
      </button>
      <span>{label}</span>
    </div>
  );
}
