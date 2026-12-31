"use client";

import Link from "next/link";
import { useState } from "react";
import { href, type Locale } from "@/features/portfolio/content";
import { components } from "./registry";

export function ComponentDetail({
  id,
  locale,
  source,
}: {
  id: string;
  locale: Locale;
  source: string;
}) {
  const [tab, setTab] = useState(0);
  const [dark, setDark] = useState(true);
  const [compact, setCompact] = useState(false);
  const [status, setStatus] = useState("");
  const fa = locale === "fa";
  const component = components.find((item) => item.id === id);
  if (!component) return null;
  const Preview = component.preview;
  const labels = fa
    ? ["پیش‌نمایش", "کد", "نحوهٔ استفاده", "مستندات"]
    : ["Preview", "Source", "Usage", "Documentation"];
  return (
    <>
      <div className="actions">
        {labels.map((label, index) => (
          <button
            key={label}
            type="button"
            className={"button " + (tab === index ? "primary" : "")}
            aria-pressed={tab === index}
            onClick={() => setTab(index)}
          >
            {label}
          </button>
        ))}
        <Link
          className="button"
          href={href(locale, "playground") + "?component=" + id}
        >
          {fa ? "اجرا در محیط کدنویسی" : "Open in playground"}
        </Link>
      </div>
      {tab === 0 && (
        <>
          <div
            className="panel preview"
            dir="ltr"
            style={{ maxWidth: compact ? 360 : undefined }}
            data-preview=""
          >
            <div
              className={"preview " + (dark ? "preview-dark" : "preview-light")}
            >
              <Preview />
            </div>
          </div>
          <div className="actions">
            <button className="button" onClick={() => setDark(!dark)}>
              {fa ? "تغییر پوستهٔ پیش‌نمایش" : "Toggle preview theme"}
            </button>
            <button className="button" onClick={() => setCompact(!compact)}>
              {fa ? "تغییر عرض" : "Toggle preview width"}
            </button>
          </div>
        </>
      )}
      {tab === 1 && (
        <div className="panel preview">
          <button
            className="button"
            onClick={async () => {
              try {
                await navigator.clipboard.writeText(source);
                setStatus(fa ? "کپی شد" : "Copied");
              } catch {
                setStatus(fa ? "کپی ممکن نبود" : "Clipboard unavailable");
              }
            }}
          >
            {fa ? "کپی کد" : "Copy code"}
          </button>
          <span role="status"> {status}</span>
          <pre dir="ltr">{source}</pre>
        </div>
      )}
      {tab === 2 && (
        <div className="panel preview">
          <p>
            {fa
              ? "فایل TSX را در پروژهٔ React خود کپی و کامپوننت را import کنید."
              : "Copy the TSX file into your React project and import the default export."}
          </p>
          <pre dir="ltr">{component.usage}</pre>
        </div>
      )}
      {tab === 3 && (
        <div className="panel preview">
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
          <p>{fa ? "وابستگی: React" : "Dependency: React"}</p>
        </div>
      )}
    </>
  );
}
