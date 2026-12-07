import Image from "next/image";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { allPictures } from "@/content/images";
import type { Locale } from "@/content/types";
import { tr } from "@/lib/i18n";
import { metaFor, pageText } from "@/lib/page";
import { PageHero } from "@/components/page/PageHero";

export const generateMetadata = metaFor("creditos");

/** Origin and licence of every found picture on the site. */
export default async function CreditsPage({ params }: PageProps<"/[locale]/creditos">) {
  const locale = (await params).locale as Locale;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "page" });

  return (
    <>
      <PageHero locale={locale} {...pageText("creditos", locale)} />
      <ul className="frame grid gap-5 py-16 sm:grid-cols-2 lg:grid-cols-4 lg:py-24">
        {allPictures.map((p) => (
          <li key={p.src} className="overflow-hidden rounded-card border border-line bg-paper p-3">
            <div className="relative aspect-[4/3] overflow-hidden rounded-inset bg-mist">
              <Image src={p.src} alt={tr(p.alt, locale)} fill sizes="(min-width: 1024px) 22vw, 45vw" className="object-cover" />
            </div>
            <div className="px-2 pt-4 pb-2">
              <p className="font-semibold leading-snug">{tr(p.alt, locale)}</p>
              <p className="mt-2 text-small text-soft">
                {p.credit}. {t("licence")} {p.licence}.{" "}
                <a href={p.source} target="_blank" rel="noopener noreferrer" className="font-semibold text-cyan-deep underline underline-offset-4">
                  {t("source")}
                </a>
              </p>
            </div>
          </li>
        ))}
      </ul>
    </>
  );
}
