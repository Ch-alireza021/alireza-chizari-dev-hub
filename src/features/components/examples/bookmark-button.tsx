"use client";
import { useState } from "react";
export default function BookmarkButton({
  label = "Bookmark",
}: { label?: string } = {}) {
  const [on, set] = useState(false);
  return (
    <div className="bookmark-button-demo">
      <style>{`.bookmark-button-demo{font:500 16px/1.5 system-ui; display:grid; place-items:center; min-height:180px; padding:20px; box-sizing:border-box; width:100%; isolation:isolate; border-radius:20px; position:relative}
.bookmark-button-demo *{box-sizing:border-box}
.bookmark-button-demo button,.bookmark-button-demo input{font:inherit; color:inherit; min-width:0}
.bookmark-button-demo button{cursor:pointer; background:none; border:none}
.bookmark-button-demo button{display:flex; align-items:center; gap:14px; padding:14px 30px; position:relative; font-size:18px; font-weight:bold; color:white; border-radius:14px; transition:.3s; background:#201c37; box-shadow:inset 0 0 0 1px #ae95ed}
.bookmark-button-demo span{font-size:22px; transition:.3s}
.bookmark-button-demo button[aria-pressed=true]{background:#12634e; color:white; animation:none}
.bookmark-button-demo span{color:#e1b5ff}
.bookmark-button-demo button:hover span{transform:translateY(-5px)}
@media(prefers-reduced-motion:reduce){.bookmark-button-demo *,.bookmark-button-demo *::before,.bookmark-button-demo *::after,.bookmark-button-demo{animation:none!important; transition:none!important}
}
`}</style>
      <button type="button" aria-pressed={on} onClick={() => set(!on)}>
        <span>{on ? "✓" : "◆"}</span>
        {label}
      </button>
    </div>
  );
}
