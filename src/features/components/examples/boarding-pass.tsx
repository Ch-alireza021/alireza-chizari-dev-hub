"use client";
import { useState } from "react";
export default function BoardingPass({
  label = "Boarding pass",
}: { label?: string } = {}) {
  const [open, set] = useState(false);
  return (
    <div className="boarding-pass-demo">
      <style>{`.boarding-pass-demo{font:500 16px/1.5 system-ui; display:grid; place-items:center; min-height:180px; padding:20px; box-sizing:border-box; width:100%; isolation:isolate; border-radius:20px; position:relative}
.boarding-pass-demo *{box-sizing:border-box}
.boarding-pass-demo button,.boarding-pass-demo input{font:inherit; color:inherit; min-width:0}
.boarding-pass-demo button{cursor:pointer; background:none; border:none}
.boarding-pass-demo{padding:6px}
.boarding-pass-demo article{color:white; background:linear-gradient(110deg,#133f75 65%,#2566af 65%); display:grid; gap:12px; width:100%; max-width:355px; padding:26px; border-radius:20px; box-shadow:0 12px 26px #0002}
.boarding-pass-demo small{text-transform:uppercase; letter-spacing:2px}
.boarding-pass-demo b{font-size:clamp(23px,5vw,32px)}
.boarding-pass-demo button{justify-self:start; border-radius:22px; border:1px solid #fff9; padding:5px 16px; font-size:14px}
.boarding-pass-demo button:hover{background:#ffffff33}
.boarding-pass-demo article{border-inline:6px dotted white}
@media(prefers-reduced-motion:reduce){.boarding-pass-demo *,.boarding-pass-demo *::before,.boarding-pass-demo *::after,.boarding-pass-demo{animation:none!important; transition:none!important}
}
`}</style>
      <article>
        <small>{label}</small>
        <b>THR → DXB</b>
        <span>{open ? "Seat 12A · Zone B" : "08:45 · Gate 04"}</span>
        <button type="button" aria-expanded={open} onClick={() => set(!open)}>
          {open ? "← Back" : "Details →"}
        </button>
      </article>
    </div>
  );
}
