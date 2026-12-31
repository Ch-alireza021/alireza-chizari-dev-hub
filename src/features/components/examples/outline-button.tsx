"use client";
import { useState } from "react";
export default function OutlineButton({
  label = "Follow",
}: { label?: string } = {}) {
  const [on, set] = useState(false);
  return (
    <div className="outline-button-demo">
      <style>{`.outline-button-demo{font:500 16px/1.5 system-ui; display:grid; place-items:center; min-height:180px; padding:20px; box-sizing:border-box; width:100%; isolation:isolate; border-radius:20px; position:relative}
.outline-button-demo *{box-sizing:border-box}
.outline-button-demo button,.outline-button-demo input{font:inherit; color:inherit; min-width:0}
.outline-button-demo button{cursor:pointer; background:none; border:none}
.outline-button-demo button{display:flex; align-items:center; gap:14px; padding:14px 30px; position:relative; font-size:18px; font-weight:bold; color:white; border-radius:14px; transition:.3s; color:inherit; border:2px solid currentColor; border-radius:40px}
.outline-button-demo span{font-size:22px; transition:.3s}
.outline-button-demo button[aria-pressed=true]{background:#12634e; color:white; animation:none}
.outline-button-demo button:hover{box-shadow:0 0 0 5px #958bd655}
@media(prefers-reduced-motion:reduce){.outline-button-demo *,.outline-button-demo *::before,.outline-button-demo *::after,.outline-button-demo{animation:none!important; transition:none!important}
}
`}</style>
      <button type="button" aria-pressed={on} onClick={() => set(!on)}>
        <span>{on ? "✓" : "＋"}</span>
        {label}
      </button>
    </div>
  );
}
