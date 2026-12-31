"use client";
import { useState } from "react";
export default function WordCount({
  title = "Text statistics",
}: { title?: string } = {}) {
  const [s, set] = useState("Write a short paragraph.");
  return (
    <section className="word-count-ui">
      <style>{`.word-count-ui {box-sizing:border-box;font:14px/1.5 system-ui;color:inherit;width:100%;max-width:430px;margin:auto} .word-count-ui :is(button,input,select,textarea){font:inherit;color:inherit;background:transparent;border:1px solid #948baa80;padding:8px 12px;border-radius:9px;min-width:0;box-sizing:border-box} .word-count-ui button{cursor:pointer} .word-count-ui .accent{background:#7139d9;color:white;border-color:transparent;font-weight:600} .word-count-ui{display:grid;gap:14px;overflow-wrap:anywhere}.word-count-ui strong{font-size:18px}.word-count-ui header{display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap}.word-count-ui label{display:grid;gap:6px}.word-count-ui input{accent-color:#9059ec}.word-count-ui button[aria-pressed=true]{background:#7034c9;color:white}.word-count-ui option{color:#222;background:white}.word-count-ui button:disabled{opacity:.5}.word-count-ui output{font-size:18px;font-weight:600}`}</style>
      <strong>{title}</strong>
      <textarea
        rows={4}
        value={s}
        onChange={(e) => set(e.target.value)}
        aria-label="Text"
      />
      <header>
        <output>{s.trim() ? s.trim().split(/\s+/).length : 0} words</output>
        <output>{Array.from(s).length} characters</output>
      </header>
    </section>
  );
}
