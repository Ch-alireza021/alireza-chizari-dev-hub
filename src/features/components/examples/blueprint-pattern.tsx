"use client";
import { useState } from "react";
export default function BlueprintPattern({
  label = "Blueprint",
}: { label?: string } = {}) {
  const [size, set] = useState(48);
  return (
    <div className="blueprint-pattern-demo">
      <style>{`.blueprint-pattern-demo{font:500 16px/1.5 system-ui; display:grid; place-items:center; min-height:180px; padding:20px; box-sizing:border-box; width:100%; isolation:isolate; border-radius:20px; position:relative}
.blueprint-pattern-demo *{box-sizing:border-box}
.blueprint-pattern-demo button,.blueprint-pattern-demo input{font:inherit; color:inherit; min-width:0}
.blueprint-pattern-demo button{cursor:pointer; background:none; border:none}
.blueprint-pattern-demo{padding:0}
.blueprint-pattern-demo div{display:grid; place-items:center; width:100%; height:240px; background:linear-gradient(#ffffff44 1px,transparent 1px),linear-gradient(90deg,#ffffff44 1px,transparent 1px),#2358ae; border-radius:18px}
.blueprint-pattern-demo label{display:grid; gap:10px; padding:14px 20px; background:#0e1026db; color:white; border-radius:14px; text-align:center}
.blueprint-pattern-demo input{accent-color:#c699ff}
@media(prefers-reduced-motion:reduce){.blueprint-pattern-demo *,.blueprint-pattern-demo *::before,.blueprint-pattern-demo *::after,.blueprint-pattern-demo{animation:none!important; transition:none!important}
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
