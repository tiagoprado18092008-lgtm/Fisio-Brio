import type { MetadataRoute } from "next";
import { SITE_URL } from "@/config/site";
import { pages } from "@/content/pages";
import { localePath } from "@/lib/metadata";
import { services } from "@/content/services";
import { subServiceHref, subServices } from "@/content/subservices";

/** Every page in PT and EN, each entry listing its other-language version (hreflang). */
export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const paths = ["/", ...Object.values(pages).map((p) => p.path), ...services.map((s) => `/${s.slug}`), ...subServices.map(subServiceHref)];
  const priority = (path: string) => (path === "/" ? 1 : path === "/servicos" || services.some((s) => path.startsWith(`/${s.slug}`)) ? 0.8 : 0.5);
  const url = (locale: "pt" | "en", path: string) => {
    const p = localePath(locale, path);
    return `${SITE_URL}${p === "/" ? "" : p}`;
  };

  return paths.flatMap((path) =>
    (["pt", "en"] as const).map((locale) => ({
      url: url(locale, path),
      lastModified: now,
      changeFrequency: path === "/" ? ("weekly" as const) : ("monthly" as const),
      priority: locale === "pt" ? priority(path) : Math.max(0.3, priority(path) - 0.2),
      alternates: { languages: { "pt-PT": url("pt", path), en: url("en", path) } },
    })),
  );
}
