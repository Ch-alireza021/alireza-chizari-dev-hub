"use client";
import { useState } from "react";
export default function TimeInput({ label = "Time" }: { label?: string } = {}) {
  const [value, set] = useState("");
  return (
    <div className="time-input-demo">
      <style>{`.time-input-demo{font:500 16px/1.5 system-ui; display:grid; place-items:center; min-height:180px; padding:20px; box-sizing:border-box; width:100%; isolation:isolate; border-radius:20px; position:relative}
.time-input-demo *{box-sizing:border-box}
.time-input-demo button,.time-input-demo input{font:inherit; color:inherit; min-width:0}
.time-input-demo button{cursor:pointer; background:none; border:none}
.time-input-demo label{display:flex; align-items:center; width:100%; gap:12px; padding:14px 18px; border:1px solid #928ba580; border-radius:16px}
.time-input-demo input{flex:1; background:none; border:0; width:100%}
.time-input-demo input::placeholder{color:inherit; opacity:.72}
.time-input-demo b{font-size:20px}
.time-input-demo label{background:#142439; color:#67dcff; font:24px monospace; color-scheme:dark; max-width:245px}
@media(prefers-reduced-motion:reduce){.time-input-demo *,.time-input-demo *::before,.time-input-demo *::after,.time-input-demo{animation:none!important; transition:none!important}
}
`}</style>
      <label>
        <b aria-hidden="true">◷</b>
        <input
          type="time"
          aria-label={label}
          placeholder={label}
          value={value}
          onChange={(e) => set(e.target.value)}
        />
        {value && (
          <button type="button" aria-label="Clear" onClick={() => set("")}>
            ×
          </button>
        )}
      </label>
    </div>
  );
}
