"use client";
import { useState } from "react";
export default function ParcelCard({
  label = "Order #4022",
}: { label?: string } = {}) {
  const [open, set] = useState(false);
  return (
    <div className="parcel-card-demo">
      <style>{`.parcel-card-demo{font:500 16px/1.5 system-ui; display:grid; place-items:center; min-height:180px; padding:20px; box-sizing:border-box; width:100%; isolation:isolate; border-radius:20px; position:relative}
.parcel-card-demo *{box-sizing:border-box}
.parcel-card-demo button,.parcel-card-demo input{font:inherit; color:inherit; min-width:0}
.parcel-card-demo button{cursor:pointer; background:none; border:none}
.parcel-card-demo{padding:6px}
.parcel-card-demo article{color:white; background:linear-gradient(135deg,#242039,#50437b); display:grid; gap:12px; width:100%; max-width:355px; padding:26px; border-radius:20px; box-shadow:0 12px 26px #0002}
.parcel-card-demo small{text-transform:uppercase; letter-spacing:2px}
.parcel-card-demo b{font-size:clamp(23px,5vw,32px)}
.parcel-card-demo button{justify-self:start; border-radius:22px; border:1px solid #fff9; padding:5px 16px; font-size:14px}
.parcel-card-demo button:hover{background:#ffffff33}
.parcel-card-demo article{border-left:8px solid #fcb45d}
@media(prefers-reduced-motion:reduce){.parcel-card-demo *,.parcel-card-demo *::before,.parcel-card-demo *::after,.parcel-card-demo{animation:none!important; transition:none!important}
}
`}</style>
      <article>
        <small>{label}</small>
        <b>In transit</b>
        <span>{open ? "Last scan • Central depot" : "Arriving Tuesday"}</span>
        <button type="button" aria-expanded={open} onClick={() => set(!open)}>
          {open ? "← Back" : "Details →"}
        </button>
      </article>
    </div>
  );
}
