"use client";
import { useState } from "react";
export default function RomanNumber({
  title = "Roman numerals",
}: { title?: string } = {}) {
  const [n, set] = useState(2027);
  let rest = n;
  let roman = "";
  for (const [v, s] of [
    [1000, "M"],
    [900, "CM"],
    [500, "D"],
    [400, "CD"],
    [100, "C"],
    [90, "XC"],
    [50, "L"],
    [40, "XL"],
    [10, "X"],
    [9, "IX"],
    [5, "V"],
    [4, "IV"],
    [1, "I"],
  ] as const) {
    while (rest >= v) {
      roman += s;
      rest -= v;
    }
  }
  return (
    <section className="roman-number-ui">
      <style>{`.roman-number-ui {box-sizing:border-box;font:14px/1.5 system-ui;color:inherit;width:100%;max-width:430px;margin:auto} .roman-number-ui :is(button,input,select,textarea){font:inherit;color:inherit;background:transparent;border:1px solid #948baa80;padding:8px 12px;border-radius:9px;min-width:0;box-sizing:border-box} .roman-number-ui button{cursor:pointer} .roman-number-ui .accent{background:#7139d9;color:white;border-color:transparent;font-weight:600} .roman-number-ui{display:grid;gap:14px;overflow-wrap:anywhere}.roman-number-ui strong{font-size:18px}.roman-number-ui header{display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap}.roman-number-ui label{display:grid;gap:6px}.roman-number-ui input{accent-color:#9059ec}.roman-number-ui button[aria-pressed=true]{background:#7034c9;color:white}.roman-number-ui option{color:#222;background:white}.roman-number-ui button:disabled{opacity:.5}.roman-number-ui output{font-size:18px;font-weight:600}`}</style>
      <strong>{title}</strong>
      <input
        type="range"
        min={1}
        max={3999}
        value={n}
        aria-label="Number"
        onChange={(e) => set(+e.target.value)}
      />
      <output>
        {n} · {roman}
      </output>
    </section>
  );
}
