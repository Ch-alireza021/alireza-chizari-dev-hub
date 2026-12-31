"use client";
import { useState } from "react";
export default function PillSearch({
  label = "Find a city",
}: { label?: string } = {}) {
  const [value, set] = useState("");
  return (
    <div className="pill-search-demo">
      <style>{`.pill-search-demo{font:500 16px/1.5 system-ui; display:grid; place-items:center; min-height:180px; padding:20px; box-sizing:border-box; width:100%; isolation:isolate; border-radius:20px; position:relative}
.pill-search-demo *{box-sizing:border-box}
.pill-search-demo button,.pill-search-demo input{font:inherit; color:inherit; min-width:0}
.pill-search-demo button{cursor:pointer; background:none; border:none}
.pill-search-demo label{display:flex; align-items:center; width:100%; gap:12px; padding:14px 18px; border:1px solid #928ba580; border-radius:16px}
.pill-search-demo input{flex:1; background:none; border:0; width:100%}
.pill-search-demo input::placeholder{color:inherit; opacity:.72}
.pill-search-demo b{font-size:20px}
.pill-search-demo label{border-radius:60px; background:#fff; color:#2d2550; box-shadow:0 10px 24px #73639944}
@media(prefers-reduced-motion:reduce){.pill-search-demo *,.pill-search-demo *::before,.pill-search-demo *::after,.pill-search-demo{animation:none!important; transition:none!important}
}
`}</style>
      <label>
        <b aria-hidden="true">◎</b>
        <input
          type="search"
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
