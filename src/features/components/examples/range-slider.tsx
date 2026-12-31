"use client";
import { useState } from "react";
export default function RangeSlider({
  initial = 450,
}: { initial?: number } = {}) {
  const [value, set] = useState(initial);
  return (
    <label className="range-slider-ui">
      <style>
        {`.range-slider-ui {box-sizing:border-box; font:14px/1.5 system-ui; color:inherit; width:100%; max-width:430px; margin:auto}
 .range-slider-ui :is(button,input,select,textarea){font:inherit; color:inherit; background:transparent; border:1px solid #948baa80; padding:8px 12px; border-radius:9px; min-width:0; box-sizing:border-box}
 .range-slider-ui button{cursor:pointer}
 .range-slider-ui .accent{background:#7139d9; color:white; border-color:transparent; font-weight:600}
 .range-slider-ui{display:block}
.range-slider-ui input{width:100%; padding:0; margin:20px 0; accent-color:#a668ff; display:block}
.range-slider-ui span,.range-slider-ui output{float:right}
`}
      </style>
      <strong>Monthly budget</strong>
      <output>${value}</output>
      <input
        type="range"
        min={0}
        max={1000}
        step={25}
        value={value}
        onChange={(e) => set(+e.target.value)}
      />
      $0<span>$1,000</span>
    </label>
  );
}
