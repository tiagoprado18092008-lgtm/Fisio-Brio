import type { Metadata } from "next";
import { SITE_URL } from "@/config/site";
import { brandShareImage, shareImages } from "@/content/share";
import type { Locale } from "@/content/types";

/** Path for a locale with the as-needed prefix (PT has no prefix). */
export function localePath(locale: Locale, path: string) {
  const clean = path === "/" ? "" : path;
  return locale === "pt" ? clean || "/" : `/en${clean}`;
}

/**
 * Per-page metadata: Google title + description, canonical and hreflang, and
 * the share preview (Open Graph, read by WhatsApp, Facebook and LinkedIn; the
 * Twitter card for X) with the page's own image from `content/share.ts`.
 * `title` gets " | Fisio Brio" from the layout template; omit it on the home.
 */
export function pageMetadata({
  locale,
  path,
  title,
  description,
  shareTitle,
  shareDescription,
}: {
  locale: Locale;
  path: string;
  title?: string;
  description: string;
  shareTitle?: string;
  shareDescription?: string;
}): Metadata {
  const ogTitle =
    shareTitle ??
    (title ? `${title} | Fisio Brio` : locale === "pt" ? "Fisio Brio · Fisioterapia em Penafiel" : "Fisio Brio · Physiotherapy in Penafiel");
  const ogDescription = shareDescription ?? description;
  const image = shareImages[path] ?? brandShareImage;
  const alt = image.alt[locale];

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
      title: ogTitle,
      description: ogDescription,
      alternateLocale: locale === "pt" ? ["en_GB"] : ["pt_PT"],
      images: [{ url: image.src, width: 1200, height: 630, alt, type: "image/jpeg" }],
    },
    twitter: {
      card: "summary_large_image",
      title: ogTitle,
      description: ogDescription,
      images: [{ url: image.src, alt }],
    },
  };
}
