"use client";
import { useState, useEffect } from "react";
export default function Stopwatch({
  title = "Stopwatch",
}: { title?: string } = {}) {
  const [start, set] = useState(0);
  const [elapsed, save] = useState(0);
  const [now, tick] = useState(0);
  useEffect(() => {
    if (start) {
      const timer = setInterval(() => tick(performance.now()), 50);
      return () => clearInterval(timer);
    }
  }, [start]);
  return (
    <section className="stopwatch-ui">
      <style>{`.stopwatch-ui {box-sizing:border-box;font:14px/1.5 system-ui;color:inherit;width:100%;max-width:430px;margin:auto} .stopwatch-ui :is(button,input,select,textarea){font:inherit;color:inherit;background:transparent;border:1px solid #948baa80;padding:8px 12px;border-radius:9px;min-width:0;box-sizing:border-box} .stopwatch-ui button{cursor:pointer} .stopwatch-ui .accent{background:#7139d9;color:white;border-color:transparent;font-weight:600} .stopwatch-ui{display:grid;gap:14px;overflow-wrap:anywhere}.stopwatch-ui strong{font-size:18px}.stopwatch-ui header{display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap}.stopwatch-ui label{display:grid;gap:6px}.stopwatch-ui input{accent-color:#9059ec}.stopwatch-ui button[aria-pressed=true]{background:#7034c9;color:white}.stopwatch-ui option{color:#222;background:white}.stopwatch-ui button:disabled{opacity:.5}.stopwatch-ui output{font-size:18px;font-weight:600}.stopwatch-ui output{font:40px monospace}`}</style>
      <strong>{title}</strong>
      <output>
        {((elapsed + (start ? now - start : 0)) / 1000).toFixed(2)} s
      </output>
      <header>
        <button
          className="accent"
          onClick={() => {
            const time = performance.now();
            if (start) {
              save(elapsed + time - start);
              set(0);
            } else {
              tick(time);
              set(time);
            }
          }}
        >
          {start ? "Pause" : "Start"}
        </button>
        <button
          onClick={() => {
            set(0);
            save(0);
          }}
        >
          Reset
        </button>
      </header>
    </section>
  );
}
