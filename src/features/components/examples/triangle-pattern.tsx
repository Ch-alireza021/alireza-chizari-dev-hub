"use client";
import { useState } from "react";
export default function TrianglePattern({
  label = "Peaks",
}: { label?: string } = {}) {
  const [size, set] = useState(48);
  return (
    <div className="triangle-pattern-demo">
      <style>{`.triangle-pattern-demo{font:500 16px/1.5 system-ui; display:grid; place-items:center; min-height:180px; padding:20px; box-sizing:border-box; width:100%; isolation:isolate; border-radius:20px; position:relative}
.triangle-pattern-demo *{box-sizing:border-box}
.triangle-pattern-demo button,.triangle-pattern-demo input{font:inherit; color:inherit; min-width:0}
.triangle-pattern-demo button{cursor:pointer; background:none; border:none}
.triangle-pattern-demo{padding:0}
.triangle-pattern-demo div{display:grid; place-items:center; width:100%; height:240px; background:linear-gradient(135deg,#8151bd 50%,#f9b37e 50%); border-radius:18px}
.triangle-pattern-demo label{display:grid; gap:10px; padding:14px 20px; background:#0e1026db; color:white; border-radius:14px; text-align:center}
.triangle-pattern-demo input{accent-color:#c699ff}
@media(prefers-reduced-motion:reduce){.triangle-pattern-demo *,.triangle-pattern-demo *::before,.triangle-pattern-demo *::after,.triangle-pattern-demo{animation:none!important; transition:none!important}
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
