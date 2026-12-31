"use client";
import { useState } from "react";
export default function PhoneInput({
  label = "Phone number",
}: { label?: string } = {}) {
  const [value, set] = useState("");
  return (
    <div className="phone-input-demo">
      <style>{`.phone-input-demo{font:500 16px/1.5 system-ui; display:grid; place-items:center; min-height:180px; padding:20px; box-sizing:border-box; width:100%; isolation:isolate; border-radius:20px; position:relative}
.phone-input-demo *{box-sizing:border-box}
.phone-input-demo button,.phone-input-demo input{font:inherit; color:inherit; min-width:0}
.phone-input-demo button{cursor:pointer; background:none; border:none}
.phone-input-demo label{display:flex; align-items:center; width:100%; gap:12px; padding:14px 18px; border:1px solid #928ba580; border-radius:16px}
.phone-input-demo input{flex:1; background:none; border:0; width:100%}
.phone-input-demo input::placeholder{color:inherit; opacity:.72}
.phone-input-demo b{font-size:20px}
.phone-input-demo label{border-radius:30px 6px 30px 6px; border:2px solid #28b4af}
.phone-input-demo b{color:#28b4af; font-size:24px}
@media(prefers-reduced-motion:reduce){.phone-input-demo *,.phone-input-demo *::before,.phone-input-demo *::after,.phone-input-demo{animation:none!important; transition:none!important}
}
`}</style>
      <label>
        <b aria-hidden="true">☎</b>
        <input
          type="tel"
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
