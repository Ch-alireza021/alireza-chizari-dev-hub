"use client";
import { useState } from "react";
export default function SplitButton({
  label = "Next",
}: { label?: string } = {}) {
  const [on, set] = useState(false);
  return (
    <div className="split-button-demo">
      <style>{`.split-button-demo{font:500 16px/1.5 system-ui; display:grid; place-items:center; min-height:180px; padding:20px; box-sizing:border-box; width:100%; isolation:isolate; border-radius:20px; position:relative}
.split-button-demo *{box-sizing:border-box}
.split-button-demo button,.split-button-demo input{font:inherit; color:inherit; min-width:0}
.split-button-demo button{cursor:pointer; background:none; border:none}
.split-button-demo button{display:flex; align-items:center; gap:14px; padding:14px 30px; position:relative; font-size:18px; font-weight:bold; color:white; border-radius:14px; transition:.3s; background:#2450bc; padding-left:70px}
.split-button-demo span{font-size:22px; transition:.3s}
.split-button-demo button[aria-pressed=true]{background:#12634e; color:white; animation:none}
.split-button-demo span{position:absolute; left:0; top:0; bottom:0; background:#142b72; width:52px; display:grid; place-items:center; border-radius:14px 0 0 14px}
.split-button-demo button:hover span{width:63px}
@media(prefers-reduced-motion:reduce){.split-button-demo *,.split-button-demo *::before,.split-button-demo *::after,.split-button-demo{animation:none!important; transition:none!important}
}
`}</style>
      <button type="button" aria-pressed={on} onClick={() => set(!on)}>
        <span>{on ? "✓" : "→"}</span>
        {label}
      </button>
    </div>
  );
}
