"use client";
import { useState } from "react";
export default function UrlInput({
  label = "Website",
}: { label?: string } = {}) {
  const [value, set] = useState("");
  return (
    <div className="url-input-demo">
      <style>{`.url-input-demo{font:500 16px/1.5 system-ui; display:grid; place-items:center; min-height:180px; padding:20px; box-sizing:border-box; width:100%; isolation:isolate; border-radius:20px; position:relative}
.url-input-demo *{box-sizing:border-box}
.url-input-demo button,.url-input-demo input{font:inherit; color:inherit; min-width:0}
.url-input-demo button{cursor:pointer; background:none; border:none}
.url-input-demo label{display:flex; align-items:center; width:100%; gap:12px; padding:14px 18px; border:1px solid #928ba580; border-radius:16px}
.url-input-demo input{flex:1; background:none; border:0; width:100%}
.url-input-demo input::placeholder{color:inherit; opacity:.72}
.url-input-demo b{font-size:20px}
.url-input-demo label{background:#e8f4ff; color:#12366e}
.url-input-demo b{background:#2863cb; color:white; border-radius:8px; padding:4px 10px}
@media(prefers-reduced-motion:reduce){.url-input-demo *,.url-input-demo *::before,.url-input-demo *::after,.url-input-demo{animation:none!important; transition:none!important}
}
`}</style>
      <label>
        <b aria-hidden="true">↗</b>
        <input
          type="url"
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
