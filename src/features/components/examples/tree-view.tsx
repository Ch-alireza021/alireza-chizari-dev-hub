"use client";
import { useState } from "react";
export default function TreeView({
  title = "Project files",
}: { title?: string } = {}) {
  const [file, set] = useState("App.tsx");
  return (
    <section className="tree-view-ui">
      <style>
        {`.tree-view-ui {box-sizing:border-box; font:14px/1.5 system-ui; color:inherit; width:100%; max-width:430px; margin:auto}
 .tree-view-ui :is(button,input,select,textarea){font:inherit; color:inherit; background:transparent; border:1px solid #948baa80; padding:8px 12px; border-radius:9px; min-width:0; box-sizing:border-box}
 .tree-view-ui button{cursor:pointer}
 .tree-view-ui .accent{background:#7139d9; color:white; border-color:transparent; font-weight:600}
 .tree-view-ui{display:grid; gap:14px; overflow-wrap:anywhere}
.tree-view-ui strong{font-size:18px}
.tree-view-ui header{display:flex; align-items:center; justify-content:space-between; gap:8px; flex-wrap:wrap}
.tree-view-ui label{display:grid; gap:6px}
.tree-view-ui input{accent-color:#9059ec}
.tree-view-ui button[aria-pressed=true]{background:#7034c9; color:white}
.tree-view-ui option{color:#222; background:white}
.tree-view-ui button:disabled{opacity:.5}
.tree-view-ui output{font-size:18px; font-weight:600}
.tree-view-ui summary{cursor:pointer}
.tree-view-ui button{margin:5px}
`}
      </style>
      <strong>{title}</strong>
      {Object.entries({
        src: ["App.tsx", "index.ts"],
        public: ["icon.svg", "logo.png"],
      }).map(([dir, files]) => (
        <details open key={dir}>
          <summary>{dir}/</summary>
          {files.map((f) => (
            <button key={f} aria-pressed={file === f} onClick={() => set(f)}>
              {f}
            </button>
          ))}
        </details>
      ))}
      <output>{file}</output>
    </section>
  );
}
