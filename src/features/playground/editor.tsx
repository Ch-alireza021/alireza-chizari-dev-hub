"use client";

import {
  SandpackCodeEditor,
  SandpackConsole,
  SandpackFileExplorer,
  SandpackLayout,
  SandpackPreview,
  SandpackProvider,
  useSandpack,
} from "@codesandbox/sandpack-react";
import { useTheme } from "next-themes";
import { useEffect, useRef, useState } from "react";
import { type Locale } from "@/features/portfolio/content";
import {
  readDraft,
  shareLimit,
  templates,
  type Files,
  type TemplateId,
} from "./templates";

const draftKey = "chizari-playground-v1";

function Workbench({
  storageKey,
  id,
  locale,
  reset,
}: {
  storageKey: string;
  id: TemplateId;
  locale: Locale;
  reset: () => void;
}) {
  const { sandpack } = useSandpack();
  const [consoleOpen, setConsoleOpen] = useState(false);
  const [width, setWidth] = useState("100%");
  const [status, setStatus] = useState("");
  const panel = useRef<HTMLDivElement>(null);
  const fa = locale === "fa";
  const save = () =>
    JSON.stringify({
      id,
      files: Object.fromEntries(
        Object.entries(sandpack.files).map(([name, file]) => [name, file.code]),
      ),
    });
  useEffect(() => {
    const timer = window.setTimeout(() => {
      try {
        const files = Object.fromEntries(
          Object.entries(sandpack.files).map(([name, file]) => [
            name,
            file.code,
          ]),
        );
        localStorage.setItem(storageKey, JSON.stringify({ id, files }));
      } catch {}
    }, 350);
    return () => window.clearTimeout(timer);
  }, [id, sandpack.files, storageKey]);

  async function copyToClipboard(text: string) {
    try {
      await navigator.clipboard.writeText(text);
      setStatus(fa ? "کپی شد" : "Copied");
    } catch {
      setStatus(fa ? "کپی ممکن نبود" : "Clipboard unavailable");
    }
  }

  return (
    <div ref={panel} className="sandbox">
      <div className="actions">
        <button
          className="button primary"
          onClick={() => sandpack.runSandpack()}
        >
          {fa ? "اجرا" : "Run"}
        </button>
        <button className="button" onClick={reset}>
          {fa ? "بازنشانی" : "Reset"}
        </button>
        <button
          className="button"
          onClick={() =>
            copyToClipboard(sandpack.files[sandpack.activeFile]?.code ?? "")
          }
        >
          {fa ? "کپی فایل" : "Copy file"}
        </button>
        <button
          className="button"
          onClick={() => {
            const url = new URL(location.href);
            const fragment = encodeURIComponent(save());
            if (fragment.length > shareLimit) {
              setStatus(
                fa
                  ? "کد برای لینک بزرگ است."
                  : "Snippet is too large for a link. Download it instead.",
              );
              return;
            }
            url.hash = "code=" + fragment;
            void copyToClipboard(url.href);
          }}
        >
          {fa ? "اشتراک" : "Share"}
        </button>
        <button
          className="button"
          onClick={() => {
            const url = URL.createObjectURL(
              new Blob([save()], { type: "application/json" }),
            );
            const link = document.createElement("a");
            link.href = url;
            link.download = "playground.json";
            link.click();
            window.setTimeout(() => URL.revokeObjectURL(url), 1000);
          }}
        >
          {fa ? "دانلود" : "Download"}
        </button>
        <button
          className="button"
          onClick={async () => {
            try {
              if (document.fullscreenElement) await document.exitFullscreen();
              else await panel.current?.requestFullscreen();
            } catch {
              setStatus(
                fa ? "تمام‌صفحه در دسترس نیست" : "Fullscreen unavailable",
              );
            }
          }}
        >
          {fa ? "تمام‌صفحه" : "Fullscreen"}
        </button>
        <label className="button">
          {fa ? "عرض" : "Viewport"}{" "}
          <select
            value={width}
            onChange={(event) => setWidth(event.target.value)}
          >
            <option value="100%">Desktop</option>
            <option value="768px">Tablet</option>
            <option value="375px">Mobile</option>
          </select>
        </label>
        <button
          className="button"
          aria-pressed={consoleOpen}
          onClick={() => setConsoleOpen(!consoleOpen)}
        >
          {fa ? "کنسول" : "Console"}
        </button>
        <span role="status">{status}</span>
      </div>
      <div dir="ltr" className="sandbox">
        <SandpackLayout>
          <SandpackFileExplorer />
          <SandpackCodeEditor
            showTabs
            showLineNumbers
            showInlineErrors
            wrapContent
            style={{ minHeight: 420 }}
          />
        </SandpackLayout>
        <div className="preview-device" style={{ width }}>
          <SandpackPreview
            showOpenInCodeSandbox={false}
            showNavigator
            style={{ minHeight: 270 }}
          />
        </div>
        {consoleOpen && <SandpackConsole />}
      </div>
    </div>
  );
}

