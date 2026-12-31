"use client";
import { useState } from "react";
export default function SquareLoader({
  label = "Loading",
}: { label?: string } = {}) {
  const [paused, set] = useState(false);
  return (
    <div className="square-loader-demo">
      <style>{`.square-loader-demo{font:500 16px/1.5 system-ui; display:grid; place-items:center; min-height:180px; padding:20px; box-sizing:border-box; width:100%; isolation:isolate; border-radius:20px; position:relative}
.square-loader-demo *{box-sizing:border-box}
.square-loader-demo button,.square-loader-demo input{font:inherit; color:inherit; min-width:0}
.square-loader-demo button{cursor:pointer; background:none; border:none}
.square-loader-demo button{width:100%; display:grid; place-items:center; grid-template-rows:122px auto; gap:12px}
.square-loader-demo i{width:68px; height:68px; display:block; border:5px double #749dea; border-radius:12px; animation:square-loader-motion 1.25s ease-in-out infinite alternate}
@keyframes square-loader-motion{to{transform:rotate(180deg) scale(.5)}
}
@media(prefers-reduced-motion:reduce){.square-loader-demo *,.square-loader-demo *::before,.square-loader-demo *::after,.square-loader-demo{animation:none!important; transition:none!important}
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
