"use client";
import Link from "next/link";
import { useEffect, useState, useRef, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import {
  Universe,
  Example,
  Credits,
  useArchive,
  translated,
  names,
  type Index,
  type Item,
} from "./universe";
import {
  Search,
  Bookmark,
  Layers,
  LayoutGrid,
  MousePointer2,
  TextCursorInput,
  CreditCard,
  LoaderCircle,
  ToggleRight,
  ImageIcon,
  ClipboardList,
  Menu,
  Box,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { copy, href, type Locale } from "@/features/portfolio/content";
import { categories, components } from "./registry";
import "./library.css";
import "./showcase.css";
function normalize(text: string) {
  return text
    .toLowerCase()
    .replace(/ي/g, "ی")
    .replace(/ك/g, "ک")
    .replace(/[\s‌-]/g, "");
}
export function Gallery({ locale }: { locale: Locale }) {
  return (
    <Suspense fallback={<p>…</p>}>
      <Collections locale={locale} />
    </Suspense>
  );
}
function Collections({ locale }: { locale: Locale }) {
  const params = useSearchParams();
  const { index, error } = useArchive();
  const selected = params.get("html") ?? params.get("uiverse");
  const mode =
    selected !== null ? "html" : params.has("react") ? "react" : "all";
  const fa = locale === "fa",
    path = href(locale, "components");
  return (
    <>
      <div className="gallery-layout">
        <div className="tech-tabs">
          {(["all", "react", "html"] as const).map((key) => (
            <Link
              aria-current={key === mode ? "page" : undefined}
              key={key}
              href={path + (key === "all" ? "" : "?" + key)}
            >
              {key === "all"
                ? copy[locale].all
                : key === "react"
                  ? "React"
                  : "HTML / CSS"}
            </Link>
          ))}
        </div>
        {error && (
          <p role="alert">
            {fa ? "بارگذاری آرشیو HTML ممکن نشد." : "HTML archive unavailable."}
          </p>
        )}
        {selected && index ? (
          <Universe locale={locale} selected={selected} index={index} />
        ) : !index && !error && mode !== "react" ? (
          <p>…</p>
        ) : (
          <>
            <LocalGallery
              key={mode}
              locale={locale}
              index={mode === "react" ? undefined : index}
              htmlOnly={mode === "html"}
            />
          </>
        )}
      </div>
      {index && !selected && mode !== "react" && (
        <Credits index={index} fa={fa} />
      )}
    </>
  );
}
const featured = [
  "Galahhad/strong-squid-82",
  "neon-search",
  "shine-button",
  "like-button",
  "glass-email",
  "timlmit/average-fish-52",
];
const icons: Record<string, typeof Box> = {
  buttons: MousePointer2,
  inputs: TextCursorInput,
  cards: CreditCard,
  loaders: LoaderCircle,
  switches: ToggleRight,
  patterns: ImageIcon,
  forms: ClipboardList,
  navigation: Menu,
};
const aliases: Record<string, string> = {
  "Toggle-switches": "switches",
  Notifications: "feedback",
};
const group = (item: Item) =>
  aliases[item.category] ?? item.category.toLowerCase();
function LocalGallery({
  locale,
  index,
  htmlOnly,
}: {
  locale: Locale;
  index?: Index;
  htmlOnly: boolean;
}) {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("");
  const [saved, setSaved] = useState<string[]>([]);
  const [onlySaved, toggle] = useState(false);
  const [size, resize] = useState(12);
  const [page, setPage] = useState(1);
  const [sort, order] = useState("featured");
  const field = useRef<HTMLInputElement>(null);
  useEffect(() => {
    function focus(e: KeyboardEvent) {
      if ((e.ctrlKey || e.metaKey) && e.code === "KeyK") {
        e.preventDefault();
        field.current?.focus();
      }
    }
    document.addEventListener("keydown", focus);
    return () => document.removeEventListener("keydown", focus);
  }, []);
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
  const labels: Record<string, { fa: string; en: string }> = { ...categories };
  const archive = (index?.items ?? []).map((item) => {
    const category = group(item);
    labels[category] ??= {
      fa: names[item.category] ?? item.category,
      en: item.category.replaceAll("-", " "),
    };
    return {
      id: item.author + "/" + item.slug,
      category,
      name: {
        fa: translated[item.author + "/" + item.slug] ?? item.slug,
        en: item.slug,
      },
      item,
    };
  });
  const all: Array<(typeof archive)[number] | (typeof components)[number]> = [
    ...archive,
  ];
  if (!htmlOnly) components.forEach((c, i) => all.splice(i * 2, 0, c));
  const query = normalize(search);
  const matches = all.filter(
    (row) =>
      (!onlySaved || saved.includes(row.id)) &&
      (!filter || filter === row.category) &&
      (!query ||
        [
          row.id,
          ...Object.values(row.name),
          ...Object.values(labels[row.category]),
          ...("item" in row
            ? [row.item.tags, row.item.category, names[row.item.category] ?? ""]
            : []),
        ].some((s) => normalize(s).includes(query))),
  );
  const format = (n: number) => n.toLocaleString(locale);
  const counts: Record<string, number> = {};
  for (const row of all) counts[row.category] = (counts[row.category] ?? 0) + 1;
  const groups = [
    ...new Set([...Object.keys(icons), ...Object.keys(labels)]),
  ].filter((k) => counts[k]);
  if (sort === "name")
    matches.sort((a, b) =>
      a.name[locale].localeCompare(b.name[locale], locale),
    );
  else if (sort === "reverse") matches.reverse();
  else
    matches.sort(
      (a, b) =>
        (featured.indexOf(b.id) + 1 ? 100 - featured.indexOf(b.id) : 0) -
        (featured.indexOf(a.id) + 1 ? 100 - featured.indexOf(a.id) : 0),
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
        {fa ? <ChevronRight size={17} /> : <ChevronLeft size={17} />}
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
        {fa ? <ChevronLeft size={17} /> : <ChevronRight size={17} />}
      </button>
    </nav>
  );
  return (
    <>
      <label className="gallery-search">
        <Search size={26} />
        <input
          ref={field}
          type="search"
          aria-label={t.search}
          placeholder={fa ? "جستجو در کامپوننت‌ها..." : "Search components…"}
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setPage(1);
          }}
        />
        <kbd dir="ltr">Ctrl │ K</kbd>
      </label>
      <div className="gallery-results" ref={top}>
        <aside>
          <h2>
            <Layers />
            {fa ? "دسته‌بندی‌ها" : "Categories"}
          </h2>
          {["", "saved", ...groups].map((key) => {
            const Icon =
              key === "saved"
                ? Bookmark
                : !key
                  ? LayoutGrid
                  : (icons[key] ?? Box);
            return (
              <button
                key={key}
                aria-pressed={onlySaved ? key === "saved" : filter === key}
                onClick={() => {
                  toggle(key === "saved");
                  setFilter(key === "saved" ? "" : key);
                  setPage(1);
                }}
              >
                <Icon size={21} />
                {key === "saved"
                  ? fa
                    ? "نشان‌شده‌ها"
                    : "Bookmarks"
                  : key
                    ? labels[key][locale]
                    : t.all}
                <small>
                  {format(
                    key === "saved"
                      ? all.filter((x) => saved.includes(x.id)).length
                      : key
                        ? counts[key]
                        : all.length,
                  )}
                </small>
              </button>
            );
          })}
        </aside>
        <div className="gallery-list">
          <div className="gallery-sort">
            <span role="status">
              {format(matches.length)} {fa ? "کامپوننت" : "components"}
            </span>
            <label>
              <select
                aria-label={fa ? "مرتب‌سازی" : "Sort"}
                value={sort}
                onChange={(e) => {
                  order(e.target.value);
                  setPage(1);
                }}
              >
                <option value="featured">{fa ? "پیشنهادی" : "Featured"}</option>
                <option value="name">{fa ? "الفبایی" : "Alphabetical"}</option>
                <option value="reverse">
                  {fa ? "ترتیب معکوس" : "Reverse order"}
                </option>
              </select>
              <ChevronDown size={18} />
            </label>
          </div>
          <div className="library-grid">
            {matches.slice(start, start + size).map((row) => {
              const { id, name } = row;
              const selected = saved.includes(id);
              const save = (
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
              );
              if ("item" in row)
                return (
                  index && (
                    <Example
                      key={id}
                      index={index}
                      item={row.item}
                      detail={false}
                      path={href(locale, "components") + "?html"}
                      fa={fa}
                    >
                      {save}
                    </Example>
                  )
                );
              const Preview = row.preview;
              return (
                <article className="panel library-item" data-demo={id} key={id}>
                  <div className="sample" dir="ltr" aria-hidden="true" inert>
                    <div>
                      <Preview />
                    </div>
                  </div>
                  <div className="library-caption">
                    <div>
                      <h2>
                        <Link href={href(locale, "components/" + id)}>
                          {name[locale]}
                        </Link>
                      </h2>
                    </div>
                    <small>React</small>
                    {save}
                  </div>
                </article>
              );
            })}
          </div>
          {pager}
          <div className="page-controls">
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
                    {format(n)}
                  </option>
                ))}
              </select>
            </label>
            {pages > 1 && (
              <label>
                {fa ? "صفحه" : "Page"}{" "}
                <select value={current} onChange={(e) => go(+e.target.value)}>
                  {Array.from({ length: pages }, (_, i) => (
                    <option key={i} value={i + 1}>
                      {format(i + 1)} / {format(pages)}
                    </option>
                  ))}
                </select>
              </label>
            )}
          </div>
        </div>
      </div>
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
