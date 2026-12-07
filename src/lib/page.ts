import type { Metadata } from "next";
import { pages } from "@/content/pages";
import type { Locale } from "@/content/types";
import { tr } from "./i18n";
import { pageMetadata } from "./metadata";

export type PageKey = keyof typeof pages;
type Params = { params: Promise<{ locale: string }> };

/** generateMetadata for an inner page described in content/pages.ts. */
export function metaFor(key: PageKey) {
  return async function generateMetadata({ params }: Params): Promise<Metadata> {
    const locale = (await params).locale as Locale;
    const page = pages[key];
    const seo = tr(page.seo, locale);
    return pageMetadata({ locale, path: page.path, title: seo.title, description: seo.description });
  };
}

/** Title, standfirst and path of an inner page for one locale. */
export function pageText(key: PageKey, locale: Locale) {
  const page = pages[key];
  return { title: tr(page.title, locale), standfirst: tr(page.standfirst, locale), path: page.path };
}
