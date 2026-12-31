"use client";
import { useState } from "react";
export default function MeshPattern({
  label = "Mesh",
}: { label?: string } = {}) {
  const [size, set] = useState(48);
  return (
    <div className="mesh-pattern-demo">
      <style>{`.mesh-pattern-demo{font:500 16px/1.5 system-ui; display:grid; place-items:center; min-height:180px; padding:20px; box-sizing:border-box; width:100%; isolation:isolate; border-radius:20px; position:relative}
.mesh-pattern-demo *{box-sizing:border-box}
.mesh-pattern-demo button,.mesh-pattern-demo input{font:inherit; color:inherit; min-width:0}
.mesh-pattern-demo button{cursor:pointer; background:none; border:none}
.mesh-pattern-demo{padding:0}
.mesh-pattern-demo div{display:grid; place-items:center; width:100%; height:240px; background:radial-gradient(at 35% 30%,#ee93b9,transparent 55%),radial-gradient(at 70% 65%,#92fff2,transparent 55%),#755ae3; border-radius:18px}
.mesh-pattern-demo label{display:grid; gap:10px; padding:14px 20px; background:#0e1026db; color:white; border-radius:14px; text-align:center}
.mesh-pattern-demo input{accent-color:#c699ff}
@media(prefers-reduced-motion:reduce){.mesh-pattern-demo *,.mesh-pattern-demo *::before,.mesh-pattern-demo *::after,.mesh-pattern-demo{animation:none!important; transition:none!important}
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
