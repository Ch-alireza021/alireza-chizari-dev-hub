"use client";
import { useState } from "react";
export default function DiamondLoader({
  label = "Loading",
}: { label?: string } = {}) {
  const [paused, set] = useState(false);
  return (
    <div className="diamond-loader-demo">
      <style>{`.diamond-loader-demo{font:500 16px/1.5 system-ui; display:grid; place-items:center; min-height:180px; padding:20px; box-sizing:border-box; width:100%; isolation:isolate; border-radius:20px; position:relative}
.diamond-loader-demo *{box-sizing:border-box}
.diamond-loader-demo button,.diamond-loader-demo input{font:inherit; color:inherit; min-width:0}
.diamond-loader-demo button{cursor:pointer; background:none; border:none}
.diamond-loader-demo button{width:100%; display:grid; place-items:center; grid-template-rows:122px auto; gap:12px}
.diamond-loader-demo i{width:68px; height:68px; display:block; background:linear-gradient(45deg,#ad60ff,#74ecfa); clip-path:polygon(50% 0,100% 50%,50% 100%,0 50%); animation:diamond-loader-motion 1.25s linear infinite }
@keyframes diamond-loader-motion{to{transform:rotateY(360deg)}
}
@media(prefers-reduced-motion:reduce){.diamond-loader-demo *,.diamond-loader-demo *::before,.diamond-loader-demo *::after,.diamond-loader-demo{animation:none!important; transition:none!important}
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
