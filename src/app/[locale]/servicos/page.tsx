import { ArrowUpRight } from "lucide-react";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { photos } from "@/content/images";
import { categories, getService, servicesByCategory } from "@/content/services";
import { subServiceHref, subServicesOf } from "@/content/subservices";
import type { Locale } from "@/content/types";
import { tr } from "@/lib/i18n";
import { metaFor, pageText } from "@/lib/page";
import { rv } from "@/lib/reveal";
import { Actions } from "@/components/ui/Actions";
import { PageHero } from "@/components/page/PageHero";
import { CtaBand } from "@/components/page/CtaBand";
import { ServiceCards } from "@/components/page/ServiceCards";
import { SituationsSection } from "@/components/home/SituationsSection";

export const generateMetadata = metaFor("servicos");

/**
 * Overview of every service, grouped by category, with links to each
 * service page and to the physiotherapy areas.
 */
export default async function ServicesPage({ params }: PageProps<"/[locale]/servicos">) {
  const locale = (await params).locale as Locale;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "page" });
  const page = pageText("servicos", locale);
  const physioAreas = subServicesOf("fisioterapia");

  return (
    <>
      <PageHero locale={locale} {...page} picture={photos.ginasio}>
        <Actions locale={locale} />
      </PageHero>

      {categories.map((cat, ci) => (
        <section
          key={cat.id}
          aria-labelledby={`cat-${cat.id}`}
          className={ci === 0 ? "bg-paper py-20 lg:py-28" : "bg-shell py-20 lg:py-28"}
        >
          <div className="frame">
            <div className="mb-12 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
              <h2 id={`cat-${cat.id}`} {...rv(0)} className="split-title text-head">
                {tr(cat.title, locale)}
              </h2>
              <p {...rv(1)} className="max-w-[44ch] text-lead text-soft">
                {tr(cat.description, locale)}
              </p>
            </div>
            <ServiceCards items={servicesByCategory(cat.id)} locale={locale} />

            {ci === 0 && physioAreas.length > 0 && (
              <div className="mt-14 rounded-card bg-shell p-6 sm:p-8">
                <h3 className="text-title">{t("areas", { service: tr(getService("fisioterapia")!.title, locale) })}</h3>
                <ul className="mt-5 grid gap-2 sm:grid-cols-2">
                  {physioAreas.map((a) => (
                    <li key={a.slug}>
                      <Link
                        href={subServiceHref(a)}
                        className="group fx-lift flex min-h-12 items-center justify-between gap-3 rounded-full bg-paper px-5 font-semibold hover:bg-cyan"
                      >
                        {tr(a.title, locale)}
                        <ArrowUpRight className="size-4 shrink-0 text-cyan-deep transition-[rotate,color] duration-500 ease-[var(--ease-soft)] group-hover:rotate-45 group-hover:text-ink" aria-hidden />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </section>
      ))}

      <SituationsSection locale={locale} tone="paper" />
      <CtaBand locale={locale} />
    </>
  );
}
