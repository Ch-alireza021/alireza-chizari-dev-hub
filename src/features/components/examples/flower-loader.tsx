"use client";
import { useState } from "react";
export default function FlowerLoader({
  label = "Loading",
}: { label?: string } = {}) {
  const [paused, set] = useState(false);
  return (
    <div className="flower-loader-demo">
      <style>{`.flower-loader-demo{font:500 16px/1.5 system-ui; display:grid; place-items:center; min-height:180px; padding:20px; box-sizing:border-box; width:100%; isolation:isolate; border-radius:20px; position:relative}
.flower-loader-demo *{box-sizing:border-box}
.flower-loader-demo button,.flower-loader-demo input{font:inherit; color:inherit; min-width:0}
.flower-loader-demo button{cursor:pointer; background:none; border:none}
.flower-loader-demo button{width:100%; display:grid; place-items:center; grid-template-rows:122px auto; gap:12px}
.flower-loader-demo i{width:68px; height:68px; display:block; border-radius:50%; width:32px; height:32px; background:#ffca73; box-shadow:0 24px #fa7f97,24px 0 #fa7f97,0 -24px #fa7f97,-24px 0 #fa7f97; animation:flower-loader-motion 1.25s linear infinite }
@keyframes flower-loader-motion{to{transform:rotate(360deg)}
}
@media(prefers-reduced-motion:reduce){.flower-loader-demo *,.flower-loader-demo *::before,.flower-loader-demo *::after,.flower-loader-demo{animation:none!important; transition:none!important}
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
