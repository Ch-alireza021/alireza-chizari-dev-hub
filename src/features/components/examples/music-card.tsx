"use client";
import { useState } from "react";
export default function MusicCard({
  label = "Playlist",
}: { label?: string } = {}) {
  const [open, set] = useState(false);
  return (
    <div className="music-card-demo">
      <style>{`.music-card-demo{font:500 16px/1.5 system-ui; display:grid; place-items:center; min-height:180px; padding:20px; box-sizing:border-box; width:100%; isolation:isolate; border-radius:20px; position:relative}
.music-card-demo *{box-sizing:border-box}
.music-card-demo button,.music-card-demo input{font:inherit; color:inherit; min-width:0}
.music-card-demo button{cursor:pointer; background:none; border:none}
.music-card-demo{padding:6px}
.music-card-demo article{color:white; background:repeating-radial-gradient(circle at 110% 0%,#282044 0 7px,#32265b 8px 11px); display:grid; gap:12px; width:100%; max-width:355px; padding:26px; border-radius:20px; box-shadow:0 12px 26px #0002}
.music-card-demo small{text-transform:uppercase; letter-spacing:2px}
.music-card-demo b{font-size:clamp(23px,5vw,32px)}
.music-card-demo button{justify-self:start; border-radius:22px; border:1px solid #fff9; padding:5px 16px; font-size:14px}
.music-card-demo button:hover{background:#ffffff33}
@media(prefers-reduced-motion:reduce){.music-card-demo *,.music-card-demo *::before,.music-card-demo *::after,.music-card-demo{animation:none!important; transition:none!important}
}
`}</style>
      <article>
        <small>{label}</small>
        <b>Quiet hours</b>
        <span>
          {open ? "Ambient · Piano · Electronic" : "12 tracks · 48 min"}
        </span>
        <button type="button" aria-expanded={open} onClick={() => set(!open)}>
          {open ? "← Back" : "Details →"}
        </button>
      </article>
    </div>
  );
}
