"use client";
import { useState } from "react";
export default function CourseCard({
  label = "Frontend path",
}: { label?: string } = {}) {
  const [open, set] = useState(false);
  return (
    <div className="course-card-demo">
      <style>{`.course-card-demo{font:500 16px/1.5 system-ui; display:grid; place-items:center; min-height:180px; padding:20px; box-sizing:border-box; width:100%; isolation:isolate; border-radius:20px; position:relative}
.course-card-demo *{box-sizing:border-box}
.course-card-demo button,.course-card-demo input{font:inherit; color:inherit; min-width:0}
.course-card-demo button{cursor:pointer; background:none; border:none}
.course-card-demo{padding:6px}
.course-card-demo article{color:white; background:linear-gradient(110deg,#4d198e,#822bad); display:grid; gap:12px; width:100%; max-width:355px; padding:26px; border-radius:20px; box-shadow:0 12px 26px #0002}
.course-card-demo small{text-transform:uppercase; letter-spacing:2px}
.course-card-demo b{font-size:clamp(23px,5vw,32px)}
.course-card-demo button{justify-self:start; border-radius:22px; border:1px solid #fff9; padding:5px 16px; font-size:14px}
.course-card-demo button:hover{background:#ffffff33}
.course-card-demo article:before{content:''; height:5px; border-radius:12px; background:linear-gradient(90deg,#ffcd77 67%,#ffffff44 67%)}
@media(prefers-reduced-motion:reduce){.course-card-demo *,.course-card-demo *::before,.course-card-demo *::after,.course-card-demo{animation:none!important; transition:none!important}
}
`}</style>
      <article>
        <small>{label}</small>
        <b>CSS Grid</b>
        <span>{open ? "Next • Responsive columns" : "8 of 12 lessons"}</span>
        <button type="button" aria-expanded={open} onClick={() => set(!open)}>
          {open ? "← Back" : "Details →"}
        </button>
      </article>
    </div>
  );
}
