"use client";
import { useState } from "react";
export default function PixelSwitch({
  label = "Pixel mode",
}: { label?: string } = {}) {
  const [on, set] = useState(true);
  return (
    <div className="pixel-switch-demo">
      <style>{`.pixel-switch-demo{font:500 16px/1.5 system-ui; display:grid; place-items:center; min-height:180px; padding:20px; box-sizing:border-box; width:100%; isolation:isolate; border-radius:20px; position:relative}
.pixel-switch-demo *{box-sizing:border-box}
.pixel-switch-demo button,.pixel-switch-demo input{font:inherit; color:inherit; min-width:0}
.pixel-switch-demo button{cursor:pointer; background:none; border:none}
.pixel-switch-demo{align-content:center; gap:18px}
.pixel-switch-demo button{background:#603a82; border-radius:60px; width:104px; padding:6px; transition:.35s}
.pixel-switch-demo i{display:grid; place-items:center; font-style:normal; color:#29243c; border-radius:50%; background:white; width:40px; height:40px; transition:margin .35s}
.pixel-switch-demo button[aria-checked=true]{background:#239878}
.pixel-switch-demo button[aria-checked=true] i{margin-inline-start:calc(100% - 40px)}
.pixel-switch-demo button,.pixel-switch-demo i{border-radius:0; font:24px monospace; box-shadow:4px 4px #181226}
@media(prefers-reduced-motion:reduce){.pixel-switch-demo *,.pixel-switch-demo *::before,.pixel-switch-demo *::after,.pixel-switch-demo{animation:none!important; transition:none!important}
}
`}</style>
      <button
        type="button"
        role="switch"
        aria-label={label}
        aria-checked={on}
        onClick={() => set(!on)}
      >
        <i>{on ? "1" : "0"}</i>
      </button>
      <span>{label}</span>
    </div>
  );
}
