"use client";
import { useState } from "react";
export default function DiceRoll({
  title = "Roll the dice",
}: { title?: string } = {}) {
  const [n, set] = useState(4);
  return (
    <section className="dice-roll-ui">
      <style>{`.dice-roll-ui {box-sizing:border-box;font:14px/1.5 system-ui;color:inherit;width:100%;max-width:430px;margin:auto} .dice-roll-ui :is(button,input,select,textarea){font:inherit;color:inherit;background:transparent;border:1px solid #948baa80;padding:8px 12px;border-radius:9px;min-width:0;box-sizing:border-box} .dice-roll-ui button{cursor:pointer} .dice-roll-ui .accent{background:#7139d9;color:white;border-color:transparent;font-weight:600} .dice-roll-ui{display:grid;gap:14px;overflow-wrap:anywhere}.dice-roll-ui strong{font-size:18px}.dice-roll-ui header{display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap}.dice-roll-ui label{display:grid;gap:6px}.dice-roll-ui input{accent-color:#9059ec}.dice-roll-ui button[aria-pressed=true]{background:#7034c9;color:white}.dice-roll-ui option{color:#222;background:white}.dice-roll-ui button:disabled{opacity:.5}.dice-roll-ui output{font-size:18px;font-weight:600}.dice-roll-ui output{font-size:92px;text-align:center}`}</style>
      <strong>{title}</strong>
      <output>{String.fromCodePoint(0x267f + n)}</output>
      <button
        className="accent"
        onClick={() => set(1 + Math.floor(Math.random() * 6))}
      >
        Roll · {n}
      </button>
    </section>
  );
}
