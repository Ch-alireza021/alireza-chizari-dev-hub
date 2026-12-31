"use client";
import { useState } from "react";
export default function WipeButton({
  label = "Explore",
}: { label?: string } = {}) {
  const [on, set] = useState(false);
  return (
    <div className="wipe-button-demo">
      <style>{`.wipe-button-demo{font:500 16px/1.5 system-ui; display:grid; place-items:center; min-height:180px; padding:20px; box-sizing:border-box; width:100%; isolation:isolate; border-radius:20px; position:relative}
.wipe-button-demo *{box-sizing:border-box}
.wipe-button-demo button,.wipe-button-demo input{font:inherit; color:inherit; min-width:0}
.wipe-button-demo button{cursor:pointer; background:none; border:none}
.wipe-button-demo button{display:flex; align-items:center; gap:14px; padding:14px 30px; position:relative; font-size:18px; font-weight:bold; color:white; border-radius:14px; transition:.3s; background:linear-gradient(90deg,#136456 50%,#242437 50%) right/205%}
.wipe-button-demo span{font-size:22px; transition:.3s}
.wipe-button-demo button[aria-pressed=true]{background:#12634e; color:white; animation:none}
.wipe-button-demo button:hover{background-position:left}
@media(prefers-reduced-motion:reduce){.wipe-button-demo *,.wipe-button-demo *::before,.wipe-button-demo *::after,.wipe-button-demo{animation:none!important; transition:none!important}
}
`}</style>
      <button type="button" aria-pressed={on} onClick={() => set(!on)}>
        <span>{on ? "✓" : "→"}</span>
        {label}
      </button>
    </div>
  );
}