export function Editor({
  locale,
  sources,
}: {
  locale: Locale;
  sources: Files;
}) {
  const { resolvedTheme } = useTheme();
  const component = new URLSearchParams(location.search).get("component");
  const original =
    component && Object.hasOwn(sources, component) ? sources[component] : null;
  const [state, setState] = useState<{
    id: TemplateId;
    files: Files;
    revision: number;
  }>(() => {
    const hash = location.hash.startsWith("#code=")
      ? location.hash.slice(6)
      : "";
    try {
      const shared =
        hash.length > 0 && hash.length <= shareLimit
          ? readDraft(decodeURIComponent(hash), shareLimit)
          : null;
      let source = original;
      if (original) {
        try {
          source =
            localStorage.getItem("component-draft:" + component) ?? original;
        } catch {}
      }
      const draft =
        shared ??
        (source !== null
          ? { id: "react-ts" as const, files: { "/App.tsx": source } }
          : readDraft(localStorage.getItem(draftKey) ?? ""));
      if (draft) return { ...draft, revision: 0 };
    } catch {}
    return { id: "react-ts", files: templates["react-ts"].files, revision: 0 };
  });
  const [autorun, setAutorun] = useState(true);

  const choose = (id: TemplateId) =>
    setState((current) => ({
      id,
      files: templates[id].files,
      revision: current.revision + 1,
    }));
  const fa = locale === "fa";
  return (
    <>
      <div className="actions">
        <label className="button">
          {fa ? "الگو" : "Template"}{" "}
          <select
            value={state.id}
            onChange={(event) => choose(event.target.value as TemplateId)}
          >
            <option value="react-ts">React + TypeScript</option>
            <option value="react">React</option>
            <option value="static">HTML / CSS / JS</option>
            <option value="typescript">TypeScript</option>
            <option value="tailwind">Tailwind CSS</option>
          </select>
        </label>
        <label className="button">
          <input
            type="checkbox"
            checked={autorun}
            onChange={(event) => setAutorun(event.target.checked)}
          />
          {fa ? "اجرای خودکار" : "Auto-run"}
        </label>
      </div>
      <SandpackProvider
        key={state.revision}
        template={templates[state.id].template}
        files={state.files}
        theme={resolvedTheme === "light" ? "light" : "dark"}
        options={{
          autoReload: autorun,
          autorun,
          visibleFiles: Object.keys(state.files),
        }}
      >
        <Workbench
          storageKey={original ? draftKey + ":" + component : draftKey}
          id={state.id}
          locale={locale}
          reset={() =>
            original && state.id === "react-ts"
              ? setState({
                  ...state,
                  files: { "/App.tsx": original },
                  revision: state.revision + 1,
                })
              : choose(state.id)
          }
        />
      </SandpackProvider>
    </>
  );
}
