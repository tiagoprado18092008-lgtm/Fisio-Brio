import { setRequestLocale } from "next-intl/server";
import { cookiesPolicy } from "@/content/pages";
import type { Locale } from "@/content/types";
import { tr } from "@/lib/i18n";
import { metaFor, pageText } from "@/lib/page";
import { PageHero } from "@/components/page/PageHero";
import { ReadingSections } from "@/components/page/ReadingSections";

export const generateMetadata = metaFor("cookies");

export default async function CookiesPage({ params }: PageProps<"/[locale]/politica-de-cookies">) {
  const locale = (await params).locale as Locale;
  setRequestLocale(locale);
  return (
    <>
      <PageHero locale={locale} {...pageText("cookies", locale)} />
      <ReadingSections sections={tr(cookiesPolicy, locale)} />
    </>
  );
}
