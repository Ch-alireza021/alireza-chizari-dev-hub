"use client";
import { useState } from "react";
export default function TilePattern({
  label = "Mosaic",
}: { label?: string } = {}) {
  const [size, set] = useState(48);
  return (
    <div className="tile-pattern-demo">
      <style>{`.tile-pattern-demo{font:500 16px/1.5 system-ui; display:grid; place-items:center; min-height:180px; padding:20px; box-sizing:border-box; width:100%; isolation:isolate; border-radius:20px; position:relative}
.tile-pattern-demo *{box-sizing:border-box}
.tile-pattern-demo button,.tile-pattern-demo input{font:inherit; color:inherit; min-width:0}
.tile-pattern-demo button{cursor:pointer; background:none; border:none}
.tile-pattern-demo{padding:0}
.tile-pattern-demo div{display:grid; place-items:center; width:100%; height:240px; background:conic-gradient(from 45deg,#3bceb1 25%,#173959 0 50%,#ee9d66 0 75%,#315582 0); border-radius:18px}
.tile-pattern-demo label{display:grid; gap:10px; padding:14px 20px; background:#0e1026db; color:white; border-radius:14px; text-align:center}
.tile-pattern-demo input{accent-color:#c699ff}
@media(prefers-reduced-motion:reduce){.tile-pattern-demo *,.tile-pattern-demo *::before,.tile-pattern-demo *::after,.tile-pattern-demo{animation:none!important; transition:none!important}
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
