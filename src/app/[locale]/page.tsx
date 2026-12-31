import { HeroVisual } from "@/features/portfolio/hero-visual";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { hasLocale } from "next-intl";
import {
  ArrowDownToLine,
  ArrowUpRight,
  Braces,
  Layers3,
  TerminalSquare,
  BookOpen,
} from "lucide-react";
import {
  articles,
  copy,
  href,
  profile,
  projects,
  locales,
} from "@/features/portfolio/content";
import { Terminal } from "@/features/portfolio/terminal";

export async function generateMetadata({
  params,
}: PageProps<"/[locale]">): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(locales, locale)) notFound();
  return {
    alternates: {
      canonical: href(locale),
      languages: { en: "/en", fa: "/fa" },
    },
    openGraph: {
      type: "website",
      title: profile.name[locale],
      description: copy[locale].intro,
      url: href(locale),
      locale: locale === "fa" ? "fa_IR" : "en_US",
    },
  };
}

export default async function Home({ params }: PageProps<"/[locale]">) {
  const { locale } = await params;
  if (!hasLocale(locales, locale)) notFound();
  const t = copy[locale];
  const person = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.name.en,
    jobTitle: profile.role.en,
    sameAs: [profile.github, profile.linkedin].filter(Boolean),
  };
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(person).replace(/</g, "\\u003c"),
        }}
      />

      <section className="hero">
        <div>
          <p className="eyebrow">{profile.role[locale]}</p>
          <h1>
            {t.greeting}
            <br />
            <span>
              {profile.name[locale]}
              {locale === "en" ? "." : "،"}
            </span>
          </h1>
          <p className="intro">{t.intro}</p>
          <div className="actions">
            <Link className="button primary" href={href(locale, "projects")}>
              {t.explore}
              <ArrowUpRight size={17} />
            </Link>
            <Link className="button" href={href(locale, "playground")}>
              <TerminalSquare size={17} />
              {t.launch}
            </Link>
            {profile.resume && (
              <a className="button" href={profile.resume}>
                <ArrowDownToLine size={17} />
                CV
              </a>
            )}
          </div>
        </div>
        <HeroVisual />
      </section>
      <div className="quick-grid">
        {[
          ["projects", t.nav[2], Layers3],
          ["components", t.nav[3], Braces],
          ["playground", t.nav[4], TerminalSquare],
          ["blog", t.nav[5], BookOpen],
        ].map(([path, label, Icon]) => {
          const Glyph = Icon as typeof Layers3;
          return (
            <Link
              key={String(path)}
              href={href(locale, String(path))}
              className="panel quick"
            >
              <Glyph size={24} />
              <strong>{String(label)}</strong>
              <ArrowUpRight size={15} className="quick-arrow" />
            </Link>
          );
        })}
      </div>
      <section className="section">
        <h2>{t.featured}</h2>
        <div className="cards">
          {projects.map((project, index) => (
            <Link
              className="panel project"
              key={project.id}
              href={href(locale, "projects/" + project.id)}
            >
              <div className={"project-art art-" + index}>
                {index === 0 ? (
                  <Layers3 />
                ) : index === 1 ? (
                  <TerminalSquare />
                ) : (
                  <Braces />
                )}
              </div>
              <h3>{project.name[locale]}</h3>
              <p>{project.description[locale]}</p>
              <div className="tags">
                {project.stack.map((item) => (
                  <span key={item}>{item}</span>
                ))}
              </div>
            </Link>
          ))}
        </div>
      </section>
      <div className="home-bottom section">
        <section>
          <h2>{t.terminal}</h2>
          <Terminal locale={locale} />
        </section>
        <section>
          <h2>{t.articles}</h2>
          {articles.map((article) => (
            <Link
              className="panel article"
              key={article.id}
              href={href(locale, "blog/" + article.id)}
            >
              <BookOpen size={23} />
              <div>
                <h3>{article.name[locale]}</h3>
                <p>{article.description[locale]}</p>
              </div>
              <ArrowUpRight size={17} />
            </Link>
          ))}
        </section>
      </div>
    </>
  );
}
