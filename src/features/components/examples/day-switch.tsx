"use client";
import { useState } from "react";
export default function DaySwitch({
  label = "Day mode",
}: { label?: string } = {}) {
  const [on, set] = useState(true);
  return (
    <div className="day-switch-demo">
      <style>{`.day-switch-demo{font:500 16px/1.5 system-ui; display:grid; place-items:center; min-height:180px; padding:20px; box-sizing:border-box; width:100%; isolation:isolate; border-radius:20px; position:relative}
.day-switch-demo *{box-sizing:border-box}
.day-switch-demo button,.day-switch-demo input{font:inherit; color:inherit; min-width:0}
.day-switch-demo button{cursor:pointer; background:none; border:none}
.day-switch-demo{align-content:center; gap:18px}
.day-switch-demo button{background:#242050; border-radius:60px; width:104px; padding:6px; transition:.35s}
.day-switch-demo i{display:grid; place-items:center; font-style:normal; color:#29243c; border-radius:50%; background:white; width:40px; height:40px; transition:margin .35s}
.day-switch-demo button[aria-checked=true]{background:#75caff}
.day-switch-demo button[aria-checked=true] i{margin-inline-start:calc(100% - 40px)}
.day-switch-demo i{color:#e39014; font-size:26px}
@media(prefers-reduced-motion:reduce){.day-switch-demo *,.day-switch-demo *::before,.day-switch-demo *::after,.day-switch-demo{animation:none!important; transition:none!important}
}
`}</style>
      <button
        type="button"
        role="switch"
        aria-label={label}
        aria-checked={on}
        onClick={() => set(!on)}
      >
        <i>{on ? "☀" : "☾"}</i>
      </button>
      <span>{label}</span>
    </div>
  );
}
