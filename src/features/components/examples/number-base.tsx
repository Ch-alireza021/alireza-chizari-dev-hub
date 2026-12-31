"use client";
import { useState } from "react";
export default function NumberBase({
  title = "Number base",
}: { title?: string } = {}) {
  const [n, set] = useState(255);
  return (
    <section className="number-base-ui">
      <style>{`.number-base-ui {box-sizing:border-box;font:14px/1.5 system-ui;color:inherit;width:100%;max-width:430px;margin:auto} .number-base-ui :is(button,input,select,textarea){font:inherit;color:inherit;background:transparent;border:1px solid #948baa80;padding:8px 12px;border-radius:9px;min-width:0;box-sizing:border-box} .number-base-ui button{cursor:pointer} .number-base-ui .accent{background:#7139d9;color:white;border-color:transparent;font-weight:600} .number-base-ui{display:grid;gap:14px;overflow-wrap:anywhere}.number-base-ui strong{font-size:18px}.number-base-ui header{display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap}.number-base-ui label{display:grid;gap:6px}.number-base-ui input{accent-color:#9059ec}.number-base-ui button[aria-pressed=true]{background:#7034c9;color:white}.number-base-ui option{color:#222;background:white}.number-base-ui button:disabled{opacity:.5}.number-base-ui output{font-size:18px;font-weight:600}`}</style>
      <strong>{title}</strong>
      <label>
        Decimal
        <input
          type="number"
          value={n}
          onChange={(e) => set(Math.trunc(+e.target.value))}
        />
      </label>
      <code>Binary · {n.toString(2)}</code>
      <code>Hex · {n.toString(16).toUpperCase()}</code>
      <code>Octal · {n.toString(8)}</code>
    </section>
  );
}
