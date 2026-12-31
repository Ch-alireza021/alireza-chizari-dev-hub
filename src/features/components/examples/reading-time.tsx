"use client";
import { useState } from "react";
export default function ReadingTime({
  title = "Reading time",
}: { title?: string } = {}) {
  const [text, set] = useState("Paste your article here");
  const [speed, change] = useState(200);
  return (
    <section className="reading-time-ui">
      <style>{`.reading-time-ui {box-sizing:border-box;font:14px/1.5 system-ui;color:inherit;width:100%;max-width:430px;margin:auto} .reading-time-ui :is(button,input,select,textarea){font:inherit;color:inherit;background:transparent;border:1px solid #948baa80;padding:8px 12px;border-radius:9px;min-width:0;box-sizing:border-box} .reading-time-ui button{cursor:pointer} .reading-time-ui .accent{background:#7139d9;color:white;border-color:transparent;font-weight:600} .reading-time-ui{display:grid;gap:14px;overflow-wrap:anywhere}.reading-time-ui strong{font-size:18px}.reading-time-ui header{display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap}.reading-time-ui label{display:grid;gap:6px}.reading-time-ui input{accent-color:#9059ec}.reading-time-ui button[aria-pressed=true]{background:#7034c9;color:white}.reading-time-ui option{color:#222;background:white}.reading-time-ui button:disabled{opacity:.5}.reading-time-ui output{font-size:18px;font-weight:600}`}</style>
      <strong>{title}</strong>
      <textarea
        aria-label="Article"
        rows={4}
        value={text}
        onChange={(e) => set(e.target.value)}
      />
      <label>
        {speed} words per minute
        <input
          type="range"
          min={100}
          max={450}
          value={speed}
          onChange={(e) => change(+e.target.value)}
        />
      </label>
      <output>
        {text.trim() ? Math.ceil(text.trim().split(/\s+/).length / speed) : 0}{" "}
        min
      </output>
    </section>
  );
}
