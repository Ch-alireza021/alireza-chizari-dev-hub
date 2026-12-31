"use client";
import { useState } from "react";
export default function CheckerPattern({
  label = "Checkerboard",
}: { label?: string } = {}) {
  const [size, set] = useState(48);
  return (
    <div className="checker-pattern-demo">
      <style>{`.checker-pattern-demo{font:500 16px/1.5 system-ui; display:grid; place-items:center; min-height:180px; padding:20px; box-sizing:border-box; width:100%; isolation:isolate; border-radius:20px; position:relative}
.checker-pattern-demo *{box-sizing:border-box}
.checker-pattern-demo button,.checker-pattern-demo input{font:inherit; color:inherit; min-width:0}
.checker-pattern-demo button{cursor:pointer; background:none; border:none}
.checker-pattern-demo{padding:0}
.checker-pattern-demo div{display:grid; place-items:center; width:100%; height:240px; background:conic-gradient(#e1afef 25%,#552975 0 50%,#e1afef 0 75%,#552975 0); border-radius:18px}
.checker-pattern-demo label{display:grid; gap:10px; padding:14px 20px; background:#0e1026db; color:white; border-radius:14px; text-align:center}
.checker-pattern-demo input{accent-color:#c699ff}
@media(prefers-reduced-motion:reduce){.checker-pattern-demo *,.checker-pattern-demo *::before,.checker-pattern-demo *::after,.checker-pattern-demo{animation:none!important; transition:none!important}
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
