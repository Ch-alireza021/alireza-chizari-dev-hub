"use client";
import { useState } from "react";
export default function CharacterLimit({
  title = "Write a bio",
}: { title?: string } = {}) {
  const [bio, set] = useState("Building things for the web.");
  return (
    <section className="character-limit-ui">
      <style>
        {`.character-limit-ui {box-sizing:border-box; font:14px/1.5 system-ui; color:inherit; width:100%; max-width:430px; margin:auto}
 .character-limit-ui :is(button,input,select,textarea){font:inherit; color:inherit; background:transparent; border:1px solid #948baa80; padding:8px 12px; border-radius:9px; min-width:0; box-sizing:border-box}
 .character-limit-ui button{cursor:pointer}
 .character-limit-ui .accent{background:#7139d9; color:white; border-color:transparent; font-weight:600}
 .character-limit-ui{display:grid; gap:14px; overflow-wrap:anywhere}
.character-limit-ui strong{font-size:18px}
.character-limit-ui header{display:flex; align-items:center; justify-content:space-between; gap:8px; flex-wrap:wrap}
.character-limit-ui label{display:grid; gap:6px}
.character-limit-ui input{accent-color:#9059ec}
.character-limit-ui button[aria-pressed=true]{background:#7034c9; color:white}
.character-limit-ui option{color:#222; background:white}
.character-limit-ui button:disabled{opacity:.5}
.character-limit-ui output{font-size:18px; font-weight:600}
`}
      </style>
      <strong>{title}</strong>
      <textarea
        rows={4}
        aria-label="Bio"
        maxLength={140}
        value={bio}
        onChange={(e) => set(e.target.value)}
      />
      <header>
        <output>{140 - bio.length} remaining</output>
        <button onClick={() => set("")}>Clear</button>
      </header>
    </section>
  );
}
