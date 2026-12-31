"use client";
import { useState } from "react";
export default function RingLoader({
  label = "Loading",
}: { label?: string } = {}) {
  const [paused, set] = useState(false);
  return (
    <div className="ring-loader-demo">
      <style>{`.ring-loader-demo{font:500 16px/1.5 system-ui; display:grid; place-items:center; min-height:180px; padding:20px; box-sizing:border-box; width:100%; isolation:isolate; border-radius:20px; position:relative}
.ring-loader-demo *{box-sizing:border-box}
.ring-loader-demo button,.ring-loader-demo input{font:inherit; color:inherit; min-width:0}
.ring-loader-demo button{cursor:pointer; background:none; border:none}
.ring-loader-demo button{width:100%; display:grid; place-items:center; grid-template-rows:122px auto; gap:12px}
.ring-loader-demo i{width:68px; height:68px; display:block; border:6px solid #5cced5; border-inline-color:#c25def; border-radius:50%; box-shadow:inset 0 0 12px #9258ea; animation:ring-loader-motion 1.25s linear infinite }
@keyframes ring-loader-motion{to{transform:rotateX(360deg) rotate(180deg)}
}
@media(prefers-reduced-motion:reduce){.ring-loader-demo *,.ring-loader-demo *::before,.ring-loader-demo *::after,.ring-loader-demo{animation:none!important; transition:none!important}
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
