"use client";
import { useState } from "react";
export default function ChatBox({
  title = "Team chat",
}: { title?: string } = {}) {
  const [messages, set] = useState(["Can you share the mockup?"]);
  const [text, edit] = useState("");
  return (
    <section className="chat-box-ui">
      <style>
        {`.chat-box-ui {box-sizing:border-box; font:14px/1.5 system-ui; color:inherit; width:100%; max-width:430px; margin:auto}
 .chat-box-ui :is(button,input,select,textarea){font:inherit; color:inherit; background:transparent; border:1px solid #948baa80; padding:8px 12px; border-radius:9px; min-width:0; box-sizing:border-box}
 .chat-box-ui button{cursor:pointer}
 .chat-box-ui .accent{background:#7139d9; color:white; border-color:transparent; font-weight:600}
 .chat-box-ui{display:grid; gap:14px; overflow-wrap:anywhere}
.chat-box-ui strong{font-size:18px}
.chat-box-ui header{display:flex; align-items:center; justify-content:space-between; gap:8px; flex-wrap:wrap}
.chat-box-ui label{display:grid; gap:6px}
.chat-box-ui input{accent-color:#9059ec}
.chat-box-ui button[aria-pressed=true]{background:#7034c9; color:white}
.chat-box-ui option{color:#222; background:white}
.chat-box-ui button:disabled{opacity:.5}
.chat-box-ui output{font-size:18px; font-weight:600}
.chat-box-ui p{width:fit-content; background:#9674dd33; padding:10px; border-radius:12px; margin:6px 0}
.chat-box-ui p:not(:first-child){margin-left:auto; background:#7139d9; color:white}
`}
      </style>
      <strong>{title}</strong>
      <div>
        {messages.map((m, i) => (
          <p key={i}>{m}</p>
        ))}
      </div>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          if (text.trim()) {
            set([...messages, text]);
            edit("");
          }
        }}
      >
        <header>
          <input
            aria-label="Message"
            placeholder="Type a message"
            value={text}
            onChange={(e) => edit(e.target.value)}
          />
          <button className="accent">Send</button>
        </header>
      </form>
    </section>
  );
}
