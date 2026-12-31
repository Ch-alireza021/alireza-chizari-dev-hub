"use client";
import { useState } from "react";
export default function SignupForm({
  title = "Create account",
}: { title?: string } = {}) {
  const [status, set] = useState("");
  return (
    <section className="signup-form-ui">
      <style>
        {`.signup-form-ui {box-sizing:border-box; font:14px/1.5 system-ui; color:inherit; width:100%; max-width:430px; margin:auto}
 .signup-form-ui :is(button,input,select,textarea){font:inherit; color:inherit; background:transparent; border:1px solid #948baa80; padding:8px 12px; border-radius:9px; min-width:0; box-sizing:border-box}
 .signup-form-ui button{cursor:pointer}
 .signup-form-ui .accent{background:#7139d9; color:white; border-color:transparent; font-weight:600}
 .signup-form-ui{display:grid; gap:14px; overflow-wrap:anywhere}
.signup-form-ui strong{font-size:18px}
.signup-form-ui header{display:flex; align-items:center; justify-content:space-between; gap:8px; flex-wrap:wrap}
.signup-form-ui label{display:grid; gap:6px}
.signup-form-ui input{accent-color:#9059ec}
.signup-form-ui button[aria-pressed=true]{background:#7034c9; color:white}
.signup-form-ui option{color:#222; background:white}
.signup-form-ui button:disabled{opacity:.5}
.signup-form-ui output{font-size:18px; font-weight:600}
.signup-form-ui form{display:grid; gap:10px}
`}
      </style>
      <strong>{title}</strong>
      <form
        onChange={() => set("")}
        onSubmit={(e) => {
          e.preventDefault();
          const f = new FormData(e.currentTarget);
          set(
            f.get("pass") === f.get("repeat")
              ? "Demo validated"
              : "Passwords do not match",
          );
        }}
      >
        <input type="email" aria-label="Email" placeholder="Email" required />
        {["pass", "repeat"].map((n, i) => (
          <input
            key={n}
            type="password"
            autoComplete="new-password"
            name={n}
            aria-label={n}
            placeholder={
              i ? "Repeat password" : "Demo password (8+ characters)"
            }
            minLength={8}
            required
          />
        ))}
        <button className="accent">Register</button>
      </form>
      <span role="status">{status}</span>
    </section>
  );
}
