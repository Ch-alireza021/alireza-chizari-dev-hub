"use client";
import { useState } from "react";
export default function ExpandSearch({
  label = "Search",
}: { label?: string } = {}) {
  const [value, set] = useState("");
  return (
    <div className="expand-search-demo">
      <style>{`.expand-search-demo{font:500 16px/1.5 system-ui; display:grid; place-items:center; min-height:180px; padding:20px; box-sizing:border-box; width:100%; isolation:isolate; border-radius:20px; position:relative}
.expand-search-demo *{box-sizing:border-box}
.expand-search-demo button,.expand-search-demo input{font:inherit; color:inherit; min-width:0}
.expand-search-demo button{cursor:pointer; background:none; border:none}
.expand-search-demo label{display:flex; align-items:center; width:100%; gap:12px; padding:14px 18px; border:1px solid #928ba580; border-radius:16px}
.expand-search-demo input{flex:1; background:none; border:0; width:100%}
.expand-search-demo input::placeholder{color:inherit; opacity:.72}
.expand-search-demo b{font-size:20px}
.expand-search-demo label{width:128px; border-radius:40px; transition:width .4s; background:#612bb6; color:white}
.expand-search-demo label:is(:hover,:focus-within){width:100%}
@media(prefers-reduced-motion:reduce){.expand-search-demo *,.expand-search-demo *::before,.expand-search-demo *::after,.expand-search-demo{animation:none!important; transition:none!important}
}
`}</style>
      <label>
        <b aria-hidden="true">⌕</b>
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
