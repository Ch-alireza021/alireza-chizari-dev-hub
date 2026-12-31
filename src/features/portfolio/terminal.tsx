"use client";

import { useState } from "react";
import { copy, profile, type Locale } from "./content";

export function Terminal({ locale }: { locale: Locale }) {
  const [input, setInput] = useState("");
  const [history, setHistory] = useState<string[]>([]);
  const responses: Record<string, string> = {
    help: "whoami · about · skills · experience · projects · components · contact · clear",
    whoami: profile.name[locale] + " · " + profile.role[locale],
    about: copy[locale].aboutDescription,
    skills: "React · Next.js · TypeScript · Node.js",
    experience: copy[locale].experience,
    projects: "/" + locale + "/projects",
    components: "/" + locale + "/components",
    contact: "/" + locale + "/contact",
  };
  return (
    <div className="terminal panel" dir="ltr">
      <div className="window-bar">
        <i />
        <i />
        <i />
        <span>alireza@dev-hub</span>
      </div>
      <div className="terminal-body">
        <p>
          <span className="prompt">$ whoami</span>
        </p>
        <p>
          {profile.name[locale]} · {profile.role[locale]}
        </p>
        <p>
          <span className="prompt">$ skills</span>
        </p>
        <p>{responses.skills}</p>
        <p>
          <span className="prompt">$ projects</span>
        </p>
        <p>
          <a href={responses.projects}>
            {locale === "fa" ? "مشاهدهٔ پروژه‌ها" : "› View projects"}
          </a>
        </p>
        <div role="log">
          {history.map((line, index) => (
            <p key={index}>{line}</p>
          ))}
        </div>
        <form
          onSubmit={(event) => {
            event.preventDefault();
            const command = input.trim().toLowerCase();
            if (!command) return;
            setHistory(
              command === "clear"
                ? []
                : [
                    ...history.slice(-48),
                    "❯ " + command,
                    Object.hasOwn(responses, command)
                      ? responses[command]
                      : locale === "fa"
                        ? "دستور ناشناخته است."
                        : "Unknown command. Try help.",
                  ],
            );
            setInput("");
          }}
        >
          <label htmlFor="terminal-command" className="prompt">
            ❯
          </label>
          <input
            id="terminal-command"
            aria-label={locale === "fa" ? "دستور ترمینال" : "Terminal command"}
            autoComplete="off"
            spellCheck={false}
            value={input}
            onChange={(event) => setInput(event.target.value)}
          />
        </form>
      </div>
    </div>
  );
}
