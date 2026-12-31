"use client";
import { useState } from "react";
export default function LoginForm({
  title = "Sign in",
}: { title?: string } = {}) {
  const [ok, set] = useState(false);
  return (
    <section className="login-form-ui">
      <style>
        {`.login-form-ui {box-sizing:border-box; font:14px/1.5 system-ui; color:inherit; width:100%; max-width:430px; margin:auto}
 .login-form-ui :is(button,input,select,textarea){font:inherit; color:inherit; background:transparent; border:1px solid #948baa80; padding:8px 12px; border-radius:9px; min-width:0; box-sizing:border-box}
 .login-form-ui button{cursor:pointer}
 .login-form-ui .accent{background:#7139d9; color:white; border-color:transparent; font-weight:600}
 .login-form-ui{display:grid; gap:14px; overflow-wrap:anywhere}
.login-form-ui strong{font-size:18px}
.login-form-ui header{display:flex; align-items:center; justify-content:space-between; gap:8px; flex-wrap:wrap}
.login-form-ui label{display:grid; gap:6px}
.login-form-ui input{accent-color:#9059ec}
.login-form-ui button[aria-pressed=true]{background:#7034c9; color:white}
.login-form-ui option{color:#222; background:white}
.login-form-ui button:disabled{opacity:.5}
.login-form-ui output{font-size:18px; font-weight:600}
.login-form-ui form{display:grid; gap:12px}
`}
      </style>
      <strong>{title}</strong>
      <form
        onChange={() => set(false)}
        onSubmit={(e) => {
          e.preventDefault();
          set(true);
        }}
      >
        <label>
          Email
          <input type="email" required autoComplete="email" />
        </label>
        <label>
          Password
          <input
            type="password"
            autoComplete="current-password"
            minLength={8}
            required
          />
        </label>
        <button className="accent">Sign in</button>
      </form>
      <small role="status">
        {ok
          ? "Validated locally. No account connected."
          : "Demo only · use sample credentials"}
      </small>
    </section>
  );
}
