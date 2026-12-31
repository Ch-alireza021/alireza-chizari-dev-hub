"use client";
import { useState } from "react";
export default function TemperatureTool({
  title = "Temperature",
}: { title?: string } = {}) {
  const [c, set] = useState(20);
  return (
    <section className="temperature-tool-ui">
      <style>{`.temperature-tool-ui {box-sizing:border-box;font:14px/1.5 system-ui;color:inherit;width:100%;max-width:430px;margin:auto} .temperature-tool-ui :is(button,input,select,textarea){font:inherit;color:inherit;background:transparent;border:1px solid #948baa80;padding:8px 12px;border-radius:9px;min-width:0;box-sizing:border-box} .temperature-tool-ui button{cursor:pointer} .temperature-tool-ui .accent{background:#7139d9;color:white;border-color:transparent;font-weight:600} .temperature-tool-ui{display:grid;gap:14px;overflow-wrap:anywhere}.temperature-tool-ui strong{font-size:18px}.temperature-tool-ui header{display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap}.temperature-tool-ui label{display:grid;gap:6px}.temperature-tool-ui input{accent-color:#9059ec}.temperature-tool-ui button[aria-pressed=true]{background:#7034c9;color:white}.temperature-tool-ui option{color:#222;background:white}.temperature-tool-ui button:disabled{opacity:.5}.temperature-tool-ui output{font-size:18px;font-weight:600}`}</style>
      <strong>{title}</strong>
      <label>
        {c} °C
        <input
          type="range"
          min={-60}
          max={100}
          value={c}
          onChange={(e) => set(+e.target.value)}
        />
      </label>
      <output>{(c * 1.8 + 32).toFixed(1)} °F</output>
      <output>{(c + 273.15).toFixed(2)} K</output>
    </section>
  );
}
