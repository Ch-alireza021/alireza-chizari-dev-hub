"use client";
import { useState } from "react";
export default function QuickNotes({
  title = "Quick notes",
}: { title?: string } = {}) {
  const [notes, set] = useState(["Review the prototype"]);
  const [text, edit] = useState("");
  return (
    <section className="quick-notes-ui">
      <style>
        {`.quick-notes-ui {box-sizing:border-box; font:14px/1.5 system-ui; color:inherit; width:100%; max-width:430px; margin:auto}
 .quick-notes-ui :is(button,input,select,textarea){font:inherit; color:inherit; background:transparent; border:1px solid #948baa80; padding:8px 12px; border-radius:9px; min-width:0; box-sizing:border-box}
 .quick-notes-ui button{cursor:pointer}
 .quick-notes-ui .accent{background:#7139d9; color:white; border-color:transparent; font-weight:600}
 .quick-notes-ui{display:grid; gap:14px; overflow-wrap:anywhere}
.quick-notes-ui strong{font-size:18px}
.quick-notes-ui header{display:flex; align-items:center; justify-content:space-between; gap:8px; flex-wrap:wrap}
.quick-notes-ui label{display:grid; gap:6px}
.quick-notes-ui input{accent-color:#9059ec}
.quick-notes-ui button[aria-pressed=true]{background:#7034c9; color:white}
.quick-notes-ui option{color:#222; background:white}
.quick-notes-ui button:disabled{opacity:.5}
.quick-notes-ui output{font-size:18px; font-weight:600}
.quick-notes-ui header{background:#ffbf5825; padding:12px; border-radius:12px}
`}
      </style>
      <strong>{title}</strong>
      <textarea
        aria-label="New note"
        placeholder="Write something…"
        value={text}
        onChange={(e) => edit(e.target.value)}
      />
      <button
        disabled={!text.trim()}
        onClick={() => {
          set([text, ...notes]);
          edit("");
        }}
      >
        Add note
      </button>
      {notes.map((n, i) => (
        <header key={i}>
          {n}
          <button
            aria-label="Delete note"
            onClick={() => set(notes.filter((_, j) => i !== j))}
          >
            ×
          </button>
        </header>
      ))}
    </section>
  );
}
