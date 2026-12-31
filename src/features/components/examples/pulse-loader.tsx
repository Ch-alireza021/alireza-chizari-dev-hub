"use client";
import { useState } from "react";
export default function PulseLoader({
  label = "Loading",
}: { label?: string } = {}) {
  const [paused, set] = useState(false);
  return (
    <div className="pulse-loader-demo">
      <style>{`.pulse-loader-demo{font:500 16px/1.5 system-ui; display:grid; place-items:center; min-height:180px; padding:20px; box-sizing:border-box; width:100%; isolation:isolate; border-radius:20px; position:relative}
.pulse-loader-demo *{box-sizing:border-box}
.pulse-loader-demo button,.pulse-loader-demo input{font:inherit; color:inherit; min-width:0}
.pulse-loader-demo button{cursor:pointer; background:none; border:none}
.pulse-loader-demo button{width:100%; display:grid; place-items:center; grid-template-rows:122px auto; gap:12px}
.pulse-loader-demo i{width:68px; height:68px; display:block; background:#ed6099; border-radius:50%; box-shadow:0 0 0 20px #ed609933; animation:pulse-loader-motion 1.25s ease-in-out infinite alternate}
@keyframes pulse-loader-motion{to{transform:scale(.4)}
}
@media(prefers-reduced-motion:reduce){.pulse-loader-demo *,.pulse-loader-demo *::before,.pulse-loader-demo *::after,.pulse-loader-demo{animation:none!important; transition:none!important}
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
