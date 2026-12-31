"use client";
import { useState } from "react";
export default function SwitchSetting({
  label = "Email notifications",
}: { label?: string } = {}) {
  const [on, set] = useState(true);
  return (
    <div className="switch-setting-ui">
      <style>
        {`.switch-setting-ui {box-sizing:border-box; font:14px/1.5 system-ui; color:inherit; width:100%; max-width:430px; margin:auto}
 .switch-setting-ui :is(button,input,select,textarea){font:inherit; color:inherit; background:transparent; border:1px solid #948baa80; padding:8px 12px; border-radius:9px; min-width:0; box-sizing:border-box}
 .switch-setting-ui button{cursor:pointer}
 .switch-setting-ui .accent{background:#7139d9; color:white; border-color:transparent; font-weight:600}
 .switch-setting-ui{display:flex; align-items:center; justify-content:space-between; gap:16px}
.switch-setting-ui button{padding:4px; width:50px; border-radius:24px; background:#888299}
.switch-setting-ui i{display:block; border-radius:50%; width:20px; height:20px; background:white}
.switch-setting-ui button[aria-checked=true]{background:#8548ec}
.switch-setting-ui button[aria-checked=true] i{margin-inline-start:auto}
`}
      </style>
      <strong>{label}</strong>
      <button
        type="button"
        role="switch"
        aria-label={label}
        aria-checked={on}
        onClick={() => set(!on)}
      >
        <i />
      </button>
    </div>
  );
}
