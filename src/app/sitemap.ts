import { siteUrl } from "@/features/portfolio/site-url";
import type { MetadataRoute } from "next";
import {
  articles,
  href,
  locales,
  projects,
  routes,
} from "@/features/portfolio/content";
import { components } from "@/features/components/registry";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    ...routes,
    ...projects.map(({ id }) => "projects/" + id),
    ...components.map(({ id }) => "components/" + id),
    ...articles.map(({ id }) => "blog/" + id),
  ];
  return locales.flatMap((locale) =>
    paths.map((path) => ({
      url: new URL(href(locale, path), siteUrl).href,
      alternates: {
        languages: {
          en: new URL(href("en", path), siteUrl).href,
          fa: new URL(href("fa", path), siteUrl).href,
        },
      },
    })),
  );
}
