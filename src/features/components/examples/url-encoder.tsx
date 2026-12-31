"use client";
import { useState } from "react";
export default function UrlEncoder({
  title = "URL encoding",
}: { title?: string } = {}) {
  const [v, set] = useState("hello world");
  const [decode, toggle] = useState(false);
  let result;
  try {
    result = decode ? decodeURIComponent(v) : encodeURIComponent(v);
  } catch {
    result = "Invalid input";
  }
  return (
    <section className="url-encoder-ui">
      <style>{`.url-encoder-ui {box-sizing:border-box;font:14px/1.5 system-ui;color:inherit;width:100%;max-width:430px;margin:auto} .url-encoder-ui :is(button,input,select,textarea){font:inherit;color:inherit;background:transparent;border:1px solid #948baa80;padding:8px 12px;border-radius:9px;min-width:0;box-sizing:border-box} .url-encoder-ui button{cursor:pointer} .url-encoder-ui .accent{background:#7139d9;color:white;border-color:transparent;font-weight:600} .url-encoder-ui{display:grid;gap:14px;overflow-wrap:anywhere}.url-encoder-ui strong{font-size:18px}.url-encoder-ui header{display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap}.url-encoder-ui label{display:grid;gap:6px}.url-encoder-ui input{accent-color:#9059ec}.url-encoder-ui button[aria-pressed=true]{background:#7034c9;color:white}.url-encoder-ui option{color:#222;background:white}.url-encoder-ui button:disabled{opacity:.5}.url-encoder-ui output{font-size:18px;font-weight:600}`}</style>
      <strong>{title}</strong>
      <input
        aria-label="Value"
        value={v}
        onChange={(e) => set(e.target.value)}
      />
      <button aria-pressed={decode} onClick={() => toggle(!decode)}>
        {decode ? "Decode" : "Encode"}
      </button>
      <code>{result}</code>
    </section>
  );
}
