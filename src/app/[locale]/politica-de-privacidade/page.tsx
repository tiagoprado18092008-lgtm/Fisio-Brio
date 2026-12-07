import { setRequestLocale } from "next-intl/server";
import { privacy } from "@/content/pages";
import type { Locale } from "@/content/types";
import { tr } from "@/lib/i18n";
import { metaFor, pageText } from "@/lib/page";
import { PageHero } from "@/components/page/PageHero";
import { ReadingSections } from "@/components/page/ReadingSections";

export const generateMetadata = metaFor("privacidade");

export default async function PrivacyPage({ params }: PageProps<"/[locale]/politica-de-privacidade">) {
  const locale = (await params).locale as Locale;
  setRequestLocale(locale);
  return (
    <>
      <PageHero locale={locale} {...pageText("privacidade", locale)} />
      <ReadingSections sections={tr(privacy, locale)} />
    </>
  );
}
