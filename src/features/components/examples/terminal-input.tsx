"use client";
import { useState } from "react";
export default function TerminalInput({
  label = "Enter command",
}: { label?: string } = {}) {
  const [value, set] = useState("");
  return (
    <div className="terminal-input-demo">
      <style>{`.terminal-input-demo{font:500 16px/1.5 system-ui; display:grid; place-items:center; min-height:180px; padding:20px; box-sizing:border-box; width:100%; isolation:isolate; border-radius:20px; position:relative}
.terminal-input-demo *{box-sizing:border-box}
.terminal-input-demo button,.terminal-input-demo input{font:inherit; color:inherit; min-width:0}
.terminal-input-demo button{cursor:pointer; background:none; border:none}
.terminal-input-demo label{display:flex; align-items:center; width:100%; gap:12px; padding:14px 18px; border:1px solid #928ba580; border-radius:16px}
.terminal-input-demo input{flex:1; background:none; border:0; width:100%}
.terminal-input-demo input::placeholder{color:inherit; opacity:.72}
.terminal-input-demo b{font-size:20px}
.terminal-input-demo{background:#081711; color:#70ffc2; font-family:monospace}
.terminal-input-demo label{border-radius:0; border:1px dashed; border-width:0 0 1px}
@media(prefers-reduced-motion:reduce){.terminal-input-demo *,.terminal-input-demo *::before,.terminal-input-demo *::after,.terminal-input-demo{animation:none!important; transition:none!important}
}
`}</style>
      <label>
        <b aria-hidden="true">&gt;_</b>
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
