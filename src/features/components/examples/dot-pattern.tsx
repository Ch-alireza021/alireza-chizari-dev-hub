"use client";
import { useState } from "react";
export default function DotPattern({ label = "Ink" }: { label?: string } = {}) {
  const [size, set] = useState(48);
  return (
    <div className="dot-pattern-demo">
      <style>{`.dot-pattern-demo{font:500 16px/1.5 system-ui; display:grid; place-items:center; min-height:180px; padding:20px; box-sizing:border-box; width:100%; isolation:isolate; border-radius:20px; position:relative}
.dot-pattern-demo *{box-sizing:border-box}
.dot-pattern-demo button,.dot-pattern-demo input{font:inherit; color:inherit; min-width:0}
.dot-pattern-demo button{cursor:pointer; background:none; border:none}
.dot-pattern-demo{padding:0}
.dot-pattern-demo div{display:grid; place-items:center; width:100%; height:240px; background:radial-gradient(#a6adff 2px,transparent 2.5px) #232246; border-radius:18px}
.dot-pattern-demo label{display:grid; gap:10px; padding:14px 20px; background:#0e1026db; color:white; border-radius:14px; text-align:center}
.dot-pattern-demo input{accent-color:#c699ff}
@media(prefers-reduced-motion:reduce){.dot-pattern-demo *,.dot-pattern-demo *::before,.dot-pattern-demo *::after,.dot-pattern-demo{animation:none!important; transition:none!important}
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
