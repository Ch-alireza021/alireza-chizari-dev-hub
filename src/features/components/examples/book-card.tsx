"use client";
import { useState } from "react";
export default function BookCard({
  label = "Reading list",
}: { label?: string } = {}) {
  const [open, set] = useState(false);
  return (
    <div className="book-card-demo">
      <style>{`.book-card-demo{font:500 16px/1.5 system-ui; display:grid; place-items:center; min-height:180px; padding:20px; box-sizing:border-box; width:100%; isolation:isolate; border-radius:20px; position:relative}
.book-card-demo *{box-sizing:border-box}
.book-card-demo button,.book-card-demo input{font:inherit; color:inherit; min-width:0}
.book-card-demo button{cursor:pointer; background:none; border:none}
.book-card-demo{padding:6px}
.book-card-demo article{color:white; background:linear-gradient(90deg,#49162c 7%,#94304e 7%); display:grid; gap:12px; width:100%; max-width:355px; padding:26px; border-radius:20px; box-shadow:0 12px 26px #0002}
.book-card-demo small{text-transform:uppercase; letter-spacing:2px}
.book-card-demo b{font-size:clamp(23px,5vw,32px)}
.book-card-demo button{justify-self:start; border-radius:22px; border:1px solid #fff9; padding:5px 16px; font-size:14px}
.book-card-demo button:hover{background:#ffffff33}
.book-card-demo article{padding-left:42px; font-family:Georgia,serif}
@media(prefers-reduced-motion:reduce){.book-card-demo *,.book-card-demo *::before,.book-card-demo *::after,.book-card-demo{animation:none!important; transition:none!important}
}
`}</style>
      <article>
        <small>{label}</small>
        <b>Open pages</b>
        <span>{open ? "176 pages remaining" : "Chapter 4 · Page 82"}</span>
        <button type="button" aria-expanded={open} onClick={() => set(!open)}>
          {open ? "← Back" : "Details →"}
        </button>
      </article>
    </div>
  );
}
