"use client";
import { useState } from "react";
export default function TravelCard({
  label = "Weekend escape",
}: { label?: string } = {}) {
  const [open, set] = useState(false);
  return (
    <div className="travel-card-demo">
      <style>{`.travel-card-demo{font:500 16px/1.5 system-ui; display:grid; place-items:center; min-height:180px; padding:20px; box-sizing:border-box; width:100%; isolation:isolate; border-radius:20px; position:relative}
.travel-card-demo *{box-sizing:border-box}
.travel-card-demo button,.travel-card-demo input{font:inherit; color:inherit; min-width:0}
.travel-card-demo button{cursor:pointer; background:none; border:none}
.travel-card-demo{padding:6px}
.travel-card-demo article{color:white; background:linear-gradient(155deg,#154270 45%,#23718b 45% 65%,#15545a 65%); display:grid; gap:12px; width:100%; max-width:355px; padding:26px; border-radius:20px; box-shadow:0 12px 26px #0002}
.travel-card-demo small{text-transform:uppercase; letter-spacing:2px}
.travel-card-demo b{font-size:clamp(23px,5vw,32px)}
.travel-card-demo button{justify-self:start; border-radius:22px; border:1px solid #fff9; padding:5px 16px; font-size:14px}
.travel-card-demo button:hover{background:#ffffff33}
@media(prefers-reduced-motion:reduce){.travel-card-demo *,.travel-card-demo *::before,.travel-card-demo *::after,.travel-card-demo{animation:none!important; transition:none!important}
}
`}</style>
      <article>
        <small>{label}</small>
        <b>Caspian sea</b>
        <span>
          {open ? "Includes breakfast and a city tour" : "2 nights · 3 days"}
        </span>
        <button type="button" aria-expanded={open} onClick={() => set(!open)}>
          {open ? "← Back" : "Details →"}
        </button>
      </article>
    </div>
  );
}
