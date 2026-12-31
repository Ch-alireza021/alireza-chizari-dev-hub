"use client";
import { useState } from "react";
export default function BankCard({
  label = "Virtual card",
}: { label?: string } = {}) {
  const [open, set] = useState(false);
  return (
    <div className="bank-card-demo">
      <style>{`.bank-card-demo{font:500 16px/1.5 system-ui; display:grid; place-items:center; min-height:180px; padding:20px; box-sizing:border-box; width:100%; isolation:isolate; border-radius:20px; position:relative}
.bank-card-demo *{box-sizing:border-box}
.bank-card-demo button,.bank-card-demo input{font:inherit; color:inherit; min-width:0}
.bank-card-demo button{cursor:pointer; background:none; border:none}
.bank-card-demo{padding:6px}
.bank-card-demo article{color:white; background:radial-gradient(circle at 90% 15%,#f697ff,transparent 45%),linear-gradient(125deg,#174bac,#461968); display:grid; gap:12px; width:100%; max-width:355px; padding:26px; border-radius:20px; box-shadow:0 12px 26px #0002}
.bank-card-demo small{text-transform:uppercase; letter-spacing:2px}
.bank-card-demo b{font-size:clamp(23px,5vw,32px)}
.bank-card-demo button{justify-self:start; border-radius:22px; border:1px solid #fff9; padding:5px 16px; font-size:14px}
.bank-card-demo button:hover{background:#ffffff33}
.bank-card-demo b{letter-spacing:4px}
@media(prefers-reduced-motion:reduce){.bank-card-demo *,.bank-card-demo *::before,.bank-card-demo *::after,.bank-card-demo{animation:none!important; transition:none!important}
}
`}</style>
      <article>
        <small>{label}</small>
        <b>•••• 7234</b>
        <span>
          {open ? "Demo • 0000 0000 0000 7234" : "Valid thru 09 / 30"}
        </span>
        <button type="button" aria-expanded={open} onClick={() => set(!open)}>
          {open ? "← Back" : "Details →"}
        </button>
      </article>
    </div>
  );
}
