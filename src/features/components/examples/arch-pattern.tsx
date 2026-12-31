"use client";
import { useState } from "react";
export default function ArchPattern({
  label = "Arches",
}: { label?: string } = {}) {
  const [size, set] = useState(48);
  return (
    <div className="arch-pattern-demo">
      <style>{`.arch-pattern-demo{font:500 16px/1.5 system-ui; display:grid; place-items:center; min-height:180px; padding:20px; box-sizing:border-box; width:100%; isolation:isolate; border-radius:20px; position:relative}
.arch-pattern-demo *{box-sizing:border-box}
.arch-pattern-demo button,.arch-pattern-demo input{font:inherit; color:inherit; min-width:0}
.arch-pattern-demo button{cursor:pointer; background:none; border:none}
.arch-pattern-demo{padding:0}
.arch-pattern-demo div{display:grid; place-items:center; width:100%; height:240px; background:repeating-radial-gradient(circle at 50% 100%,#e9ad54 0 3px,#173235 4px 8px); border-radius:18px}
.arch-pattern-demo label{display:grid; gap:10px; padding:14px 20px; background:#0e1026db; color:white; border-radius:14px; text-align:center}
.arch-pattern-demo input{accent-color:#c699ff}
@media(prefers-reduced-motion:reduce){.arch-pattern-demo *,.arch-pattern-demo *::before,.arch-pattern-demo *::after,.arch-pattern-demo{animation:none!important; transition:none!important}
}
`}</style>
      <div style={{ backgroundSize: size + "px " + size + "px" }}>
        <label>
          {label} · {size}px
          <input
            type="range"
            min={16}
            max={128}
            value={size}
            onChange={(e) => set(+e.target.value)}
          />
        </label>
      </div>
    </div>
  );
}
