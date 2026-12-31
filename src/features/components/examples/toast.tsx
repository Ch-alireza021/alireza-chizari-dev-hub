"use client";
import { useState } from "react";
export default function Toast({
  message = "Changes saved",
}: { message?: string } = {}) {
  const [visible, set] = useState(true);
  return (
    <div className="toast-ui">
      <style>
        {`.toast-ui {box-sizing:border-box; font:14px/1.5 system-ui; color:inherit; width:100%; max-width:430px; margin:auto}
 .toast-ui :is(button,input,select,textarea){font:inherit; color:inherit; background:transparent; border:1px solid #948baa80; padding:8px 12px; border-radius:9px; min-width:0; box-sizing:border-box}
 .toast-ui button{cursor:pointer}
 .toast-ui .accent{background:#7139d9; color:white; border-color:transparent; font-weight:600}
 .toast-ui{text-align:center}
.toast-ui span{display:flex; align-items:center; text-align:left; justify-content:space-between; margin-top:16px; padding:8px 14px; background:#d2f9e9; color:#184f42; border-radius:12px}
.toast-ui span button{border:0; font-size:18px}
`}
      </style>
      <button onClick={() => set(true)}>Show notification</button>
      <div role="status">
        {visible && (
          <span>
            ✓ {message}
            <button aria-label="Dismiss" onClick={() => set(false)}>
              ×
            </button>
          </span>
        )}
      </div>
    </div>
  );
}
