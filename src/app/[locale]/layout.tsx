import { siteUrl } from "@/features/portfolio/site-url";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { hasLocale } from "next-intl";
import { locales, profile } from "@/features/portfolio/content";
import { Shell } from "@/features/portfolio/shell";
import "../globals.css";
import localFont from "next/font/local";

const vazirmatn = localFont({
  src: "../Vazirmatn.woff2",
  weight: "100 900",
  display: "swap",
});

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: LayoutProps<"/[locale]">): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(locales, locale)) notFound();
  const description =
    locale === "fa"
      ? "پورتفولیو، کتابخانهٔ کامپوننت و محیط کدنویسی علیرضا چیذری."
      : "Alireza Chizari’s portfolio, React component library, and browser code playground.";
  return {
    metadataBase: siteUrl,
    title: {
      default: profile.name[locale],
      template: "%s | " + profile.name[locale],
    },
    description,
    icons: { icon: "/mark.svg" },
  };
}

export default async function Layout({
  children,
  params,
}: LayoutProps<"/[locale]">) {
  const { locale } = await params;
  if (!hasLocale(locales, locale)) notFound();
  return (
    <html
      lang={locale}
      dir={locale === "fa" ? "rtl" : "ltr"}
      suppressHydrationWarning
    >
      <body className={locale === "fa" ? vazirmatn.className : undefined}>
        <Shell locale={locale}>{children}</Shell>
      </body>
    </html>
  );
}
