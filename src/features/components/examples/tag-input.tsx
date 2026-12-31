"use client";
import { useState } from "react";
export default function TagInput({
  label = "Skills",
}: { label?: string } = {}) {
  const [tags, set] = useState(["React", "TypeScript", "CSS"]);
  return (
    <form
      className="tag-input-ui"
      onSubmit={(e) => {
        e.preventDefault();
        const tag = String(new FormData(e.currentTarget).get("tag")).trim();
        if (tag && !tags.includes(tag)) set([...tags, tag]);
        e.currentTarget.reset();
      }}
    >
      <style>
        {`.tag-input-ui {box-sizing:border-box; font:14px/1.5 system-ui; color:inherit; width:100%; max-width:430px; margin:auto}
 .tag-input-ui :is(button,input,select,textarea){font:inherit; color:inherit; background:transparent; border:1px solid #948baa80; padding:8px 12px; border-radius:9px; min-width:0; box-sizing:border-box}
 .tag-input-ui button{cursor:pointer}
 .tag-input-ui .accent{background:#7139d9; color:white; border-color:transparent; font-weight:600}
 .tag-input-ui div{display:flex; gap:6px; flex-wrap:wrap; margin:12px 0}
.tag-input-ui button{background:#985bff29; border-color:#985bff88; overflow-wrap:anywhere; padding:5px 10px}
.tag-input-ui input{width:100%}
`}
      </style>
      <strong>{label}</strong>
      <div>
        {tags.map((tag) => (
          <button
            type="button"
            key={tag}
            onClick={() => set(tags.filter((t) => t !== tag))}
            aria-label={"Remove " + tag}
          >
            {tag} ×
          </button>
        ))}
      </div>
      <input
        aria-label="Add tag"
        name="tag"
        placeholder="Type and press Enter"
      />
    </form>
  );
}
