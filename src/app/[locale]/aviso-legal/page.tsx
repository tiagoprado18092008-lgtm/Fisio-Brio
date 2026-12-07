import { setRequestLocale } from "next-intl/server";
import { legalNotice } from "@/content/pages";
import type { Locale } from "@/content/types";
import { tr } from "@/lib/i18n";
import { metaFor, pageText } from "@/lib/page";
import { PageHero } from "@/components/page/PageHero";
import { ReadingSections } from "@/components/page/ReadingSections";

export const generateMetadata = metaFor("avisoLegal");

/** Company identification, terms of use, complaints and competent authorities. */
export default async function LegalNoticePage({ params }: PageProps<"/[locale]/aviso-legal">) {
  const locale = (await params).locale as Locale;
  setRequestLocale(locale);
  return (
    <>
      <PageHero locale={locale} {...pageText("avisoLegal", locale)} />
      <ReadingSections sections={tr(legalNotice, locale)} />
    </>
  );
}
