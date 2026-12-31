"use client";
import { useState } from "react";
export default function OrbitLoader({
  label = "Loading",
}: { label?: string } = {}) {
  const [paused, set] = useState(false);
  return (
    <div className="orbit-loader-demo">
      <style>{`.orbit-loader-demo{font:500 16px/1.5 system-ui; display:grid; place-items:center; min-height:180px; padding:20px; box-sizing:border-box; width:100%; isolation:isolate; border-radius:20px; position:relative}
.orbit-loader-demo *{box-sizing:border-box}
.orbit-loader-demo button,.orbit-loader-demo input{font:inherit; color:inherit; min-width:0}
.orbit-loader-demo button{cursor:pointer; background:none; border:none}
.orbit-loader-demo button{width:100%; display:grid; place-items:center; grid-template-rows:122px auto; gap:12px}
.orbit-loader-demo i{width:68px; height:68px; display:block; border:4px solid #9777ea45; border-top-color:#bd89ff; border-radius:50%; animation:orbit-loader-motion 1.25s linear infinite }
@keyframes orbit-loader-motion{to{transform:rotate(360deg)}
}
@media(prefers-reduced-motion:reduce){.orbit-loader-demo *,.orbit-loader-demo *::before,.orbit-loader-demo *::after,.orbit-loader-demo{animation:none!important; transition:none!important}
}
`}</style>
      <button
        type="button"
        aria-label={paused ? "Resume" : "Pause"}
        aria-pressed={paused}
        onClick={() => set(!paused)}
      >
        <i style={{ animationPlayState: paused ? "paused" : "running" }} />
        {paused ? "Paused" : label}
      </button>
    </div>
  );
}
