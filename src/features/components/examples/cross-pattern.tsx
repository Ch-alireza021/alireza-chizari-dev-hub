"use client";
import { useState } from "react";
export default function CrossPattern({
  label = "Crosses",
}: { label?: string } = {}) {
  const [size, set] = useState(48);
  return (
    <div className="cross-pattern-demo">
      <style>{`.cross-pattern-demo{font:500 16px/1.5 system-ui; display:grid; place-items:center; min-height:180px; padding:20px; box-sizing:border-box; width:100%; isolation:isolate; border-radius:20px; position:relative}
.cross-pattern-demo *{box-sizing:border-box}
.cross-pattern-demo button,.cross-pattern-demo input{font:inherit; color:inherit; min-width:0}
.cross-pattern-demo button{cursor:pointer; background:none; border:none}
.cross-pattern-demo{padding:0}
.cross-pattern-demo div{display:grid; place-items:center; width:100%; height:240px; background:linear-gradient(45deg,transparent 47%,#ffe7c0 47% 53%,transparent 53%),linear-gradient(-45deg,transparent 47%,#ffe7c0 47% 53%,transparent 53%),#d3455c; border-radius:18px}
.cross-pattern-demo label{display:grid; gap:10px; padding:14px 20px; background:#0e1026db; color:white; border-radius:14px; text-align:center}
.cross-pattern-demo input{accent-color:#c699ff}
@media(prefers-reduced-motion:reduce){.cross-pattern-demo *,.cross-pattern-demo *::before,.cross-pattern-demo *::after,.cross-pattern-demo{animation:none!important; transition:none!important}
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
