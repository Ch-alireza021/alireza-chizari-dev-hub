"use client";
import { useState } from "react";
export default function BrutalInput({
  label = "Username",
}: { label?: string } = {}) {
  const [value, set] = useState("");
  return (
    <div className="brutal-input-demo">
      <style>{`.brutal-input-demo{font:500 16px/1.5 system-ui; display:grid; place-items:center; min-height:180px; padding:20px; box-sizing:border-box; width:100%; isolation:isolate; border-radius:20px; position:relative}
.brutal-input-demo *{box-sizing:border-box}
.brutal-input-demo button,.brutal-input-demo input{font:inherit; color:inherit; min-width:0}
.brutal-input-demo button{cursor:pointer; background:none; border:none}
.brutal-input-demo label{display:flex; align-items:center; width:100%; gap:12px; padding:14px 18px; border:1px solid #928ba580; border-radius:16px}
.brutal-input-demo input{flex:1; background:none; border:0; width:100%}
.brutal-input-demo input::placeholder{color:inherit; opacity:.72}
.brutal-input-demo b{font-size:20px}
.brutal-input-demo label{background:#fcda4a; border:3px solid black; color:black; border-radius:3px; box-shadow:6px 6px black}
.brutal-input-demo label:focus-within{transform:translate(4px,4px); box-shadow:2px 2px black}
@media(prefers-reduced-motion:reduce){.brutal-input-demo *,.brutal-input-demo *::before,.brutal-input-demo *::after,.brutal-input-demo{animation:none!important; transition:none!important}
}
`}</style>
      <label>
        <b aria-hidden="true">✦</b>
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
