export const templates = {
  "react-ts": {
    template: "react-ts",
    files: {
      "/App.tsx":
        'import { useState } from "react";\n\nexport default function App() {\n  const [count, setCount] = useState(0);\n  return <main><h1>React Counter</h1><button onClick={() => setCount(count + 1)}>Count: {count}</button></main>;\n}',
    },
  },
  react: {
    template: "react",
    files: {
      "/App.js":
        'import { useState } from "react";\n\nexport default function App() {\n  const [tasks, setTasks] = useState([]);\n  return <main><h1>Todo List</h1><form onSubmit={event => {\n    event.preventDefault();\n    const form = event.currentTarget;\n    const title = new FormData(form).get("task").trim();\n    if (title) setTasks([...tasks, { id: crypto.randomUUID(), title }]);\n    form.reset();\n  }}><input name="task" aria-label="Task" required/><button>Add</button></form><ul>{tasks.map(task => <li key={task.id}>{task.title}</li>)}</ul></main>;\n}',
    },
  },
  static: {
    template: "static",
    files: {
      "/index.html":
        '<!doctype html>\n<html lang="en"><head><meta charset="utf-8"><title>Playground</title><link rel="stylesheet" href="styles.css"></head><body><main><h1>Hello, browser!</h1><button>Click me</button></main><script src="script.js"></script></body></html>',
      "/styles.css":
        "body { font: 1rem system-ui; padding: 2rem; background: #f5edff; color: #281745; }\nbutton { padding: .6rem 1rem; }",
      "/script.js":
        'document.querySelector("button").addEventListener("click", () => {\n  document.querySelector("h1").textContent = "Nice to see you!";\n  console.log("Button clicked");\n});',
    },
  },
  tailwind: {
    template: "static",
    files: {
      "/index.html":
        '<!doctype html><html lang="en"><head><meta charset="utf-8"><title>Tailwind card</title><script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script></head><body class="bg-violet-950 p-8 text-white"><article class="mx-auto max-w-sm rounded-2xl bg-white/10 p-8 ring-1 ring-white/20"><h1 class="text-2xl font-bold">Tailwind Card</h1><p class="mt-2 text-violet-200">Edit the classes to change the preview.</p></article></body></html>',
    },
  },
  typescript: {
    template: "vanilla-ts",
    files: {
      "/index.ts":
        'interface Item { title: string; done: boolean }\nconst items: Item[] = [{ title: "Learn TypeScript", done: true }];\nconst app = document.getElementById("app");\nif (app) app.textContent = items.map(item => item.title).join(", ");\nconsole.table(items);',
    },
  },
} as const;

export type TemplateId = keyof typeof templates;
export type Files = Record<string, string>;
export const shareLimit = 12_000;
const maxDraftSize = 250_000;

export function readDraft(
  value: string,
  limit = maxDraftSize,
): { id: TemplateId; files: Files } | null {
  if (value.length > limit) return null;
  try {
    const data = JSON.parse(value);
    if (
      !data ||
      !Object.hasOwn(templates, data.id) ||
      !data.files ||
      typeof data.files !== "object" ||
      Array.isArray(data.files)
    )
      return null;
    const entries = Object.entries(data.files);
    if (
      entries.length > 40 ||
      !entries.every(
        ([name, code]) =>
          /^\/(?:[\w.-]+\/)*[\w.-]+$/.test(name) &&
          !name.split("/").some((part) => part === "." || part === "..") &&
          typeof code === "string",
      )
    )
      return null;
    return {
      id: data.id as TemplateId,
      files: Object.fromEntries(entries) as Files,
    };
  } catch {
    return null;
  }
}
