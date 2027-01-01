"use client";
import { useState } from "react";
export default function LikeButton({
  label = "Like",
}: { label?: string } = {}) {
  const [on, set] = useState(false);
  return (
    <div className="like-button-demo">
      <style>{`.like-button-demo{font:500 16px/1.5 system-ui; display:grid; place-items:center; min-height:180px; padding:20px; box-sizing:border-box; width:100%; isolation:isolate; border-radius:20px; position:relative}
.like-button-demo *{box-sizing:border-box}
.like-button-demo button,.like-button-demo input{font:inherit; color:inherit; min-width:0}
.like-button-demo button{cursor:pointer; background:none; border:none}
.like-button-demo button{width:160px;height:145px;position:relative;display:grid;place-items:center;filter:drop-shadow(0 10px 8px #ea238d55);transition:.25s}
.like-button-demo button:hover{transform:translateY(-5px)}
.like-button-demo button[aria-pressed=true]{transform:scale(1.1)}
.like-button-demo span{position:absolute;background:linear-gradient(145deg,#ffa1dc,#ff219a 70%);width:100%;height:100%;clip-path:path("M80 137L16 78C-27 34 31 -21 71 15L80 24L89 15C129 -21 187 34 144 78Z")}
.like-button-demo span:first-child{top:12px;background:linear-gradient(100deg,#ff92d2,#cf0877,#ff78be)}
.like-button-demo span:nth-child(2){box-shadow:inset 0 24px 24px #ffffff44}
.like-button-demo svg{position:relative;top:-10px;color:white}
@media(prefers-reduced-motion:reduce){.like-button-demo *,.like-button-demo *::before,.like-button-demo *::after,.like-button-demo{animation:none!important; transition:none!important}
}
`}</style>
      <button
        type="button"
        aria-label={label}
        aria-pressed={on}
        onClick={() => set(!on)}
      >
        <span />
        <span />
        <svg
          width="54"
          height="54"
          viewBox="0 0 24 24"
          fill={on ? "currentColor" : "none"}
          stroke="currentColor"
          strokeWidth="2.5"
        >
          <path d="M12 21 3 12C-2 6 6 -1 12 6C18 -1 26 6 21 12Z" />
        </svg>
      </button>
    </div>
  );
}
