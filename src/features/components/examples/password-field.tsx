"use client";
import { useState } from "react";
export default function PasswordField({
  label = "Create password",
}: { label?: string } = {}) {
  const [show, toggle] = useState(false);
  const [value, set] = useState("");
  const score = [
    value.length >= 8,
    /[0-9]/.test(value),
    /[A-Z]/.test(value),
    /[^a-zA-Z0-9]/.test(value),
  ].filter(Boolean).length;
  return (
    <div className="password-field-ui">
      <style>
        {`.password-field-ui {box-sizing:border-box; font:14px/1.5 system-ui; color:inherit; width:100%; max-width:430px; margin:auto}
 .password-field-ui :is(button,input,select,textarea){font:inherit; color:inherit; background:transparent; border:1px solid #948baa80; padding:8px 12px; border-radius:9px; min-width:0; box-sizing:border-box}
 .password-field-ui button{cursor:pointer}
 .password-field-ui .accent{background:#7139d9; color:white; border-color:transparent; font-weight:600}
 .password-field-ui div{display:flex; gap:6px; margin-top:8px}
.password-field-ui input{flex:1}
.password-field-ui progress{width:100%; accent-color:#9254eb}
`}
      </style>
      <strong>{label}</strong>
      <div>
        <input
          aria-label={label}
          autoComplete="new-password"
          type={show ? "text" : "password"}
          value={value}
          onChange={(e) => set(e.target.value)}
          placeholder="At least 8 characters"
        />
        <button type="button" onClick={() => toggle(!show)}>
          {show ? "Hide" : "Show"}
        </button>
      </div>
      <progress aria-label="Requirements met" value={score} max={4} />
      <small>Use 8+ characters, a capital, a number and a symbol.</small>
    </div>
  );
}
