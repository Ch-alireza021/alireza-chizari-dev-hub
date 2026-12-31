"use client";
import { useState } from "react";
export default function ProgressBar({
  title = "Course progress",
}: { title?: string } = {}) {
  const [done, set] = useState(6);
  return (
    <div className="progress-bar-ui">
      <style>
        {`.progress-bar-ui {box-sizing:border-box; font:14px/1.5 system-ui; color:inherit; width:100%; max-width:430px; margin:auto}
 .progress-bar-ui :is(button,input,select,textarea){font:inherit; color:inherit; background:transparent; border:1px solid #948baa80; padding:8px 12px; border-radius:9px; min-width:0; box-sizing:border-box}
 .progress-bar-ui button{cursor:pointer}
 .progress-bar-ui .accent{background:#7139d9; color:white; border-color:transparent; font-weight:600}
 .progress-bar-ui progress{display:block; width:100%; margin:16px 0; accent-color:#8750ee}
.progress-bar-ui output{float:right}
`}
      </style>
      <strong>{title}</strong>
      <output>{done * 10}%</output>
      <progress aria-label={title} value={done} max={10} />
      <button onClick={() => set(done === 10 ? 0 : done + 1)}>
        {done === 10 ? "Start again" : "Complete lesson"}
      </button>
    </div>
  );
}
