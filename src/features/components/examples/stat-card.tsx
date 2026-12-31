"use client";
import { useState } from "react";
export default function StatCard({
  label = "Monthly views",
}: { label?: string } = {}) {
  const [open, set] = useState(false);
  return (
    <div className="stat-card-demo">
      <style>{`.stat-card-demo{font:500 16px/1.5 system-ui; display:grid; place-items:center; min-height:180px; padding:20px; box-sizing:border-box; width:100%; isolation:isolate; border-radius:20px; position:relative}
.stat-card-demo *{box-sizing:border-box}
.stat-card-demo button,.stat-card-demo input{font:inherit; color:inherit; min-width:0}
.stat-card-demo button{cursor:pointer; background:none; border:none}
.stat-card-demo{padding:6px}
.stat-card-demo article{color:white; background:linear-gradient(130deg,#142236,#144943); display:grid; gap:12px; width:100%; max-width:355px; padding:26px; border-radius:20px; box-shadow:0 12px 26px #0002}
.stat-card-demo small{text-transform:uppercase; letter-spacing:2px}
.stat-card-demo b{font-size:clamp(23px,5vw,32px)}
.stat-card-demo button{justify-self:start; border-radius:22px; border:1px solid #fff9; padding:5px 16px; font-size:14px}
.stat-card-demo button:hover{background:#ffffff33}
.stat-card-demo b{color:#82ffd1}
@media(prefers-reduced-motion:reduce){.stat-card-demo *,.stat-card-demo *::before,.stat-card-demo *::after,.stat-card-demo{animation:none!important; transition:none!important}
}
`}</style>
      <article>
        <small>{label}</small>
        <b>48,219</b>
        <span>{open ? "40,865 last month" : "↗ 18% vs last month"}</span>
        <button type="button" aria-expanded={open} onClick={() => set(!open)}>
          {open ? "← Back" : "Details →"}
        </button>
      </article>
    </div>
  );
}
