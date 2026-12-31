"use client";
import { useState } from "react";
export default function BounceLoader({
  label = "Loading",
}: { label?: string } = {}) {
  const [paused, set] = useState(false);
  return (
    <div className="bounce-loader-demo">
      <style>{`.bounce-loader-demo{font:500 16px/1.5 system-ui; display:grid; place-items:center; min-height:180px; padding:20px; box-sizing:border-box; width:100%; isolation:isolate; border-radius:20px; position:relative}
.bounce-loader-demo *{box-sizing:border-box}
.bounce-loader-demo button,.bounce-loader-demo input{font:inherit; color:inherit; min-width:0}
.bounce-loader-demo button{cursor:pointer; background:none; border:none}
.bounce-loader-demo button{width:100%; display:grid; place-items:center; grid-template-rows:122px auto; gap:12px}
.bounce-loader-demo i{width:68px; height:68px; display:block; width:40px; height:40px; border-radius:50%; background:radial-gradient(at 25% 25%,#ffe4a3,#f17021); transform:translateY(-28px); animation:bounce-loader-motion 1.25s ease-in-out infinite alternate}
@keyframes bounce-loader-motion{to{transform:translateY(28px) scaleY(.8)}
}
@media(prefers-reduced-motion:reduce){.bounce-loader-demo *,.bounce-loader-demo *::before,.bounce-loader-demo *::after,.bounce-loader-demo{animation:none!important; transition:none!important}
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
