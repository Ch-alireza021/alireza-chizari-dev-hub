import { Resume } from "@/features/portfolio/resume";
import type { Metadata } from "next";
import Link from "next/link";
import { hasLocale } from "next-intl";
import { notFound } from "next/navigation";
import {
  articles,
  copy,
  href,
  locales,
  profile,
  projects,
  routes,
} from "@/features/portfolio/content";
import { Catalog } from "@/features/portfolio/catalog";
import { components } from "@/features/components/registry";
import { ComponentDetail } from "@/features/components/detail";
import { componentSource } from "@/features/components/source";
import { Editor } from "@/features/playground/load-editor";
import ArticleEn from "@/features/blog/maintainable-frontends.en.mdx";
import ArticleFa from "@/features/blog/maintainable-frontends.fa.mdx";

type Props = PageProps<"/[locale]/[...path]">;

export function generateStaticParams() {
  const paths = [
    ...routes.slice(1).map((route) => [route]),
    ...projects.map((item) => ["projects", item.id]),
    ...components.map((item) => ["components", item.id]),
    ...articles.map((item) => ["blog", item.id]),
  ];
  return locales.flatMap((locale) => paths.map((path) => ({ locale, path })));
}

function findPage(locale: string, path: string[]) {
  if (!hasLocale(locales, locale) || path.length > 2) notFound();
  const [kind, id] = path;
  const t = copy[locale];
  const index = routes.findIndex((route) => route === kind);
  if (index <= 0) notFound();
  const project =
    kind === "projects" && id
      ? projects.find((item) => item.id === id)
      : undefined;
  const component =
    kind === "components" && id
      ? components.find((item) => item.id === id)
      : undefined;
  const article =
    kind === "blog" && id ? articles.find((item) => item.id === id) : undefined;
  if (id && !project && !component && !article) notFound();
  return {
    kind,
    project,
    component,
    article,
    title:
      project?.name[locale] ??
      component?.name[locale] ??
      article?.name[locale] ??
      (kind === "about" ? t.aboutTitle : t.nav[index]),
  };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, path } = await params;
  if (!hasLocale(locales, locale)) notFound();
  const { title, kind } = findPage(locale, path);
  const route = path.join("/");
  return {
    title,
    description: kind === "about" ? copy[locale].aboutDescription : undefined,
    alternates: {
      canonical: href(locale, route),
      languages: { en: href("en", route), fa: href("fa", route) },
    },
    openGraph: {
      title,
      type: "website",
      locale: locale === "fa" ? "fa_IR" : "en_US",
      url: href(locale, route),
    },
  };
}

export default async function Page({ params }: Props) {
  const { locale, path } = await params;
  const { kind, project, component, article, title } = findPage(locale, path);
  if (!hasLocale(locales, locale)) notFound();
  const t = copy[locale];
  const fa = locale === "fa";
  let content: React.ReactNode;

  if (project) {
    const related = {
      "developer-hub": "",
      "browser-playground": "playground",
      "chizari-ui": "components",
    }[project.id];
    content = (
      <div className="prose">
        <p>{project.description[locale]}</p>
        <h2>{fa ? "معماری" : "Architecture"}</h2>
        <p>
          {fa
            ? "صفحه‌ها در App Router ساخته می‌شوند. داده‌های پروژه در فایل‌های محلی نگهداری می‌شوند و تعامل‌ها در مرورگر اجرا می‌شوند."
            : "App Router renders the pages. Local files supply project content, and interactive features run in the browser."}
        </p>
        <div className="tags">
          {project.stack.map((item) => (
            <span key={item}>{item}</span>
          ))}
        </div>
        <p>
          <Link className="button primary" href={href(locale, related)}>
            {fa ? "مشاهدهٔ پروژه" : "View project"}
          </Link>
        </p>
      </div>
    );
  } else if (component) {
    content = (
      <ComponentDetail
        key={component.id}
        id={component.id}
        source={await componentSource(component.id)}
        locale={locale}
      />
    );
  } else if (article) {
    content = (
      <div className="prose">
        <p className="muted">{article.description[locale]}</p>
        {fa ? <ArticleFa /> : <ArticleEn />}
      </div>
    );
  } else if (kind === "components") {
    return (
      <section className="showcase">
        <div className="showcase-intro">
          <div>
            <h1>
              {fa ? (
                <>
                  کتابخانه <span>کامپوننت‌ها</span>
                </>
              ) : (
                <>
                  Component <span>library</span>
                </>
              )}
            </h1>
            <p>
              {fa
                ? "کامپوننت‌ها را جستجو کنید، کد را تغییر دهید و نتیجه را زنده ببینید."
                : t.componentDescription}
            </p>
          </div>
          <div className="code-stack" aria-hidden="true" />
        </div>
        <Catalog locale={locale} kind="components" />
      </section>
    );
  } else if (kind === "projects") {
    content = (
      <>
        <p className="muted">{t.projectDescription}</p>
        <Catalog locale={locale} kind={kind} />
      </>
    );
  } else if (kind === "playground") {
    const sources = Object.fromEntries(
      await Promise.all(
        components.map(
          async ({ id }) => [id, await componentSource(id)] as const,
        ),
      ),
    );
    content = (
      <>
        <p className="muted">{t.playgroundDescription}</p>
        <Editor locale={locale} sources={sources} />
      </>
    );
  } else if (kind === "blog") {
    content = (
      <>
        <p className="muted">{t.blogDescription}</p>
        {articles.map((item) => (
          <Link
            className="panel article"
            key={item.id}
            href={href(locale, "blog/" + item.id)}
          >
            <div>
              <h2>{item.name[locale]}</h2>
              <p>{item.description[locale]}</p>
            </div>
          </Link>
        ))}
      </>
    );
  } else if (kind === "about") {
    return <Resume locale={locale} />;
  } else {
    const links = [
      [profile.email && "mailto:" + profile.email, fa ? "ایمیل" : "Email"],
      [profile.github, "GitHub"],
      [profile.linkedin, "LinkedIn"],
    ];
    content = (
      <>
        <p className="muted">
          {links.some(([url]) => url) ? t.contact : t.noContact}
        </p>
        <div className="actions">
          {links.map(
            ([url, label]) =>
              url && (
                <a className="button" key={label} href={url}>
                  {label}
                </a>
              ),
          )}
        </div>
      </>
    );
  }
  return (
    <section className="page">
      {component && (
        <Link className="library-back" href={href(locale, "components")}>
          {fa ? "→ بازگشت به کتابخانه" : "← Component library"}
        </Link>
      )}
      <h1>{title}</h1>
      {content}
    </section>
  );
}
