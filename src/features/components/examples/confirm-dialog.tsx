"use client";
import { useState } from "react";
export default function ConfirmDialog({
  question = "Archive this project?",
}: { question?: string } = {}) {
  const [archived, set] = useState(false);
  return (
    <div className="confirm-dialog-ui">
      <style>
        {`.confirm-dialog-ui {box-sizing:border-box; font:14px/1.5 system-ui; color:inherit; width:100%; max-width:430px; margin:auto}
 .confirm-dialog-ui :is(button,input,select,textarea){font:inherit; color:inherit; background:transparent; border:1px solid #948baa80; padding:8px 12px; border-radius:9px; min-width:0; box-sizing:border-box}
 .confirm-dialog-ui button{cursor:pointer}
 .confirm-dialog-ui .accent{background:#7139d9; color:white; border-color:transparent; font-weight:600}
 .confirm-dialog-ui{text-align:center}
.confirm-dialog-ui dialog{margin:auto; padding:26px; border:0; border-radius:16px; background:white; color:#211832}
.confirm-dialog-ui dialog::backdrop{background:#12102299}
.confirm-dialog-ui form{margin-top:24px}
`}
      </style>
      <button
        className="accent"
        onClick={(e) => {
          if (archived) set(false);
          else
            (
              e.currentTarget.nextElementSibling as HTMLDialogElement
            ).showModal();
        }}
      >
        {archived ? "Undo archive" : "Archive project"}
      </button>
      <dialog aria-label={question}>
        <strong>{question}</strong>
        <form method="dialog">
          <button>Cancel</button>{" "}
          <button className="accent" onClick={() => set(true)}>
            Archive
          </button>
        </form>
      </dialog>
    </div>
  );
}
