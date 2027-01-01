"use client";
import { useState } from "react";
import Link from "next/link";
import { Blocks, TerminalSquare } from "lucide-react";
import { categories, components } from "../components/registry";
import { ComponentDetail } from "../components/detail";
import { href, type Locale } from "../portfolio/content";
import { Editor } from "./editor";
import { readDraft, type Files } from "./templates";

export default function Workspace({
  locale,
  sources,
}: {
  locale: Locale;
  sources: Files;
}) {
  const fa = locale === "fa";
  const requested = new URLSearchParams(location.search).get("component");
  const [id, select] = useState<string>(
    () => components.find((c) => c.id === requested)?.id ?? components[0].id,
  );
  const [free, setFree] = useState(() => {
    if (location.hash.startsWith("#code=")) return true;
    if (requested) return false;
    try {
      return Boolean(
        readDraft(localStorage.getItem("chizari-playground-v1") ?? ""),
      );
    } catch {
      return false;
    }
  });
  const index = components.findIndex((c) => c.id === id);
  const page = Math.floor(index / 5);
  const pages = Math.ceil(components.length / 5);
  return (
    <>
      <div className="panel flex flex-wrap items-center gap-3 p-4">
        <Blocks size={22} color="var(--accent)" />
        <strong>
          {fa ? "نمونه‌های آماده" : "Ready-made components"} ·{" "}
          {components.length.toLocaleString(locale)}
        </strong>
        <select
          aria-label={fa ? "انتخاب کامپوننت" : "Choose component"}
          className="button grow"
          value={free ? "" : id}
          onChange={(event) => {
            select(event.target.value);
            setFree(false);
          }}
        >
          <option value="" disabled>
            {fa ? "انتخاب کامپوننت" : "Choose component"}
          </option>
          {Object.entries(categories).map(([key, title]) => (
            <optgroup key={key} label={title[locale]}>
              {components
                .filter((c) => c.category === key)
                .map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name[locale]}
                  </option>
                ))}
            </optgroup>
          ))}
        </select>
        <Link className="button" href={href(locale, "components")}>
          {fa ? "نمایش گالری" : "Browse gallery"}
        </Link>
        <Link className="button" href={href(locale, "components") + "?html"}>
          HTML / CSS
        </Link>
        <button
          className={"button " + (free ? "primary" : "")}
          aria-pressed={free}
          onClick={() => setFree(!free)}
        >
          <TerminalSquare size={16} />
          {fa ? "ویرایشگر آزاد" : "Free editor"}
        </button>
      </div>
      {free ? (
        <Editor locale={locale} sources={sources} />
      ) : (
        <>
          <div className="actions mt-5">
            <button
              className="button"
              disabled={!page}
              onClick={() => select(components[(page - 1) * 5].id)}
            >
              {fa ? "قبلی" : "Prev"}
            </button>
            {components.slice(page * 5, page * 5 + 5).map((c) => (
              <button
                key={c.id}
                className={"button " + (id === c.id ? "primary" : "")}
                aria-pressed={id === c.id}
                onClick={() => select(c.id)}
              >
                {c.name[locale]}
              </button>
            ))}
            <button
              className="button"
              disabled={page + 1 === pages}
              onClick={() => select(components[(page + 1) * 5].id)}
            >
              {fa ? "بعدی" : "Next"}
            </button>
            <small>
              {(page + 1).toLocaleString(locale)} {fa ? "از" : "of"}{" "}
              {pages.toLocaleString(locale)}
            </small>
          </div>
          <ComponentDetail
            key={id}
            embedded
            locale={locale}
            id={id}
            source={sources[id]}
          />
        </>
      )}
    </>
  );
}
