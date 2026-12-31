"use client";
import { useState } from "react";
export default function Rating({
  title = "Rate your experience",
}: { title?: string } = {}) {
  const [score, set] = useState(4);
  return (
    <div className="rating-ui">
      <style>
        {`.rating-ui {box-sizing:border-box; font:14px/1.5 system-ui; color:inherit; width:100%; max-width:430px; margin:auto}
 .rating-ui :is(button,input,select,textarea){font:inherit; color:inherit; background:transparent; border:1px solid #948baa80; padding:8px 12px; border-radius:9px; min-width:0; box-sizing:border-box}
 .rating-ui button{cursor:pointer}
 .rating-ui .accent{background:#7139d9; color:white; border-color:transparent; font-weight:600}
 .rating-ui{text-align:center}
.rating-ui button{border:0; font-size:30px; padding:6px}
`}
      </style>
      <strong>{title}</strong>
      <div>
        {[1, 2, 3, 4, 5].map((i) => (
          <button
            type="button"
            key={i}
            aria-label={i + " stars"}
            aria-pressed={score === i}
            onClick={() => set(i)}
            style={{ color: i <= score ? "#efa521" : "#888299" }}
          >
            ★
          </button>
        ))}
      </div>
      <output>{score} / 5</output>
    </div>
  );
}
