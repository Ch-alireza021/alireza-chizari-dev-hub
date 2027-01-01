"use client";
import { useState } from "react";
export default function GlassEmail({
  label = "your@email.com",
}: { label?: string } = {}) {
  const [value, set] = useState("");
  return (
    <div className="glass-email-demo">
      <style>{`.glass-email-demo{font:500 16px/1.5 system-ui; display:grid; place-items:center; min-height:180px; padding:20px; box-sizing:border-box; width:100%; isolation:isolate; border-radius:20px; position:relative}
.glass-email-demo *{box-sizing:border-box}
.glass-email-demo button,.glass-email-demo input{font:inherit; color:inherit; min-width:0}
.glass-email-demo button{cursor:pointer; background:none; border:none}
.glass-email-demo label{display:flex; align-items:center; width:100%; gap:12px; padding:14px 18px; border:1px solid #928ba580; border-radius:16px}
.glass-email-demo input{flex:1; background:none; border:0; width:100%}
.glass-email-demo input::placeholder{color:inherit; opacity:.72}
.glass-email-demo b{font-size:20px}
.glass-email-demo{background:linear-gradient(135deg,#405bbd,#bf50a1); color:white}
.glass-email-demo label{background:#ffffff20; border-color:#fff8; box-shadow:0 16px 30px #34044555}
@media(prefers-reduced-motion:reduce){.glass-email-demo *,.glass-email-demo *::before,.glass-email-demo *::after,.glass-email-demo{animation:none!important; transition:none!important}
}
`}</style>
      <label>
        <b aria-hidden="true">✉</b>
        <input
          type="email"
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
