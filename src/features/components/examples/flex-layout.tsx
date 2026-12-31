"use client";
import { useState } from "react";
export default function FlexLayout({
  title = "Flexbox",
}: { title?: string } = {}) {
  const [align, set] = useState("space-between");
  return (
    <section className="flex-layout-ui">
      <style>{`.flex-layout-ui {box-sizing:border-box;font:14px/1.5 system-ui;color:inherit;width:100%;max-width:430px;margin:auto} .flex-layout-ui :is(button,input,select,textarea){font:inherit;color:inherit;background:transparent;border:1px solid #948baa80;padding:8px 12px;border-radius:9px;min-width:0;box-sizing:border-box} .flex-layout-ui button{cursor:pointer} .flex-layout-ui .accent{background:#7139d9;color:white;border-color:transparent;font-weight:600} .flex-layout-ui{display:grid;gap:14px;overflow-wrap:anywhere}.flex-layout-ui strong{font-size:18px}.flex-layout-ui header{display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap}.flex-layout-ui label{display:grid;gap:6px}.flex-layout-ui input{accent-color:#9059ec}.flex-layout-ui button[aria-pressed=true]{background:#7034c9;color:white}.flex-layout-ui option{color:#222;background:white}.flex-layout-ui button:disabled{opacity:.5}.flex-layout-ui output{font-size:18px;font-weight:600}.flex-layout-ui b{background:#7139d9;color:white;padding:18px;border-radius:12px}`}</style>
      <strong>{title}</strong>
      <header style={{ justifyContent: align }}>
        {[1, 2, 3].map((n) => (
          <b key={n}>{n}</b>
        ))}
      </header>
      <select
        aria-label="Justify content"
        value={align}
        onChange={(e) => set(e.target.value)}
      >
        {[
          "center",
          "space-between",
          "space-around",
          "flex-end",
          "flex-start",
        ].map((a) => (
          <option key={a}>{a}</option>
        ))}
      </select>
      <code>justify-content: {align}</code>
    </section>
  );
}
