"use client";
import { useState } from "react";
export default function RadarLoader({
  label = "Loading",
}: { label?: string } = {}) {
  const [paused, set] = useState(false);
  return (
    <div className="radar-loader-demo">
      <style>{`.radar-loader-demo{font:500 16px/1.5 system-ui; display:grid; place-items:center; min-height:180px; padding:20px; box-sizing:border-box; width:100%; isolation:isolate; border-radius:20px; position:relative}
.radar-loader-demo *{box-sizing:border-box}
.radar-loader-demo button,.radar-loader-demo input{font:inherit; color:inherit; min-width:0}
.radar-loader-demo button{cursor:pointer; background:none; border:none}
.radar-loader-demo button{width:100%; display:grid; place-items:center; grid-template-rows:122px auto; gap:12px}
.radar-loader-demo i{width:68px; height:68px; display:block; background:conic-gradient(#31dfa4,transparent 65%); border-radius:50%; outline:1px solid #31dfa4; outline-offset:6px; animation:radar-loader-motion 1.25s linear infinite }
@keyframes radar-loader-motion{to{transform:rotate(360deg)}
}
@media(prefers-reduced-motion:reduce){.radar-loader-demo *,.radar-loader-demo *::before,.radar-loader-demo *::after,.radar-loader-demo{animation:none!important; transition:none!important}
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
