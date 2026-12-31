"use client";
import { useState } from "react";
export default function FilePicker({
  title = "Attach documents",
}: { title?: string } = {}) {
  const [files, set] = useState<File[]>([]);
  return (
    <section className="file-picker-ui">
      <style>
        {`.file-picker-ui {box-sizing:border-box; font:14px/1.5 system-ui; color:inherit; width:100%; max-width:430px; margin:auto}
 .file-picker-ui :is(button,input,select,textarea){font:inherit; color:inherit; background:transparent; border:1px solid #948baa80; padding:8px 12px; border-radius:9px; min-width:0; box-sizing:border-box}
 .file-picker-ui button{cursor:pointer}
 .file-picker-ui .accent{background:#7139d9; color:white; border-color:transparent; font-weight:600}
 .file-picker-ui{display:grid; gap:14px; overflow-wrap:anywhere}
.file-picker-ui strong{font-size:18px}
.file-picker-ui header{display:flex; align-items:center; justify-content:space-between; gap:8px; flex-wrap:wrap}
.file-picker-ui label{display:grid; gap:6px}
.file-picker-ui input{accent-color:#9059ec}
.file-picker-ui button[aria-pressed=true]{background:#7034c9; color:white}
.file-picker-ui option{color:#222; background:white}
.file-picker-ui button:disabled{opacity:.5}
.file-picker-ui output{font-size:18px; font-weight:600}
.file-picker-ui input{border:2px dashed #9671df; padding:28px 8px; width:100%}
`}
      </style>
      <strong>{title}</strong>
      <input
        type="file"
        multiple
        aria-label="Select files"
        onChange={(e) => set(Array.from(e.target.files ?? []))}
      />
      <small>
        {files.length
          ? files.map((f) => f.name).join(", ")
          : "Choose one or more files · local preview"}
      </small>
      <output>
        {(files.reduce((s, f) => s + f.size, 0) / 1024).toFixed(1)} KB
      </output>
    </section>
  );
}
