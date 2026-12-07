import type { Metadata } from "next";
import { SITE_URL } from "@/config/site";
import type { Locale } from "@/content/types";

/** Path for a locale with the as-needed prefix (PT has no prefix). */
export function localePath(locale: Locale, path: string) {
  const clean = path === "/" ? "" : path;
  return locale === "pt" ? clean || "/" : `/en${clean}`;
}

/** Per-page metadata: canonical, hreflang alternates and Open Graph. */
export function pageMetadata({
  locale,
  path,
  title,
  description,
}: {
  locale: Locale;
  path: string;
  title?: string;
  description: string;
}): Metadata {
  return {
    ...(title ? { title } : {}),
    description,
    alternates: {
      canonical: localePath(locale, path),
      languages: {
        "pt-PT": localePath("pt", path),
        en: localePath("en", path),
        "x-default": localePath("pt", path),
      },
    },
    openGraph: {
      type: "website",
      siteName: "Fisio Brio",
      locale: locale === "pt" ? "pt_PT" : "en_GB",
      url: `${SITE_URL}${localePath(locale, path)}`,
      title: title
        ? `${title} | Fisio Brio — Penafiel`
        : locale === "pt"
          ? "Fisio Brio — Fisioterapia em Penafiel"
          : "Fisio Brio — Physiotherapy in Penafiel",
      description,
      alternateLocale: locale === "pt" ? ["en_GB"] : ["pt_PT"],
      images: [{ url: "/brand/og.jpg", width: 1200, height: 630, alt: "Fisio Brio — fisioterapia, saúde, bem-estar" }],
    },
    twitter: { card: "summary_large_image" },
  };
}
