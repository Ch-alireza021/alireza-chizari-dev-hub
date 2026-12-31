"use client";
import { useState } from "react";
export default function LineInput({
  label = "Full name",
}: { label?: string } = {}) {
  const [value, set] = useState("");
  return (
    <div className="line-input-demo">
      <style>{`.line-input-demo{font:500 16px/1.5 system-ui; display:grid; place-items:center; min-height:180px; padding:20px; box-sizing:border-box; width:100%; isolation:isolate; border-radius:20px; position:relative}
.line-input-demo *{box-sizing:border-box}
.line-input-demo button,.line-input-demo input{font:inherit; color:inherit; min-width:0}
.line-input-demo button{cursor:pointer; background:none; border:none}
.line-input-demo label{display:flex; align-items:center; width:100%; gap:12px; padding:14px 18px; border:1px solid #928ba580; border-radius:16px}
.line-input-demo input{flex:1; background:none; border:0; width:100%}
.line-input-demo input::placeholder{color:inherit; opacity:.72}
.line-input-demo b{font-size:20px}
.line-input-demo label{border:none; border-bottom:2px solid #9966ed; border-radius:0; background:linear-gradient(#9666ee22,#9666ee22) left bottom/0 100% no-repeat; transition:.35s}
.line-input-demo label:focus-within{background-size:100% 100%}
@media(prefers-reduced-motion:reduce){.line-input-demo *,.line-input-demo *::before,.line-input-demo *::after,.line-input-demo{animation:none!important; transition:none!important}
}
`}</style>
      <label>
        <b aria-hidden="true">✎</b>
        <input
          type="text"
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
