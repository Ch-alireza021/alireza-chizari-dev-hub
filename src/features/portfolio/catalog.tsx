"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowUpRight, Braces, CodeXml, Layers3 } from "lucide-react";
import { copy, href, projects, type Locale } from "./content";
import { components } from "@/features/components/registry";

export function Catalog({
  locale,
  kind,
}: {
  locale: Locale;
  kind: "projects" | "components";
}) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("");
  const [technology, setTechnology] = useState("");
  const items = kind === "projects" ? projects : components;
  const categories = [...new Set(items.map((item) => item.category))];
  const technologies = [...new Set(projects.flatMap((item) => item.stack))];
  const results = items.filter((item) => {
    const text = [
      item.name[locale],
      item.category,
      ...("stack" in item ? [...item.stack, item.description[locale]] : []),
    ].join(" ");
    return (
      text.toLocaleLowerCase().includes(query.trim().toLocaleLowerCase()) &&
      (!category || category === item.category) &&
      (!technology || ("stack" in item && item.stack.includes(technology)))
    );
  });
  const t = copy[locale];
  const categoryLabel = locale === "fa" ? "دسته‌بندی" : "Category";
  const stackLabel = locale === "fa" ? "فناوری" : "Technology";
  return (
    <>
      <div className="filters">
        <input
          type="search"
          aria-label={t.search}
          placeholder={t.search}
          value={query}
          onChange={(event) => setQuery(event.target.value)}
        />
        <select
          aria-label={categoryLabel}
          value={category}
          onChange={(event) => setCategory(event.target.value)}
        >
          <option value="">
            {categoryLabel} · {t.all}
          </option>
          {categories.map((item) => (
            <option key={item}>{item}</option>
          ))}
        </select>
        {kind === "projects" && (
          <select
            aria-label={stackLabel}
            value={technology}
            onChange={(event) => setTechnology(event.target.value)}
          >
            <option value="">
              {stackLabel} · {t.all}
            </option>
            {technologies.map((item) => (
              <option key={item}>{item}</option>
            ))}
          </select>
        )}
      </div>
      <div className="cards">
        {results.map((item, index) => (
          <Link
            className="panel project"
            key={item.id}
            href={href(locale, kind + "/" + item.id)}
          >
            <div className={"project-art art-" + (index % 3)}>
              {kind === "components" ? (
                <Braces />
              ) : index === 0 ? (
                <Layers3 />
              ) : (
                <CodeXml />
              )}
            </div>
            <h3>
              {item.name[locale]}{" "}
              <ArrowUpRight size={13} style={{ display: "inline" }} />
            </h3>
            {"description" in item && <p>{item.description[locale]}</p>}
            <div className="tags">
              <span>{item.category}</span>
              {"stack" in item &&
                item.stack.map((stack) => <span key={stack}>{stack}</span>)}
            </div>
          </Link>
        ))}
      </div>
      {!results.length && (
        <p role="status" className="muted">
          {t.empty}
        </p>
      )}
    </>
  );
}
