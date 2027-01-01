"use client";

import { Globe2, Menu, Moon, Sun } from "lucide-react";
import { Wordmark } from "./wordmark";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { NextIntlClientProvider } from "next-intl";
import { ThemeProvider, useTheme } from "next-themes";
import { useState } from "react";
import { copy, href, profile, routes, type Locale } from "./content";

function Header({ locale }: { locale: Locale }) {
  const pathname = usePathname();
  const { resolvedTheme, setTheme } = useTheme();
  const [open, setOpen] = useState(false);
  const target = locale === "fa" ? "en" : "fa";
  return (
    <header className="top">
      <div className="container header">
        <Link className="brand" href={href(locale)} aria-label={profile.name[locale]}>
          <Wordmark />
        </Link>
        <nav
          id="primary-nav"
          aria-label={locale === "fa" ? "منوی اصلی" : "Main navigation"}
          className={open ? "nav open" : "nav"}
        >
          {routes.map((route, index) => {
            const url = href(locale, route);
            const active =
              pathname === url ||
              (Boolean(route) && pathname.startsWith(url + "/"));
            return (
              <Link
                key={route}
                href={url}
                onClick={() => setOpen(false)}
                aria-current={active ? "page" : undefined}
              >
                {copy[locale].nav[index]}
              </Link>
            );
          })}
        </nav>
        <div className="controls">
          <Link
            aria-label={target === "en" ? "EN English" : "فارسی"}
            href={pathname.replace(/^\/(en|fa)(?=\/|$)/, "/" + target)}
          >
            <Globe2 size={15} />
            {target === "en" ? "EN" : "فارسی"}
          </Link>
          <button
            aria-label={locale === "fa" ? "تغییر پوسته" : "Toggle theme"}
            onClick={() =>
              setTheme(resolvedTheme === "dark" ? "light" : "dark")
            }
          >
            <Moon size={16} className="moon" />
            <Sun size={16} className="sun" />
          </button>
        </div>
        <button
          className="menu"
          aria-label={locale === "fa" ? "منو" : "Menu"}
          aria-controls="primary-nav"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          <Menu size={21} />
        </button>
      </div>
    </header>
  );
}

export function Shell({
  locale,
  children,
}: {
  locale: Locale;
  children: React.ReactNode;
}) {
  const library=usePathname()===href(locale,"components")
  return (
    <ThemeProvider defaultTheme={library?"light":"dark"} enableSystem={false}>
      <NextIntlClientProvider locale={locale} messages={{}}>
        <div lang={locale} dir={locale === "fa" ? "rtl" : "ltr"}>
          <a href="#main" className="skip">
            {locale === "fa" ? "رفتن به محتوا" : "Skip to content"}
          </a>
          <Header locale={locale} />
          <main id="main" className="container">
            {children}
          </main>
          <footer className="container footer">
            <Link className="signature" href={href(locale)} dir="ltr" lang="en"
              aria-label={`Built by ${profile.name.en}`}>
              Built by <Wordmark />
            </Link>
            <Link href={href(locale, "contact")}>{copy[locale].nav[6]}</Link>
          </footer>
        </div>
      </NextIntlClientProvider>
    </ThemeProvider>
  );
}
