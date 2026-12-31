"use client";
import { useState } from "react";
export default function TaskList({
  title = "Today’s tasks",
}: { title?: string } = {}) {
  const [tasks, set] = useState([
    { name: "Review wireframes", done: true },
    { name: "Test mobile layout", done: false },
    { name: "Publish changes", done: false },
  ]);
  return (
    <section className="task-list-ui">
      <style>
        {`.task-list-ui {box-sizing:border-box; font:14px/1.5 system-ui; color:inherit; width:100%; max-width:430px; margin:auto}
 .task-list-ui :is(button,input,select,textarea){font:inherit; color:inherit; background:transparent; border:1px solid #948baa80; padding:8px 12px; border-radius:9px; min-width:0; box-sizing:border-box}
 .task-list-ui button{cursor:pointer}
 .task-list-ui .accent{background:#7139d9; color:white; border-color:transparent; font-weight:600}
 .task-list-ui div,.task-list-ui form{display:flex; align-items:center; justify-content:space-between; gap:8px; margin-top:12px}
.task-list-ui label{overflow-wrap:anywhere; min-width:0}
.task-list-ui div button{padding:1px 8px}
.task-list-ui input{flex:1; accent-color:#9558ef}
`}
      </style>
      <strong>
        {title} · {tasks.filter((t) => t.done).length}/{tasks.length}
      </strong>
      {tasks.map((t, i) => (
        <div key={i}>
          <label>
            <input
              type="checkbox"
              checked={t.done}
              onChange={() =>
                set(
                  tasks.map((v, j) => (j === i ? { ...v, done: !v.done } : v)),
                )
              }
            />{" "}
            {t.done ? <s>{t.name}</s> : t.name}
          </label>
          <button
            aria-label={"Remove " + t.name}
            onClick={() => set(tasks.filter((_, j) => j !== i))}
          >
            ×
          </button>
        </div>
      ))}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          const name = String(new FormData(e.currentTarget).get("task")).trim();
          if (name) {
            set([...tasks, { name, done: false }]);
            e.currentTarget.reset();
          }
        }}
      >
        <input
          name="task"
          required
          placeholder="New task"
          aria-label="New task"
        />
        <button className="accent">Add</button>
      </form>
    </section>
  );
}
