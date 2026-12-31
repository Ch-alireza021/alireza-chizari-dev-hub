"use client";
import { useState } from "react";
export default function Dropdown({
  title = "Sort by",
}: { title?: string } = {}) {
  const [value, set] = useState("Newest");
  return (
    <details className="dropdown-ui" open>
      <style>
        {`.dropdown-ui {box-sizing:border-box; font:14px/1.5 system-ui; color:inherit; width:100%; max-width:430px; margin:auto}
 .dropdown-ui :is(button,input,select,textarea){font:inherit; color:inherit; background:transparent; border:1px solid #948baa80; padding:8px 12px; border-radius:9px; min-width:0; box-sizing:border-box}
 .dropdown-ui button{cursor:pointer}
 .dropdown-ui .accent{background:#7139d9; color:white; border-color:transparent; font-weight:600}
 .dropdown-ui{max-width:230px; border-radius:14px; border:1px solid #948baa66; padding:6px}
.dropdown-ui summary{padding:10px; cursor:pointer}
.dropdown-ui button{display:block; width:100%; text-align:left; border:none}
.dropdown-ui button:hover{background:#9955ee33}
`}
      </style>
      <summary>
        {title} · {value}
      </summary>
      {["Newest", "Oldest", "Popular"].map((item) => (
        <button
          key={item}
          onClick={(e) => {
            set(item);
            e.currentTarget.closest("details")!.open = false;
          }}
        >
          {item} {value === item ? "✓" : ""}
        </button>
      ))}
    </details>
  );
}
