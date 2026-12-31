"use client";
import { useState } from "react";
export default function SkeletonLoader({
  label = "Loading",
}: { label?: string } = {}) {
  const [paused, set] = useState(false);
  return (
    <div className="skeleton-loader-demo">
      <style>{`.skeleton-loader-demo{font:500 16px/1.5 system-ui; display:grid; place-items:center; min-height:180px; padding:20px; box-sizing:border-box; width:100%; isolation:isolate; border-radius:20px; position:relative}
.skeleton-loader-demo *{box-sizing:border-box}
.skeleton-loader-demo button,.skeleton-loader-demo input{font:inherit; color:inherit; min-width:0}
.skeleton-loader-demo button{cursor:pointer; background:none; border:none}
.skeleton-loader-demo button{width:100%; display:grid; place-items:center; grid-template-rows:122px auto; gap:12px}
.skeleton-loader-demo i{width:68px; height:68px; display:block; width:85%; height:18px; border-radius:6px; background:#a88bcd; box-shadow:0 26px #a88bcd66,0 -26px #a88bcdaa; animation:skeleton-loader-motion 1.25s ease-in-out infinite alternate}
@keyframes skeleton-loader-motion{to{transform:scaleX(.75); opacity:.4}
}
@media(prefers-reduced-motion:reduce){.skeleton-loader-demo *,.skeleton-loader-demo *::before,.skeleton-loader-demo *::after,.skeleton-loader-demo{animation:none!important; transition:none!important}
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
