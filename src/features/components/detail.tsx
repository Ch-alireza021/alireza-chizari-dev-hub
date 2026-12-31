"use client";
import Link from "next/link";
import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import {
  Copy,
  Download,
  RotateCcw,
  Smartphone,
  Sun,
  Moon,
  CodeXml,
  ExternalLink,
} from "lucide-react";
import { href, type Locale } from "@/features/portfolio/content";
import { components } from "./registry";
import "./library.css";
const LiveEditor = dynamic(() => import("./live-editor"), { ssr: false });
function previewDocument(code: string, dark: boolean) {
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'unsafe-eval' ${location.origin}/component-runtime.js; style-src 'unsafe-inline'; img-src data:; form-action 'none'; base-uri 'none'"><style>
body{font:16px/1.55 system-ui;display:grid;min-height:100vh;margin:0;color:${dark ? "#f8f4ff" : "#161225"};color-scheme:${dark ? "dark" : "light"}}
#root{align-self:center;min-width:0;padding:16px}button{background:none;border:0;color:inherit;font:inherit;cursor:pointer}pre{white-space:pre-wrap;overflow-wrap:anywhere;padding:16px;color:${dark ? "#ffabab" : "#b01039"}}
</style></head><body data-code="${encodeURIComponent(code.toWellFormed())}"><div id="root"></div><script src="/component-runtime.js"></script></body></html>`;
}
export function ComponentDetail({
  id,
  locale,
  source,
  embedded = false,
}: {
  id: string;
  locale: Locale;
  source: string;
  embedded?: boolean;
}) {
  const fa = locale === "fa";
  const [tab, setTab] = useState(0);
  const [dark, setDark] = useState(true);
  const [compact, setCompact] = useState(false);
  const [status, setStatus] = useState("");
  const [code, setCode] = useState(source);
  const [running, run] = useState(source);
  const [revision, reset] = useState(0);
  const key = "component-draft:" + id;
  useEffect(() => {
    const timer = setTimeout(() => {
      try {
        const draft = localStorage.getItem(key);
        if (draft !== null) setCode(draft);
      } catch {}
    }, 0);
    return () => clearTimeout(timer);
  }, [key]);
  useEffect(() => {
    const timer = setTimeout(() => run(code), 350);
    return () => clearTimeout(timer);
  }, [code]);
  function edit(value: string) {
    setCode(value);
    setStatus("");
    try {
      if (value === source) localStorage.removeItem(key);
      else localStorage.setItem(key, value);
    } catch {
      setStatus(fa ? "ذخیره در دسترس نیست" : "Storage unavailable");
    }
  }
  const component = components.find((c) => c.id === id);
  if (!component) return null;
  const Preview = component.preview;
  const labels = fa
    ? ["ویرایش زنده", "کد", "نحوهٔ استفاده", "مستندات"]
    : ["Live editor", "Source", "Usage", "Documentation"];
  return (
    <>
      <div className="studio-tabs">
        {labels.map((label, i) => (
          <button key={i} aria-pressed={tab === i} onClick={() => setTab(i)}>
            {label}
          </button>
        ))}
        {!embedded && (
          <Link href={href(locale, "playground") + "?component=" + id}>
            {fa ? "محیط کدنویسی" : "Open in playground"}{" "}
            <ExternalLink size={15} />
          </Link>
        )}
      </div>
      {tab < 2 ? (
        <div className={tab === 0 ? "studio-grid" : ""}>
          <section className="panel studio-code">
            <div className="studio-bar">
              <span dir="ltr">
                <CodeXml size={17} />
                {id}.tsx
              </span>
              <div>
                <button
                  onClick={async () => {
                    try {
                      await navigator.clipboard.writeText(code);
                      setStatus(fa ? "کپی شد" : "Copied");
                    } catch {
                      setStatus(fa ? "کپی ممکن نبود" : "Clipboard unavailable");
                    }
                  }}
                >
                  <Copy size={15} />
                  {fa ? "کپی کد" : "Copy code"}
                </button>
                <a
                  title={fa ? "دانلود" : "Download"}
                  aria-label={fa ? "دانلود" : "Download"}
                  download={id + ".tsx"}
                  href={
                    "data:text/plain;charset=utf-8," +
                    encodeURIComponent(code.toWellFormed())
                  }
                >
                  <Download size={16} />
                </a>
                <button
                  title={fa ? "بازنشانی" : "Reset"}
                  aria-label={fa ? "بازنشانی" : "Reset"}
                  onClick={() => {
                    edit(source);
                    run(source);
                    reset(revision + 1);
                  }}
                >
                  <RotateCcw size={16} />
                </button>
              </div>
            </div>
            <div dir="ltr" className="code-body">
              {tab === 0 ? (
                <LiveEditor key={revision} code={code} onChange={edit} />
              ) : (
                <pre>{code}</pre>
              )}
            </div>
            <div role="status" className="studio-note">
              {status ||
                (code === source
                  ? "React · TypeScript"
                  : fa
                    ? "پیش‌نویس محلی"
                    : "Local draft")}
            </div>
          </section>
          {tab === 0 && (
            <section className="panel studio-preview">
              <div className="studio-bar">
                <span>
                  <i />
                  {fa ? "پیش‌نمایش زنده" : "Live preview"}
                </span>
                <div>
                  <button
                    aria-pressed={compact}
                    aria-label={fa ? "نمای موبایل" : "Mobile preview"}
                    title={fa ? "نمای موبایل" : "Mobile preview"}
                    onClick={() => setCompact(!compact)}
                  >
                    <Smartphone size={17} />
                  </button>
                  <button
                    aria-label={
                      fa ? "تغییر پوستهٔ پیش‌نمایش" : "Toggle preview theme"
                    }
                    title={
                      fa ? "تغییر پوستهٔ پیش‌نمایش" : "Toggle preview theme"
                    }
                    onClick={() => setDark(!dark)}
                  >
                    {dark ? <Sun size={18} /> : <Moon size={18} />}
                  </button>
                </div>
              </div>
              <div className="studio-stage" dir="ltr">
                <div
                  data-preview=""
                  key={revision}
                  className={dark ? "preview-dark" : "preview-light"}
                  style={{
                    maxWidth: compact ? 360 : undefined,
                    colorScheme: dark ? "dark" : "light",
                  }}
                >
                  {running === source ? (
                    <div className="original">
                      <Preview />
                    </div>
                  ) : (
                    <iframe
                      sandbox="allow-scripts"
                      title={fa ? "نتیجه" : "Result"}
                      srcDoc={previewDocument(running, dark)}
                    />
                  )}
                </div>
              </div>
            </section>
          )}
        </div>
      ) : (
        <div className="panel preview">
          {tab === 2 ? (
            <>
              <p>
                {fa
                  ? "فایل TSX را دانلود کنید و خروجی پیش‌فرض را در پروژهٔ React خود وارد کنید."
                  : "Download the TSX file and import its default export in your React project."}
              </p>
              <pre dir="ltr">
                {"import " +
                  component.usage.split(" ")[0].slice(1) +
                  ' from "./' +
                  id +
                  '";\n\n' +
                  component.usage}
              </pre>
            </>
          ) : (
            <>
              <h2>Props</h2>
              <dl dir="ltr">
                {Object.entries(component.props).map(([name, value]) => (
                  <div key={name}>
                    <dt>
                      <code>{name}</code>
                    </dt>
                    <dd>{value}</dd>
                  </div>
                ))}
              </dl>
              <p>
                {fa
                  ? "پیش‌نمایش زنده فقط از React پشتیبانی می‌کند."
                  : "The live preview supports React imports only."}
              </p>
            </>
          )}
        </div>
      )}
    </>
  );
}
