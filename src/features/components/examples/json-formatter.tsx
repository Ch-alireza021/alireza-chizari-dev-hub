"use client";
import { useState } from "react";
export default function JsonFormatter({
  title = "JSON formatter",
}: { title?: string } = {}) {
  const [text, set] = useState('{"name":"React","version":19}');
  const [error, warn] = useState(false);
  return (
    <section className="json-formatter-ui">
      <style>
        {`.json-formatter-ui {box-sizing:border-box; font:14px/1.5 system-ui; color:inherit; width:100%; max-width:430px; margin:auto}
 .json-formatter-ui :is(button,input,select,textarea){font:inherit; color:inherit; background:transparent; border:1px solid #948baa80; padding:8px 12px; border-radius:9px; min-width:0; box-sizing:border-box}
 .json-formatter-ui button{cursor:pointer}
 .json-formatter-ui .accent{background:#7139d9; color:white; border-color:transparent; font-weight:600}
 .json-formatter-ui{display:grid; gap:14px; overflow-wrap:anywhere}
.json-formatter-ui strong{font-size:18px}
.json-formatter-ui header{display:flex; align-items:center; justify-content:space-between; gap:8px; flex-wrap:wrap}
.json-formatter-ui label{display:grid; gap:6px}
.json-formatter-ui input{accent-color:#9059ec}
.json-formatter-ui button[aria-pressed=true]{background:#7034c9; color:white}
.json-formatter-ui option{color:#222; background:white}
.json-formatter-ui button:disabled{opacity:.5}
.json-formatter-ui output{font-size:18px; font-weight:600}
`}
      </style>
      <strong>{title}</strong>
      <textarea
        rows={5}
        aria-label="JSON"
        value={text}
        onChange={(e) => {
          set(e.target.value);
          warn(false);
        }}
      />
      <button
        className="accent"
        onClick={() => {
          try {
            set(JSON.stringify(JSON.parse(text), null, 2));
          } catch {
            warn(true);
          }
        }}
      >
        Format
      </button>
      {error && <span role="alert">Invalid JSON</span>}
    </section>
  );
}
