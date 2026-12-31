"use client";
import { useState } from "react";
export default function WeavePattern({
  label = "Weave",
}: { label?: string } = {}) {
  const [size, set] = useState(48);
  return (
    <div className="weave-pattern-demo">
      <style>{`.weave-pattern-demo{font:500 16px/1.5 system-ui; display:grid; place-items:center; min-height:180px; padding:20px; box-sizing:border-box; width:100%; isolation:isolate; border-radius:20px; position:relative}
.weave-pattern-demo *{box-sizing:border-box}
.weave-pattern-demo button,.weave-pattern-demo input{font:inherit; color:inherit; min-width:0}
.weave-pattern-demo button{cursor:pointer; background:none; border:none}
.weave-pattern-demo{padding:0}
.weave-pattern-demo div{display:grid; place-items:center; width:100%; height:240px; background:linear-gradient(90deg,#391f5788 50%,transparent 50%),linear-gradient(#391f5788 50%,transparent 50%),#e0c3ff; border-radius:18px}
.weave-pattern-demo label{display:grid; gap:10px; padding:14px 20px; background:#0e1026db; color:white; border-radius:14px; text-align:center}
.weave-pattern-demo input{accent-color:#c699ff}
@media(prefers-reduced-motion:reduce){.weave-pattern-demo *,.weave-pattern-demo *::before,.weave-pattern-demo *::after,.weave-pattern-demo{animation:none!important; transition:none!important}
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
