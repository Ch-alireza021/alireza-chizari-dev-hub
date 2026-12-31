"use client";
import { useState } from "react";
export default function CurrencyInput({
  label = "Amount",
}: { label?: string } = {}) {
  const [value, set] = useState("");
  return (
    <div className="currency-input-demo">
      <style>{`.currency-input-demo{font:500 16px/1.5 system-ui; display:grid; place-items:center; min-height:180px; padding:20px; box-sizing:border-box; width:100%; isolation:isolate; border-radius:20px; position:relative}
.currency-input-demo *{box-sizing:border-box}
.currency-input-demo button,.currency-input-demo input{font:inherit; color:inherit; min-width:0}
.currency-input-demo button{cursor:pointer; background:none; border:none}
.currency-input-demo label{display:flex; align-items:center; width:100%; gap:12px; padding:14px 18px; border:1px solid #928ba580; border-radius:16px}
.currency-input-demo input{flex:1; background:none; border:0; width:100%}
.currency-input-demo input::placeholder{color:inherit; opacity:.72}
.currency-input-demo b{font-size:20px}
.currency-input-demo label{padding:0 14px 0 0; overflow:hidden}
.currency-input-demo b{background:#146854; color:white; padding:16px 24px}
.currency-input-demo input{text-align:right; font-size:22px}
@media(prefers-reduced-motion:reduce){.currency-input-demo *,.currency-input-demo *::before,.currency-input-demo *::after,.currency-input-demo{animation:none!important; transition:none!important}
}
`}</style>
      <label>
        <b aria-hidden="true">$</b>
        <input
          type="number"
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
