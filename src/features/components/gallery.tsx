"use client";
import Link from "next/link";
import { useEffect, useState, useRef } from "react";
import { Search, CodeXml, ArrowUpRight, Bookmark } from "lucide-react";
import { copy, href, type Locale } from "@/features/portfolio/content";
import { categories, components } from "./registry";
import "./library.css";
function normalize(text: string) {
  return text
    .toLowerCase()
    .replace(/ي/g, "ی")
    .replace(/ك/g, "ک")
    .replace(/[\s‌-]/g, "");
}
export function Gallery({ locale }: { locale: Locale }) {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("");
  const [saved, setSaved] = useState<string[]>([]);
  const [onlySaved, toggle] = useState(false);
  const [size, resize] = useState(12);
  const [page, setPage] = useState(1);
  const top = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const timer = setTimeout(() => {
      try {
        const ids = JSON.parse(
          localStorage.getItem("library-bookmarks") ?? "[]",
        );
        if (Array.isArray(ids))
          setSaved(ids.filter((id) => typeof id === "string"));
      } catch {}
    }, 0);
    return () => clearTimeout(timer);
  }, []);
  function bookmark(ids: string[]) {
    setSaved(ids);
    try {
      localStorage.setItem("library-bookmarks", JSON.stringify(ids));
    } catch {}
  }
  const t = copy[locale],
    fa = locale === "fa";
  const matches = components.filter(
    (item) =>
      (!onlySaved || saved.includes(item.id)) &&
      (!filter || filter === item.category) &&
      [
        item.id,
        ...Object.values(item.name),
        ...Object.values(categories[item.category]),
      ].some((s) => normalize(s).includes(normalize(search))),
  );
  const pages = Math.ceil(matches.length / size);
  const current = Math.min(page, pages) || 1;
  const start = (current - 1) * size;
  function go(n: number) {
    setPage(n);
    top.current?.scrollIntoView({ block: "start" });
  }
  const pager = pages > 1 && (
    <nav aria-label={fa ? "صفحه‌بندی" : "Pagination"} className="library-pages">
      <button disabled={current === 1} onClick={() => go(current - 1)}>
        {fa ? "قبلی" : "Prev"}
      </button>
      {Array.from({ length: pages }, (_, i) => {
        const n = i + 1;
        if (n > 1 && n < pages && Math.abs(n - current) > 1) {
          return n === current - 2 || n === current + 2 ? (
            <span key={i}>…</span>
          ) : null;
        }
        return (
          <button
            key={i}
            aria-current={current === i + 1 ? "page" : undefined}
            onClick={() => go(i + 1)}
          >
            {(i + 1).toLocaleString(locale)}
          </button>
        );
      })}
      <button disabled={current === pages} onClick={() => go(current + 1)}>
        {fa ? "بعدی" : "Next"}
      </button>
    </nav>
  );
  return (
    <>
      <div className="library-tools" ref={top} style={{ scrollMarginTop: 100 }}>
        <label>
          <Search size={18} />
          <input
            aria-label={t.search}
            type="search"
            placeholder={fa ? "جست‌وجو در کامپوننت‌ها…" : "Search components…"}
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
          />
        </label>
        <div className="library-filters">
          {["", ...Object.keys(categories)].map((key) => (
            <button
              key={key}
              aria-pressed={filter === key}
              onClick={() => {
                setFilter(key);
                setPage(1);
              }}
            >
              {key ? categories[key as keyof typeof categories][locale] : t.all}
            </button>
          ))}
          <button
            aria-pressed={onlySaved}
            onClick={() => {
              toggle(!onlySaved);
              setPage(1);
            }}
          >
            <Bookmark size={15} />
            {fa ? "نشان‌شده‌ها" : "Bookmarks"}
          </button>
        </div>
      </div>
      <div className="page-controls">
        <span role="status">
          {matches.length > 0 && (
            <>
              {(start + 1).toLocaleString(locale)}–
              {Math.min(start + size, matches.length).toLocaleString(locale)}{" "}
              {fa ? "از" : "of"}{" "}
            </>
          )}
          {matches.length.toLocaleString(locale)}{" "}
          {fa ? "کامپوننت" : "components"}
        </span>
        <label>
          {fa ? "در هر صفحه" : "Per page"}{" "}
          <select
            value={size}
            onChange={(e) => {
              resize(+e.target.value);
              setPage(1);
            }}
          >
            {[12, 24, 48].map((n) => (
              <option key={n} value={n}>
                {n.toLocaleString(locale)}
              </option>
            ))}
          </select>
        </label>
        {pager}
      </div>
      <div className="library-grid">
        {matches
          .slice(start, start + size)
          .map(({ id, name, category, preview: Preview }) => {
            const selected = saved.includes(id);
            return (
              <article className="panel library-item" key={id}>
                <div className="sample" dir="ltr" aria-hidden="true" inert>
                  <div>
                    <Preview />
                  </div>
                </div>
                <div className="library-caption">
                  <div>
                    <small>{categories[category][locale]}</small>
                    <h2>
                      <Link href={href(locale, "components/" + id)}>
                        {name[locale]} <ArrowUpRight size={16} />
                      </Link>
                    </h2>
                  </div>
                  <button
                    aria-label={(fa ? "انتخاب " : "Select ") + name[locale]}
                    aria-pressed={selected}
                    onClick={() =>
                      bookmark(
                        selected
                          ? saved.filter((key) => key !== id)
                          : [...saved, id],
                      )
                    }
                  >
                    <Bookmark
                      size={19}
                      fill={selected ? "currentColor" : "none"}
                    />
                  </button>
                  <CodeXml size={20} />
                </div>
              </article>
            );
          })}
      </div>
      {pager}
      {!matches.length && (
        <div className="actions">
          <p>{t.empty}</p>
          <button
            className="button"
            onClick={() => {
              setFilter("");
              setSearch("");
              setPage(1);
              toggle(false);
            }}
          >
            {fa ? "پاک کردن فیلترها" : "Clear filters"}
          </button>
        </div>
      )}
    </>
  );
}
