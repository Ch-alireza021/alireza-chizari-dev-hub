"use client";
import { useState } from "react";
export default function TeamRoles({
  title = "Team access",
}: { title?: string } = {}) {
  const [roles, set] = useState(["Editor", "Viewer", "Editor"]);
  return (
    <section className="team-roles-ui">
      <style>
        {`.team-roles-ui {box-sizing:border-box; font:14px/1.5 system-ui; color:inherit; width:100%; max-width:430px; margin:auto}
 .team-roles-ui :is(button,input,select,textarea){font:inherit; color:inherit; background:transparent; border:1px solid #948baa80; padding:8px 12px; border-radius:9px; min-width:0; box-sizing:border-box}
 .team-roles-ui button{cursor:pointer}
 .team-roles-ui .accent{background:#7139d9; color:white; border-color:transparent; font-weight:600}
 .team-roles-ui{display:grid; gap:14px; overflow-wrap:anywhere}
.team-roles-ui strong{font-size:18px}
.team-roles-ui header{display:flex; align-items:center; justify-content:space-between; gap:8px; flex-wrap:wrap}
.team-roles-ui label{display:grid; gap:6px}
.team-roles-ui input{accent-color:#9059ec}
.team-roles-ui button[aria-pressed=true]{background:#7034c9; color:white}
.team-roles-ui option{color:#222; background:white}
.team-roles-ui button:disabled{opacity:.5}
.team-roles-ui output{font-size:18px; font-weight:600}
`}
      </style>
      <strong>{title}</strong>
      {["Ava", "Sam", "Max"].map((person, i) => (
        <header key={person}>
          {person}
          <select
            aria-label={person}
            value={roles[i]}
            onChange={(e) =>
              set(roles.map((r, j) => (i === j ? e.target.value : r)))
            }
          >
            <option>Editor</option>
            <option>Viewer</option>
          </select>
        </header>
      ))}
      <output>{roles.filter((r) => r === "Editor").length} editors</output>
    </section>
  );
}
