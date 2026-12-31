"use client";
import { useState } from "react";
export default function EventTicket({
  label = "Creative festival",
}: { label?: string } = {}) {
  const [open, set] = useState(false);
  return (
    <div className="event-ticket-demo">
      <style>{`.event-ticket-demo{font:500 16px/1.5 system-ui; display:grid; place-items:center; min-height:180px; padding:20px; box-sizing:border-box; width:100%; isolation:isolate; border-radius:20px; position:relative}
.event-ticket-demo *{box-sizing:border-box}
.event-ticket-demo button,.event-ticket-demo input{font:inherit; color:inherit; min-width:0}
.event-ticket-demo button{cursor:pointer; background:none; border:none}
.event-ticket-demo{padding:6px}
.event-ticket-demo article{color:white; background:linear-gradient(135deg,#a63224,#c7512c); display:grid; gap:12px; width:100%; max-width:355px; padding:26px; border-radius:20px; box-shadow:0 12px 26px #0002}
.event-ticket-demo small{text-transform:uppercase; letter-spacing:2px}
.event-ticket-demo b{font-size:clamp(23px,5vw,32px)}
.event-ticket-demo button{justify-self:start; border-radius:22px; border:1px solid #fff9; padding:5px 16px; font-size:14px}
.event-ticket-demo button:hover{background:#ffffff33}
.event-ticket-demo article{border-bottom:7px dashed #ffcc79}
@media(prefers-reduced-motion:reduce){.event-ticket-demo *,.event-ticket-demo *::before,.event-ticket-demo *::after,.event-ticket-demo{animation:none!important; transition:none!important}
}
`}</style>
      <article>
        <small>{label}</small>
        <b>Studio 08</b>
        <span>{open ? "Ticket ID • 8XZ2" : "Friday · 19:30"}</span>
        <button type="button" aria-expanded={open} onClick={() => set(!open)}>
          {open ? "← Back" : "Details →"}
        </button>
      </article>
    </div>
  );
}
