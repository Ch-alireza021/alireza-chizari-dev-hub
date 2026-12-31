"use client";
import { useState } from "react";
export default function Pagination({ pages = 8 }: { pages?: number } = {}) {
  const [page, set] = useState(1);
  return (
    <nav className="pagination-ui" aria-label="Pagination">
      <style>
        {`.pagination-ui {box-sizing:border-box; font:14px/1.5 system-ui; color:inherit; width:100%; max-width:430px; margin:auto}
 .pagination-ui :is(button,input,select,textarea){font:inherit; color:inherit; background:transparent; border:1px solid #948baa80; padding:8px 12px; border-radius:9px; min-width:0; box-sizing:border-box}
 .pagination-ui button{cursor:pointer}
 .pagination-ui .accent{background:#7139d9; color:white; border-color:transparent; font-weight:600}
 .pagination-ui{text-align:center}
.pagination-ui div{display:flex; flex-wrap:wrap; justify-content:center; gap:5px; margin-bottom:12px}
.pagination-ui button:disabled{opacity:.5}
`}
      </style>
      <div>
        <button
          disabled={page === 1}
          onClick={() => set(page - 1)}
          aria-label="Previous"
        >
          ‹
        </button>
        {Array.from({ length: pages }, (_, i) => i + 1)
          .filter((n) => Math.abs(page - n) <= 1 || n === 1 || n === pages)
          .map((n) => (
            <button
              key={n}
              className={page === n ? "accent" : ""}
              aria-current={page === n ? "page" : undefined}
              onClick={() => set(n)}
            >
              {n}
            </button>
          ))}
        <button
          disabled={page === pages}
          onClick={() => set(page + 1)}
          aria-label="Next"
        >
          ›
        </button>
      </div>
      Page {page} of {pages}
    </nav>
  );
}
