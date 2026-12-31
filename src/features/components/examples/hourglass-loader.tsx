"use client";
import { useState } from "react";
export default function HourglassLoader({
  label = "Loading",
}: { label?: string } = {}) {
  const [paused, set] = useState(false);
  return (
    <div className="hourglass-loader-demo">
      <style>{`.hourglass-loader-demo{font:500 16px/1.5 system-ui; display:grid; place-items:center; min-height:180px; padding:20px; box-sizing:border-box; width:100%; isolation:isolate; border-radius:20px; position:relative}
.hourglass-loader-demo *{box-sizing:border-box}
.hourglass-loader-demo button,.hourglass-loader-demo input{font:inherit; color:inherit; min-width:0}
.hourglass-loader-demo button{cursor:pointer; background:none; border:none}
.hourglass-loader-demo button{width:100%; display:grid; place-items:center; grid-template-rows:122px auto; gap:12px}
.hourglass-loader-demo i{width:68px; height:68px; display:block; background:linear-gradient(#ffc36b,#e75f44); clip-path:polygon(0 0,100% 0,0 100%,100% 100%); animation:hourglass-loader-motion 1.25s linear infinite }
@keyframes hourglass-loader-motion{to{transform:rotate(180deg)}
}
@media(prefers-reduced-motion:reduce){.hourglass-loader-demo *,.hourglass-loader-demo *::before,.hourglass-loader-demo *::after,.hourglass-loader-demo{animation:none!important; transition:none!important}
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
