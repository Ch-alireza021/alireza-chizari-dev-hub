"use client";
import { useState } from "react";
export default function OtpInput({
  title = "Verification code",
}: { title?: string } = {}) {
  const [pin, set] = useState("");
  return (
    <section className="otp-input-ui">
      <style>
        {`.otp-input-ui {box-sizing:border-box; font:14px/1.5 system-ui; color:inherit; width:100%; max-width:430px; margin:auto}
 .otp-input-ui :is(button,input,select,textarea){font:inherit; color:inherit; background:transparent; border:1px solid #948baa80; padding:8px 12px; border-radius:9px; min-width:0; box-sizing:border-box}
 .otp-input-ui button{cursor:pointer}
 .otp-input-ui .accent{background:#7139d9; color:white; border-color:transparent; font-weight:600}
 .otp-input-ui{display:grid; gap:14px; overflow-wrap:anywhere}
.otp-input-ui strong{font-size:18px}
.otp-input-ui header{display:flex; align-items:center; justify-content:space-between; gap:8px; flex-wrap:wrap}
.otp-input-ui label{display:grid; gap:6px}
.otp-input-ui input{accent-color:#9059ec}
.otp-input-ui button[aria-pressed=true]{background:#7034c9; color:white}
.otp-input-ui option{color:#222; background:white}
.otp-input-ui button:disabled{opacity:.5}
.otp-input-ui output{font-size:18px; font-weight:600}
.otp-input-ui input{letter-spacing:.4em; font-size:26px; text-align:center; width:100%}
`}
      </style>
      <strong>{title}</strong>
      <input
        aria-label="Six digits"
        autoComplete="one-time-code"
        inputMode="numeric"
        placeholder="000000"
        value={pin}
        onChange={(e) => set(e.target.value.replace(/\D/g, "").slice(0, 6))}
      />
      <output>{pin.length}/6 digits</output>
    </section>
  );
}
