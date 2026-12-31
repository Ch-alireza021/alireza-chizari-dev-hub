"use client";
import { useState } from "react";
export default function DateInput({ label = "Date" }: { label?: string } = {}) {
  const [value, set] = useState("");
  return (
    <div className="date-input-demo">
      <style>{`.date-input-demo{font:500 16px/1.5 system-ui; display:grid; place-items:center; min-height:180px; padding:20px; box-sizing:border-box; width:100%; isolation:isolate; border-radius:20px; position:relative}
.date-input-demo *{box-sizing:border-box}
.date-input-demo button,.date-input-demo input{font:inherit; color:inherit; min-width:0}
.date-input-demo button{cursor:pointer; background:none; border:none}
.date-input-demo label{display:flex; align-items:center; width:100%; gap:12px; padding:14px 18px; border:1px solid #928ba580; border-radius:16px}
.date-input-demo input{flex:1; background:none; border:0; width:100%}
.date-input-demo input::placeholder{color:inherit; opacity:.72}
.date-input-demo b{font-size:20px}
.date-input-demo label{background:#fff0df; color:#562f23; color-scheme:light}
.date-input-demo b{color:#993022; border-right:2px solid; padding-right:14px}
@media(prefers-reduced-motion:reduce){.date-input-demo *,.date-input-demo *::before,.date-input-demo *::after,.date-input-demo{animation:none!important; transition:none!important}
}
`}</style>
      <label>
        <b aria-hidden="true">Day</b>
        <input
          type="date"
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
