"use client";
import { useState } from "react";
export default function Inbox({ title = "Inbox" }: { title?: string } = {}) {
  const [unread, set] = useState([
    "New comment",
    "Review request",
    "Team invitation",
  ]);
  return (
    <section className="inbox-ui">
      <style>
        {`.inbox-ui {box-sizing:border-box; font:14px/1.5 system-ui; color:inherit; width:100%; max-width:430px; margin:auto}
 .inbox-ui :is(button,input,select,textarea){font:inherit; color:inherit; background:transparent; border:1px solid #948baa80; padding:8px 12px; border-radius:9px; min-width:0; box-sizing:border-box}
 .inbox-ui button{cursor:pointer}
 .inbox-ui .accent{background:#7139d9; color:white; border-color:transparent; font-weight:600}
 .inbox-ui{display:grid; gap:14px; overflow-wrap:anywhere}
.inbox-ui strong{font-size:18px}
.inbox-ui header{display:flex; align-items:center; justify-content:space-between; gap:8px; flex-wrap:wrap}
.inbox-ui label{display:grid; gap:6px}
.inbox-ui input{accent-color:#9059ec}
.inbox-ui button[aria-pressed=true]{background:#7034c9; color:white}
.inbox-ui option{color:#222; background:white}
.inbox-ui button:disabled{opacity:.5}
.inbox-ui output{font-size:18px; font-weight:600}
`}
      </style>
      <strong>{title}</strong>
      {["New comment", "Review request", "Team invitation"].map((x) => (
        <button
          key={x}
          aria-pressed={unread.includes(x)}
          onClick={() =>
            set(
              unread.includes(x)
                ? unread.filter((v) => v !== x)
                : [...unread, x],
            )
          }
        >
          {unread.includes(x) ? "● " : "✓ "}
          {x}
        </button>
      ))}
      <button disabled={!unread.length} onClick={() => set([])}>
        Mark all as read · {unread.length}
      </button>
    </section>
  );
}
