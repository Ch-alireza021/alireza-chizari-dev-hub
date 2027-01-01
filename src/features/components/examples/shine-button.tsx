"use client";
import { useState } from "react";
export default function ShineButton({
  label = "Get Started",
}: { label?: string } = {}) {
  const [on, set] = useState(false);
  return (
    <div className="shine-button-demo">
      <style>{`.shine-button-demo{font:500 16px/1.5 system-ui; display:grid; place-items:center; min-height:180px; padding:20px; box-sizing:border-box; width:100%; isolation:isolate; border-radius:20px; position:relative}
.shine-button-demo *{box-sizing:border-box}
.shine-button-demo button,.shine-button-demo input{font:inherit; color:inherit; min-width:0}
.shine-button-demo button{cursor:pointer; background:none; border:none}
.shine-button-demo button{display:flex;align-items:center;gap:24px;padding:17px 48px;position:relative;font-size:24px;font-weight:bold;color:white;border-radius:60px;transition:.3s;background:linear-gradient(165deg,#ce87ff,#7927ed 48%,#5011b8);box-shadow:0 10px 26px #6821d94d,inset 0 2px 4px #ffffff99}
.shine-button-demo button:hover{transform:translateY(-4px)}
.shine-button-demo span{font-size:30px; transition:.3s}
.shine-button-demo button[aria-pressed=true]{background:#12634e; color:white; animation:none}
@media(prefers-reduced-motion:reduce){.shine-button-demo *,.shine-button-demo *::before,.shine-button-demo *::after,.shine-button-demo{animation:none!important; transition:none!important}
}
`}</style>
      <button type="button" aria-pressed={on} onClick={() => set(!on)}>
        {label}
        <span>{on ? "✓" : "→"}</span>
      </button>
    </div>
  );
}
