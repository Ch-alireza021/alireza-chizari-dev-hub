"use client";
import { useState } from "react";
export default function SunPattern({
  label = "Sunburst",
}: { label?: string } = {}) {
  const [size, set] = useState(48);
  return (
    <div className="sun-pattern-demo">
      <style>{`.sun-pattern-demo{font:500 16px/1.5 system-ui; display:grid; place-items:center; min-height:180px; padding:20px; box-sizing:border-box; width:100%; isolation:isolate; border-radius:20px; position:relative}
.sun-pattern-demo *{box-sizing:border-box}
.sun-pattern-demo button,.sun-pattern-demo input{font:inherit; color:inherit; min-width:0}
.sun-pattern-demo button{cursor:pointer; background:none; border:none}
.sun-pattern-demo{padding:0}
.sun-pattern-demo div{display:grid; place-items:center; width:100%; height:240px; background:repeating-conic-gradient(#ffcf54 0 15deg,#ff8f3c 15deg 30deg); border-radius:18px}
.sun-pattern-demo label{display:grid; gap:10px; padding:14px 20px; background:#0e1026db; color:white; border-radius:14px; text-align:center}
.sun-pattern-demo input{accent-color:#c699ff}
@media(prefers-reduced-motion:reduce){.sun-pattern-demo *,.sun-pattern-demo *::before,.sun-pattern-demo *::after,.sun-pattern-demo{animation:none!important; transition:none!important}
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
