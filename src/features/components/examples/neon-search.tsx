"use client";
import { useState } from "react";
export default function NeonSearch({
  label = "Search components",
}: { label?: string } = {}) {
  const [value, set] = useState("");
  return (
    <div className="neon-search-demo">
      <style>{`.neon-search-demo{font:500 16px/1.5 system-ui; display:grid; place-items:center; min-height:180px; padding:20px; box-sizing:border-box; width:100%; isolation:isolate; border-radius:20px; position:relative}
.neon-search-demo *{box-sizing:border-box}
.neon-search-demo button,.neon-search-demo input{font:inherit; color:inherit; min-width:0}
.neon-search-demo button{cursor:pointer; background:none; border:none}
.neon-search-demo label{display:flex; align-items:center; width:100%; gap:12px; padding:14px 18px; border:1px solid #928ba580; border-radius:16px}
.neon-search-demo input{flex:1; background:none; border:0; width:100%}
.neon-search-demo input::placeholder{color:inherit; opacity:.72}
.neon-search-demo b{font-size:20px}
.neon-search-demo{background:linear-gradient(#25253766 1px,transparent 1px),linear-gradient(90deg,#25253766 1px,transparent 1px),#090914; background-size:22px 22px; color:white}
.neon-search-demo label{background:linear-gradient(#100f1c,#100f1c) padding-box,linear-gradient(120deg,#7ccfff,#5440ad,#282335,#ff68c7) border-box; border:2px solid transparent; box-shadow:-7px 0 24px #5559ee66,7px 0 26px #fb4cce55}
.neon-search-demo label:focus-within{box-shadow:0 0 32px #985aff}
@media(prefers-reduced-motion:reduce){.neon-search-demo *,.neon-search-demo *::before,.neon-search-demo *::after,.neon-search-demo{animation:none!important; transition:none!important}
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
