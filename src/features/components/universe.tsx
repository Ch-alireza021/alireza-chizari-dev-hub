"use client";
import { useState, useEffect } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { href, type Locale } from "../portfolio/content";
const Editor = dynamic(() => import("./live-editor"), { ssr: false });
export type Item = {
  category: string;
  author: string;
  slug: string;
  tags: string;
  batch: number;
  offset: number;
};
export type Index = { license: string; sha: string; items: Item[] };
export const names: Record<string, string> = {
  Buttons: "دکمه‌ها",
  Cards: "کارت‌ها",
  Checkboxes: "چک‌باکس",
  Forms: "فرم‌ها",
  Inputs: "ورودی‌ها",
  Notifications: "اعلان‌ها",
  Patterns: "پس‌زمینه‌ها",
  "Radio-buttons": "دکمه‌های رادیویی",
  "Toggle-switches": "کلیدها",
  Tooltips: "راهنما",
  loaders: "لودرها",
};
const keyOf = (i: Item) => i.author + "/" + i.slug;
export const translated: Record<string, string> = {
  "Galahhad/strong-squid-82": "کلید حالت روز/شب",
  "timlmit/average-fish-52": "لودر چرخشی",
};
const publicId = (i: Item) => i.slug + "-" + (i.batch * 48 + i.offset + 1);
const cache = new Map<string, Promise<string[]>>();
async function read(url: string) {
  const response = await fetch(url);
  if (!response.ok) throw Error("Unavailable");
  return response.json();
}
function Frame({
  stylesheet,
  code,
  title,
  small = false,
}: {
  code: string;
  title: string;
  small?: boolean;
  stylesheet?: string;
}) {
  const thumbnailStyles: Record<string, string> = {
    "Galahhad/strong-squid-82":
      ".theme-switch{transform:scaleX(-1);--container-light-bg:#28c7cb;--sun-bg:#edffff;--back-clouds-color:#8ce4e6;filter:drop-shadow(0 6px 6px #169ba94d)}.theme-switch__sun-moon-container:after{content:'☀';display:grid;place-items:center;position:absolute;inset:0;color:#08b1b8;font:42px system-ui}",
    "timlmit/average-fish-52":
      ".lds-spinner div:after{background:#1eeaff;border-radius:10px;box-shadow:0 0 7px #20c9ff}.lds-spinner div:nth-child(n+2):nth-child(-n+7):after{background:#b572ff;box-shadow:0 0 7px #c46aff}",
  };
  const doc =
    `<!doctype html><meta charset="utf-8"><meta http-equiv="Content-Security-Policy" content="default-src 'none';style-src 'unsafe-inline' ${stylesheet ?? ""};img-src data:;form-action 'none';base-uri 'none'"><style>body{display:grid;place-items:center;min-height:100vh;margin:0;font:16px system-ui}*{box-sizing:border-box}</style>` +
    (stylesheet ? '<link rel="stylesheet" href="' + stylesheet + '">' : "") +
    code +
    (small && thumbnailStyles[title]
      ? "<style>" + thumbnailStyles[title] + "</style>"
      : "");
  return (
    <iframe
      sandbox=""
      referrerPolicy="no-referrer"
      title={title}
      srcDoc={doc}
      style={{
        width: small ? "140%" : "100%",
        height: small ? 385 : 510,
        transform: small ? "scale(.71)" : undefined,
        border: 0,
        background: "#e9e9ef",
      }}
    />
  );
}
export function Example({
  children,
  item,
  index,
  fa,
  detail,
  path,
}: {
  children?: React.ReactNode;
  item: Item;
  index: Index;
  fa: boolean;
  detail: boolean;
  path: string;
}) {
  const [source, set] = useState("");
  const [failed, fail] = useState(false);
  const id = keyOf(item);
  useEffect(() => {
    let active = true;
    const url = "/uiverse/" + index.sha + "/" + item.batch + ".json";
    const promise = cache.get(url) ?? read(url);
    cache.set(url, promise);
    promise
      .then((files: string[]) => {
        if (active) set(files[item.offset]);
      })
      .catch(() => {
        cache.delete(url);
        if (active) fail(true);
      });
    return () => {
      active = false;
    };
  }, [index, item]);
  if (failed) return <p>{fa ? "خطا در دریافت نمونه" : "Sample unavailable"}</p>;
  const stylesheet =
    source && !/<style\b/i.test(source)
      ? location.origin + "/uiverse/" + index.sha + "/tailwind.css"
      : undefined;
  if (detail)
    return source ? (
      <Studio
        {...{ source, id, item, fa, stylesheet, license: index.license }}
      />
    ) : (
      <p>…</p>
    );
  return (
    <article className="panel library-item" data-demo={item.slug}>
      <div className="sample" dir="ltr" inert aria-hidden="true">
        {source && (
          <Frame code={source} title={id} stylesheet={stylesheet} small />
        )}
      </div>
      <div className="library-caption">
        <div>
          <h2>
            <Link href={path + "=" + publicId(item)}>
              {fa ? (translated[id] ?? item.slug) : item.slug}
            </Link>
          </h2>
        </div>
        <small dir="ltr">{stylesheet ? "Tailwind" : "HTML/CSS"}</small>
        {children}
      </div>
    </article>
  );
}
function Studio({
  stylesheet,
  source,
  id,
  fa,
  license,
  item,
}: {
  source: string;
  stylesheet?: string;
  id: string;
  fa: boolean;
  license: string;
  item: Item;
}) {
  const [code, set] = useState(source);
  const [live, run] = useState(source);
  const [dark, toggle] = useState(false);
  const [status, notify] = useState("");
  const [revision, reset] = useState(0);
  useEffect(() => {
    const t = setTimeout(() => run(code), 250);
    return () => clearTimeout(t);
  }, [code]);
  const output =
    "<!-- https://uiverse.io/" + id + "\n" + license + "\n-->\n" + code;
  return (
    <>
      <div className="actions my-4">
        <strong dir="ltr">{item.slug}</strong>
        <button
          className="button primary"
          onClick={async () => {
            try {
              await navigator.clipboard.writeText(output);
              notify(fa ? "کپی شد" : "Copied");
            } catch {
              notify(fa ? "کپی ممکن نبود" : "Clipboard unavailable");
            }
          }}
        >
          {fa ? "کپی کد" : "Copy code"}
        </button>
        <a
          className="button"
          download={item.slug + ".html"}
          href={
            "data:text/plain;charset=utf-8," +
            encodeURIComponent(output.toWellFormed())
          }
        >
          {fa ? "دانلود" : "Download"}
        </a>
        <button
          className="button"
          onClick={() => {
            set(source);
            reset(revision + 1);
            notify("");
          }}
        >
          {fa ? "بازنشانی" : "Reset"}
        </button>
        <button className="button" onClick={() => toggle(!dark)}>
          {fa ? "تغییر پس‌زمینه" : "Background"}
        </button>
        <span role="status">{status}</span>
      </div>
      {stylesheet && (
        <p className="muted mb-3">
          {fa
            ? "این نمونه به Tailwind CSS نیاز دارد."
            : "This example requires Tailwind CSS."}
        </p>
      )}
      <div className="studio-grid">
        <div dir="ltr" className="panel studio-code">
          <div className="code-body">
            <Editor
              key={revision}
              code={code}
              filePath="/index.html"
              onChange={(v) => {
                set(v);
                notify("");
              }}
            />
          </div>
        </div>
        <div
          className="panel studio-preview"
          style={{ background: dark ? "#12121c" : "#e9e9ef" }}
        >
          <Frame
            stylesheet={stylesheet}
            code={
              "<style>body{background:" +
              (dark ? "#12121c" : "#e9e9ef") +
              "}</style>" +
              live
            }
            title={id}
          />
        </div>
      </div>
    </>
  );
}
export function useArchive() {
  const [index, set] = useState<Index>();
  const [error, fail] = useState(false);
  useEffect(() => {
    read("/uiverse/index.json")
      .then(set)
      .catch(() => fail(true));
  }, []);
  return { index, error };
}
export function Credits({
  index,
  active,
  fa,
}: {
  index: Index;
  active?: Item;
  fa: boolean;
}) {
  return (
    <details className="my-5" dir="ltr">
      <summary dir={fa ? "rtl" : "ltr"}>
        {fa ? "مجوزها و منابع" : "Licenses and credits"}
      </summary>
      <a
        className="library-back"
        href={
          active
            ? "https://uiverse.io/" + keyOf(active)
            : "https://github.com/uiverse-io/galaxy"
        }
        target="_blank"
        rel="noreferrer"
      >
        {active ? keyOf(active) : "Uiverse.io"} ↗
      </a>
      <pre className="whitespace-pre-wrap">{index.license}</pre>
    </details>
  );
}
export function Universe({
  locale,
  index,
  selected,
}: {
  locale: Locale;
  index: Index;
  selected: string;
}) {
  const fa = locale === "fa",
    path = href(locale, "components");
  const active = index.items.find(
    (i) => keyOf(i) === selected || publicId(i) === selected,
  );
  return (
    <>
      <Link className="button" href={path}>
        {fa ? "بازگشت به گالری" : "Back to gallery"}
      </Link>
      {active ? (
        <Example
          key={selected}
          item={active}
          index={index}
          detail
          fa={fa}
          path={path}
        />
      ) : (
        <p>404</p>
      )}
      <Credits index={index} active={active} fa={fa} />
    </>
  );
}
