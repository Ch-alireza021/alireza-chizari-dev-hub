"use client";
import { useState } from "react";
export default function MembershipCard({
  label = "Members club",
}: { label?: string } = {}) {
  const [open, set] = useState(false);
  return (
    <div className="membership-card-demo">
      <style>{`.membership-card-demo{font:500 16px/1.5 system-ui; display:grid; place-items:center; min-height:180px; padding:20px; box-sizing:border-box; width:100%; isolation:isolate; border-radius:20px; position:relative}
.membership-card-demo *{box-sizing:border-box}
.membership-card-demo button,.membership-card-demo input{font:inherit; color:inherit; min-width:0}
.membership-card-demo button{cursor:pointer; background:none; border:none}
.membership-card-demo{padding:6px}
.membership-card-demo article{color:white; background:linear-gradient(120deg,#271a10,#82521b,#453218); display:grid; gap:12px; width:100%; max-width:355px; padding:26px; border-radius:20px; box-shadow:0 12px 26px #0002}
.membership-card-demo small{text-transform:uppercase; letter-spacing:2px}
.membership-card-demo b{font-size:clamp(23px,5vw,32px)}
.membership-card-demo button{justify-self:start; border-radius:22px; border:1px solid #fff9; padding:5px 16px; font-size:14px}
.membership-card-demo button:hover{background:#ffffff33}
.membership-card-demo article{outline:1px solid #ffdc80; outline-offset:-9px}
@media(prefers-reduced-motion:reduce){.membership-card-demo *,.membership-card-demo *::before,.membership-card-demo *::after,.membership-card-demo{animation:none!important; transition:none!important}
}
`}</style>
      <article>
        <small>{label}</small>
        <b>Gold</b>
        <span>{open ? "1,250 reward points" : "Member since 2024"}</span>
        <button type="button" aria-expanded={open} onClick={() => set(!open)}>
          {open ? "← Back" : "Details →"}
        </button>
      </article>
    </div>
  );
}
