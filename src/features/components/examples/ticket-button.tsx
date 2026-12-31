"use client";
import { useState } from "react";
export default function TicketButton({
  label = "Reserve",
}: { label?: string } = {}) {
  const [on, set] = useState(false);
  return (
    <div className="ticket-button-demo">
      <style>{`.ticket-button-demo{font:500 16px/1.5 system-ui; display:grid; place-items:center; min-height:180px; padding:20px; box-sizing:border-box; width:100%; isolation:isolate; border-radius:20px; position:relative}
.ticket-button-demo *{box-sizing:border-box}
.ticket-button-demo button,.ticket-button-demo input{font:inherit; color:inherit; min-width:0}
.ticket-button-demo button{cursor:pointer; background:none; border:none}
.ticket-button-demo button{display:flex; align-items:center; gap:14px; padding:14px 30px; position:relative; font-size:18px; font-weight:bold; color:white; border-radius:14px; transition:.3s; background:#ffc458; color:#302108; border:2px dashed; border-radius:2px; transform:rotate(-4deg)}
.ticket-button-demo span{font-size:22px; transition:.3s}
.ticket-button-demo button[aria-pressed=true]{background:#12634e; color:white; animation:none}
.ticket-button-demo button:hover{transform:rotate(0)}
@media(prefers-reduced-motion:reduce){.ticket-button-demo *,.ticket-button-demo *::before,.ticket-button-demo *::after,.ticket-button-demo{animation:none!important; transition:none!important}
}
`}</style>
      <button type="button" aria-pressed={on} onClick={() => set(!on)}>
        <span>{on ? "✓" : "✂"}</span>
        {label}
      </button>
    </div>
  );
}
