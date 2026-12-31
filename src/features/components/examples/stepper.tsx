"use client";
import { useState } from "react";
export default function Stepper({
  title = "Order status",
}: { title?: string } = {}) {
  const [step, set] = useState(1);
  return (
    <div className="stepper-ui">
      <style>
        {`.stepper-ui {box-sizing:border-box; font:14px/1.5 system-ui; color:inherit; width:100%; max-width:430px; margin:auto}
 .stepper-ui :is(button,input,select,textarea){font:inherit; color:inherit; background:transparent; border:1px solid #948baa80; padding:8px 12px; border-radius:9px; min-width:0; box-sizing:border-box}
 .stepper-ui button{cursor:pointer}
 .stepper-ui .accent{background:#7139d9; color:white; border-color:transparent; font-weight:600}
 .stepper-ui{text-align:center}
.stepper-ui ol{display:flex; padding:0; list-style:none; margin:20px 0}
.stepper-ui li{flex:1; font-size:12px}
.stepper-ui span{display:block; width:30px; line-height:30px; margin:0 auto 6px; border-radius:50%; background:#948baa44}
`}
      </style>
      <strong>{title}</strong>
      <ol>
        {["Ordered", "Packed", "Shipped", "Delivered"].map((name, i) => (
          <li key={name} aria-current={i === step ? "step" : undefined}>
            <span className={i <= step ? "accent" : ""}>
              {i < step ? "✓" : i + 1}
            </span>
            {name}
          </li>
        ))}
      </ol>
      <button onClick={() => set((step + 1) % 4)}>
        {step === 3 ? "Restart" : "Next step →"}
      </button>
    </div>
  );
}
