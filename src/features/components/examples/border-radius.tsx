"use client";
import { useState } from "react";
export default function BorderRadius({
  title = "Border radius",
}: { title?: string } = {}) {
  const [n, set] = useState(28);
  return (
    <section className="border-radius-ui">
      <style>{`.border-radius-ui {box-sizing:border-box;font:14px/1.5 system-ui;color:inherit;width:100%;max-width:430px;margin:auto} .border-radius-ui :is(button,input,select,textarea){font:inherit;color:inherit;background:transparent;border:1px solid #948baa80;padding:8px 12px;border-radius:9px;min-width:0;box-sizing:border-box} .border-radius-ui button{cursor:pointer} .border-radius-ui .accent{background:#7139d9;color:white;border-color:transparent;font-weight:600} .border-radius-ui{display:grid;gap:14px;overflow-wrap:anywhere}.border-radius-ui strong{font-size:18px}.border-radius-ui header{display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap}.border-radius-ui label{display:grid;gap:6px}.border-radius-ui input{accent-color:#9059ec}.border-radius-ui button[aria-pressed=true]{background:#7034c9;color:white}.border-radius-ui option{color:#222;background:white}.border-radius-ui button:disabled{opacity:.5}.border-radius-ui output{font-size:18px;font-weight:600}`}</style>
      <strong>{title}</strong>
      <div
        style={{
          borderRadius: n,
          background: "linear-gradient(45deg,#126dd6,#d563ed)",
          height: 130,
        }}
      />
      <input
        type="range"
        aria-label="Radius"
        max={80}
        value={n}
        onChange={(e) => set(+e.target.value)}
      />
      <code>border-radius: {n}px</code>
    </section>
  );
}
