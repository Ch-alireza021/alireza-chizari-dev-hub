"use client";
import { useState } from "react";
export default function Autocomplete({
  title = "Destination",
}: { title?: string } = {}) {
  const [q, set] = useState("");
  const cities = ["Tehran", "Tabriz", "Tokyo", "Turin"];
  const results = cities.filter((c) =>
    c.toLowerCase().includes(q.toLowerCase()),
  );
  return (
    <section className="autocomplete-ui">
      <style>
        {`.autocomplete-ui {box-sizing:border-box; font:14px/1.5 system-ui; color:inherit; width:100%; max-width:430px; margin:auto}
 .autocomplete-ui :is(button,input,select,textarea){font:inherit; color:inherit; background:transparent; border:1px solid #948baa80; padding:8px 12px; border-radius:9px; min-width:0; box-sizing:border-box}
 .autocomplete-ui button{cursor:pointer}
 .autocomplete-ui .accent{background:#7139d9; color:white; border-color:transparent; font-weight:600}
 .autocomplete-ui{display:grid; gap:14px; overflow-wrap:anywhere}
.autocomplete-ui strong{font-size:18px}
.autocomplete-ui header{display:flex; align-items:center; justify-content:space-between; gap:8px; flex-wrap:wrap}
.autocomplete-ui label{display:grid; gap:6px}
.autocomplete-ui input{accent-color:#9059ec}
.autocomplete-ui button[aria-pressed=true]{background:#7034c9; color:white}
.autocomplete-ui option{color:#222; background:white}
.autocomplete-ui button:disabled{opacity:.5}
.autocomplete-ui output{font-size:18px; font-weight:600}
`}
      </style>
      <strong>{title}</strong>
      <input
        placeholder="Search cities"
        aria-label="City"
        value={q}
        onChange={(e) => set(e.target.value)}
      />
      {cities.includes(q) ? (
        <output>✓ {q}</output>
      ) : results.length ? (
        results.map((c) => (
          <button key={c} onClick={() => set(c)}>
            {c}
          </button>
        ))
      ) : (
        "No matches"
      )}
    </section>
  );
}
