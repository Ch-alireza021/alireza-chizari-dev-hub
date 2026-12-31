"use client";
import { useState } from "react";
export default function Calculator({
  title = "Calculator",
}: { title?: string } = {}) {
  const [a, left] = useState(12);
  const [b, right] = useState(3);
  const [op, set] = useState("+");
  return (
    <section className="calculator-ui">
      <style>
        {`.calculator-ui {box-sizing:border-box; font:14px/1.5 system-ui; color:inherit; width:100%; max-width:430px; margin:auto}
 .calculator-ui :is(button,input,select,textarea){font:inherit; color:inherit; background:transparent; border:1px solid #948baa80; padding:8px 12px; border-radius:9px; min-width:0; box-sizing:border-box}
 .calculator-ui button{cursor:pointer}
 .calculator-ui .accent{background:#7139d9; color:white; border-color:transparent; font-weight:600}
 .calculator-ui{display:grid; gap:14px; overflow-wrap:anywhere}
.calculator-ui strong{font-size:18px}
.calculator-ui header{display:flex; align-items:center; justify-content:space-between; gap:8px; flex-wrap:wrap}
.calculator-ui label{display:grid; gap:6px}
.calculator-ui input{accent-color:#9059ec}
.calculator-ui button[aria-pressed=true]{background:#7034c9; color:white}
.calculator-ui option{color:#222; background:white}
.calculator-ui button:disabled{opacity:.5}
.calculator-ui output{font-size:18px; font-weight:600}
`}
      </style>
      <strong>{title}</strong>
      <input
        type="number"
        aria-label="First number"
        value={a}
        onChange={(e) => left(+e.target.value)}
      />
      <header>
        {["+", "−", "×", "÷"].map((x) => (
          <button key={x} aria-pressed={x === op} onClick={() => set(x)}>
            {x}
          </button>
        ))}
      </header>
      <input
        type="number"
        aria-label="Second number"
        value={b}
        onChange={(e) => right(+e.target.value)}
      />
      <output>
        ={" "}
        {op === "+"
          ? a + b
          : op === "−"
            ? a - b
            : op === "×"
              ? a * b
              : b
                ? a / b
                : "Undefined"}
      </output>
    </section>
  );
}
