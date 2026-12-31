"use client";
import { useState } from "react";
export default function ShineButton({
  label = "Upgrade",
}: { label?: string } = {}) {
  const [on, set] = useState(false);
  return (
    <div className="shine-button-demo">
      <style>{`.shine-button-demo{font:500 16px/1.5 system-ui; display:grid; place-items:center; min-height:180px; padding:20px; box-sizing:border-box; width:100%; isolation:isolate; border-radius:20px; position:relative}
.shine-button-demo *{box-sizing:border-box}
.shine-button-demo button,.shine-button-demo input{font:inherit; color:inherit; min-width:0}
.shine-button-demo button{cursor:pointer; background:none; border:none}
.shine-button-demo button{display:flex; align-items:center; gap:14px; padding:14px 30px; position:relative; font-size:18px; font-weight:bold; color:white; border-radius:14px; transition:.3s; background:linear-gradient(110deg,#5b25bc 25%,#c486ff 50%,#5b25bc 75%); background-size:300%; animation:shine-button-motion 3s infinite}
.shine-button-demo span{font-size:22px; transition:.3s}
.shine-button-demo button[aria-pressed=true]{background:#12634e; color:white; animation:none}
@keyframes shine-button-motion{to{background-position:150%}
}
@media(prefers-reduced-motion:reduce){.shine-button-demo *,.shine-button-demo *::before,.shine-button-demo *::after,.shine-button-demo{animation:none!important; transition:none!important}
}
`}</style>
      <button type="button" aria-pressed={on} onClick={() => set(!on)}>
        <span>{on ? "✓" : "✧"}</span>
        {label}
      </button>
    </div>
  );
}
