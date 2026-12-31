"use client";
import { useState } from "react";
export default function DataTable({
  title = "Team members",
}: { title?: string } = {}) {
  const members = [
    ["Ava Chen", "Design", "Active"],
    ["Liam Park", "Engineering", "Away"],
    ["Mia Ford", "Marketing", "Active"],
    ["Noah Bell", "Design", "Away"],
    ["Zoe King", "Sales", "Active"],
  ];
  const [query, search] = useState("");
  const [page, go] = useState(0);
  const [reverse, flip] = useState(false);
  const rows = members.filter((row) =>
    row.join(" ").toLowerCase().includes(query.trim().toLowerCase()),
  );
  if (reverse) rows.reverse();
  return (
    <div className="data-table-ui">
      <style>
        {`.data-table-ui {box-sizing:border-box; font:14px/1.5 system-ui; color:inherit; width:100%; max-width:430px; margin:auto}
 .data-table-ui :is(button,input,select,textarea){font:inherit; color:inherit; background:transparent; border:1px solid #948baa80; padding:8px 12px; border-radius:9px; min-width:0; box-sizing:border-box}
 .data-table-ui button{cursor:pointer}
 .data-table-ui .accent{background:#7139d9; color:white; border-color:transparent; font-weight:600}
 .data-table-ui header,.data-table-ui footer{display:flex; align-items:center; justify-content:space-between; gap:8px}
.data-table-ui input{width:42%}
.data-table-ui table{width:100%; border-collapse:collapse; font-size:13px; margin:10px 0}
.data-table-ui :is(th,td){text-align:left; padding:9px 3px; border-bottom:1px solid #948baa44}
.data-table-ui th button{border:0; padding:0; font-weight:bold}
.data-table-ui span{background:#bcf5dc; color:#135640; padding:3px 8px; border-radius:20px; font-size:12px}
.data-table-ui span[data-away=true]{background:#ffe5ba; color:#794314}
.data-table-ui footer button{padding:4px 10px}
.data-table-ui button:disabled{opacity:.5}
`}
      </style>
      <header>
        <strong>{title}</strong>
        <input
          type="search"
          aria-label="Search members"
          placeholder="Search…"
          value={query}
          onChange={(e) => {
            search(e.target.value);
            go(0);
          }}
        />
      </header>
      <table>
        <thead>
          <tr>
            <th aria-sort={reverse ? "descending" : "ascending"}>
              <button
                onClick={() => {
                  flip(!reverse);
                  go(0);
                }}
              >
                Name {reverse ? "↓" : "↑"}
              </button>
            </th>
            <th>Team</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {rows.slice(page * 3, page * 3 + 3).map(([name, team, status]) => (
            <tr key={name}>
              <td>{name}</td>
              <td>{team}</td>
              <td>
                <span data-away={status === "Away"}>{status}</span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <footer>
        {rows.length
          ? page * 3 +
            1 +
            "–" +
            Math.min(page * 3 + 3, rows.length) +
            " / " +
            rows.length
          : "No matches"}
        <div>
          <button disabled={!page} onClick={() => go(page - 1)}>
            Prev
          </button>{" "}
          <button
            disabled={(page + 1) * 3 >= rows.length}
            onClick={() => go(page + 1)}
          >
            Next
          </button>
        </div>
      </footer>
    </div>
  );
}
