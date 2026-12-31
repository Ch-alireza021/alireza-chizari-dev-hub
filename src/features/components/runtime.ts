import React from "react";
import { createRoot } from "react-dom/client";
import * as jsx from "react/jsx-runtime";
import { transform } from "sucrase";

function showError(error: unknown) {
  const pre = document.createElement("pre");
  pre.setAttribute("role", "alert");
  pre.textContent = String(error);
  document.body.replaceChildren(pre);
}
window.addEventListener("error", (event) =>
  showError(event.error ?? event.message),
);
window.addEventListener("unhandledrejection", (event) =>
  showError(event.reason),
);
try {
  const source = decodeURIComponent(document.body.dataset.code!);
  const { code } = transform(source, {
    transforms: ["typescript", "jsx", "imports"],
    jsxRuntime: "automatic",
    production: true,
  });
  const exports: { default?: React.ComponentType } = {};
  function load(name: string) {
    if (name === "react") return React;
    if (name === "react/jsx-runtime") return jsx;
    throw new Error("Unsupported import: " + name + ". Use React only.");
  }
  // Run only in the opaque-origin sandbox, with no access to the parent document.
  new Function("require", "exports", "React", code)(load, exports, React);
  if (!exports.default) throw new Error("Export a default React component.");
  createRoot(document.getElementById("root")!, {
    onUncaughtError: showError,
  }).render(React.createElement(exports.default));
} catch (error) {
  showError(error);
}
