"use client";
import { useState } from "react";
export default function ContactForm({
  title = "Get in touch",
}: { title?: string } = {}) {
  const [sent, send] = useState(false);
  return (
    <form
      className="contact-form-ui"
      onSubmit={(e) => {
        e.preventDefault();
        send(true);
      }}
      onChange={() => send(false)}
    >
      <style>
        {`.contact-form-ui {box-sizing:border-box; font:14px/1.5 system-ui; color:inherit; width:100%; max-width:430px; margin:auto}
 .contact-form-ui :is(button,input,select,textarea){font:inherit; color:inherit; background:transparent; border:1px solid #948baa80; padding:8px 12px; border-radius:9px; min-width:0; box-sizing:border-box}
 .contact-form-ui button{cursor:pointer}
 .contact-form-ui .accent{background:#7139d9; color:white; border-color:transparent; font-weight:600}
 .contact-form-ui {display:grid; gap:12px}
.contact-form-ui strong{font-size:20px}
.contact-form-ui div{display:grid; grid-template-columns:repeat(auto-fit,minmax(min(145px,100%),1fr)); gap:12px}
.contact-form-ui label{display:grid; gap:4px; font-size:13px; min-width:0}
.contact-form-ui textarea{resize:vertical; width:100%}
.contact-form-ui span:empty{display:none}
`}
      </style>
      <strong>{title}</strong>
      <div>
        <label>
          Name
          <input name="name" required pattern=".*\S.*" placeholder="Alex" />
        </label>
        <label>
          Email
          <input
            name="email"
            type="email"
            required
            placeholder="alex@example.com"
          />
        </label>
      </div>
      <label>
        Message
        <textarea
          name="message"
          rows={2}
          required
          minLength={5}
          placeholder="How can we help?"
        />
      </label>
      <button className="accent">Send message →</button>
      <span role="status">{sent && "Form validated. Demo only."}</span>
    </form>
  );
}
