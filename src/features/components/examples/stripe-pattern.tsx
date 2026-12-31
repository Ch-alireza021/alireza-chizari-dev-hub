"use client";
import { useState } from "react";
export default function StripePattern({
  label = "Candy",
}: { label?: string } = {}) {
  const [size, set] = useState(48);
  return (
    <div className="stripe-pattern-demo">
      <style>{`.stripe-pattern-demo{font:500 16px/1.5 system-ui; display:grid; place-items:center; min-height:180px; padding:20px; box-sizing:border-box; width:100%; isolation:isolate; border-radius:20px; position:relative}
.stripe-pattern-demo *{box-sizing:border-box}
.stripe-pattern-demo button,.stripe-pattern-demo input{font:inherit; color:inherit; min-width:0}
.stripe-pattern-demo button{cursor:pointer; background:none; border:none}
.stripe-pattern-demo{padding:0}
.stripe-pattern-demo div{display:grid; place-items:center; width:100%; height:240px; background:linear-gradient(45deg,#ff9bad 25%,#ffe6c9 25% 50%,#ff9bad 50% 75%,#ffe6c9 75%); border-radius:18px}
.stripe-pattern-demo label{display:grid; gap:10px; padding:14px 20px; background:#0e1026db; color:white; border-radius:14px; text-align:center}
.stripe-pattern-demo input{accent-color:#c699ff}
@media(prefers-reduced-motion:reduce){.stripe-pattern-demo *,.stripe-pattern-demo *::before,.stripe-pattern-demo *::after,.stripe-pattern-demo{animation:none!important; transition:none!important}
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
