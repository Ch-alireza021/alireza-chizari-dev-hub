import { Activity } from "@/features/portfolio/activity";
import { Suspense } from "react";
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
  CodeXml,
  Github,
  Linkedin,
  Mail,
  Rocket,
  Star,
  FolderClosed,
  Box,
  Atom,
  Database,
  ChartNoAxesColumn,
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
  const fa = locale === "fa";
  const formatCount = new Intl.NumberFormat(locale);
  const overview = [
    {
      path: "about",
      icon: CodeXml,
      value: fa ? "۳+" : "3+",
      label: fa ? "سال تجربه کاری" : "Years of Experience",
    },
    {
      path: "projects",
      icon: Layers3,
      value: formatCount.format(projects.length),
      label: fa ? "پروژه در پورتفولیو" : "Portfolio Projects",
    },
    {
      path: "blog",
      icon: Star,
      value: fa ? "۱۰۰٪" : "100%",
      label: fa ? "تمرکز بر کیفیت" : "Focused on Quality",
    },
    {
      path: "about",
      icon: Rocket,
      value: fa ? "فول‌استک" : "Full-Stack",
      label: fa ? "توسعهٔ وب" : "Web Development",
    },
  ];
  const socialLinks = [
    { label: "GitHub", url: profile.github, icon: Github },
    { label: "LinkedIn", url: profile.linkedin, icon: Linkedin },
    {
      label: fa ? "ایمیل" : "Email",
      url: profile.email && `mailto:${profile.email}`,
      icon: Mail,
    },
  ];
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
          <p className="eyebrow" lang="en">
            <bdi>WRITE • IMPROVE • BUILD BETTER</bdi>
          </p>
          <h1>
            {t.greeting}
            <br />
            <span>
              {profile.name[locale]}
              {fa ? " هستم." : "."}
            </span>
          </h1>
          <p className="intro">{t.intro}</p>
          <div className="actions">
            <Link className="button primary" href={href(locale, "projects")}>
              {t.explore}
              <ArrowUpRight size={17} />
            </Link>
            <Link className="button" href={href(locale, "components")}>
              <Braces size={17} />
              {t.gallery}
            </Link>
            {profile.resume ? (
              <a className="button" href={profile.resume}>
                <ArrowDownToLine size={17} />
                {fa ? "دانلود رزومه" : "Download CV"}
              </a>
            ) : (
              <Link className="button" href={href(locale, "playground")}>
                <TerminalSquare size={17} />
                {t.launch}
              </Link>
            )}
          </div>
          <div className="hero-socials">
            {socialLinks.map(
              ({ label, url, icon: Icon }) =>
                url && (
                  <a key={label} href={url} aria-label={label} title={label}>
                    <Icon size={17} aria-hidden="true" />
                  </a>
                ),
            )}
          </div>
        </div>
        <HeroVisual name={profile.name[locale]} />
      </section>
      <div className="quick-grid">
        {overview.map(({ path, label, value, icon: Icon }) => (
          <Link key={label} href={href(locale, path)} className="panel quick">
            <Icon size={27} aria-hidden="true" />
            <span>
              <strong>
                <bdi>{value}</bdi>
              </strong>
              <small>{label}</small>
            </span>
          </Link>
        ))}
      </div>
      <section
        className="dashboard"
        aria-label={fa ? "نمای کلی" : "Portfolio overview"}
      >
        <Terminal locale={locale} />
        <div className="dashboard-middle">
          <div className="panel stack">
            <h2>
              <Box size={21} /> {fa ? "فناوری‌ها" : "Tech Stack"}
            </h2>
            <div className="stack-items">
              {[
                [Atom, "React"],
                [CodeXml, "Next.js"],
                [TerminalSquare, "Node.js"],
                [Database, "PostgreSQL"],
                [Braces, "TypeScript"],
              ].map(([icon, name]) => {
                const Icon = icon as typeof Atom;
                return (
                  <div key={String(name)}>
                    <Icon size={28} />
                    <span>{String(name)}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
        <Suspense
          fallback={
            <div className="panel activity">
              <h2>
                <Github size={22} /> GitHub
              </h2>
            </div>
          }
        >
          <Activity locale={locale} />
        </Suspense>
      </section>
      <section className="section featured">
        <div className="section-heading">
          <h2>
            <FolderClosed size={27} />
            {t.featured}
          </h2>
          <Link href={href(locale, "projects")}>
            {fa ? "همهٔ پروژه‌ها" : "View All Projects"}{" "}
            <ArrowUpRight size={16} />
          </Link>
        </div>
        <div className="cards">
          {projects.map((project, index) => (
            <Link
              className="panel project featured-card"
              key={project.id}
              href={href(locale, "projects/" + project.id)}
            >
              <div className={"project-art art-" + index}>
                {index === 0 ? (
                  <Layers3 />
                ) : index === 1 ? (
                  <ChartNoAxesColumn />
                ) : (
                  <Braces />
                )}
              </div>
              <div>
                <h3>{project.name[locale]}</h3>
                <p>{project.description[locale]}</p>
                <div className="tags">
                  {project.stack.map((item) => (
                    <span key={item}>{item}</span>
                  ))}
                </div>
              </div>
              <ArrowUpRight className="featured-arrow" size={17} />
            </Link>
          ))}
        </div>
      </section>
      <div className="section">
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
