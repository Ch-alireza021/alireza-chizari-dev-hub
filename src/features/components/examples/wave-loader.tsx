"use client";
import { useState } from "react";
export default function WaveLoader({
  label = "Loading",
}: { label?: string } = {}) {
  const [paused, set] = useState(false);
  return (
    <div className="wave-loader-demo">
      <style>{`.wave-loader-demo{font:500 16px/1.5 system-ui; display:grid; place-items:center; min-height:180px; padding:20px; box-sizing:border-box; width:100%; isolation:isolate; border-radius:20px; position:relative}
.wave-loader-demo *{box-sizing:border-box}
.wave-loader-demo button,.wave-loader-demo input{font:inherit; color:inherit; min-width:0}
.wave-loader-demo button{cursor:pointer; background:none; border:none}
.wave-loader-demo button{width:100%; display:grid; place-items:center; grid-template-rows:122px auto; gap:12px}
.wave-loader-demo i{width:68px; height:68px; display:block; width:9px; height:60px; background:#498ee4; box-shadow:18px 10px #55bcca,-18px -10px #9175f5,36px 0 #57ddaf,-36px 0 #bd82ff; animation:wave-loader-motion 1.25s ease-in-out infinite alternate}
@keyframes wave-loader-motion{to{transform:scaleY(-1)}
}
@media(prefers-reduced-motion:reduce){.wave-loader-demo *,.wave-loader-demo *::before,.wave-loader-demo *::after,.wave-loader-demo{animation:none!important; transition:none!important}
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
