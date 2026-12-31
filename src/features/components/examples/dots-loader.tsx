"use client";
import { useState } from "react";
export default function DotsLoader({
  label = "Loading",
}: { label?: string } = {}) {
  const [paused, set] = useState(false);
  return (
    <div className="dots-loader-demo">
      <style>{`.dots-loader-demo{font:500 16px/1.5 system-ui; display:grid; place-items:center; min-height:180px; padding:20px; box-sizing:border-box; width:100%; isolation:isolate; border-radius:20px; position:relative}
.dots-loader-demo *{box-sizing:border-box}
.dots-loader-demo button,.dots-loader-demo input{font:inherit; color:inherit; min-width:0}
.dots-loader-demo button{cursor:pointer; background:none; border:none}
.dots-loader-demo button{width:100%; display:grid; place-items:center; grid-template-rows:122px auto; gap:12px}
.dots-loader-demo i{width:68px; height:68px; display:block; height:16px; width:16px; border-radius:50%; background:#a765ed; box-shadow:-30px 0 #f477b5,30px 0 #6cbcff; animation:dots-loader-motion 1.25s linear infinite }
@keyframes dots-loader-motion{to{transform:rotate(180deg)}
}
@media(prefers-reduced-motion:reduce){.dots-loader-demo *,.dots-loader-demo *::before,.dots-loader-demo *::after,.dots-loader-demo{animation:none!important; transition:none!important}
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
