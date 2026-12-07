import Image from "next/image";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { equipment } from "@/content/equipment";
import { visual } from "@/content/images";
import { getService } from "@/content/services";
import { getSubService, subServiceHref, subServices, subServicesOf } from "@/content/subservices";
import type { Locale } from "@/content/types";
import { paragraphs, tr } from "@/lib/i18n";
import { localePath, pageMetadata } from "@/lib/metadata";
import { SITE_URL } from "@/config/site";
import { rv } from "@/lib/reveal";
import { Actions } from "@/components/ui/Actions";
import { Figure } from "@/components/ui/Figure";
import { CtaBand } from "@/components/page/CtaBand";
import { EquipmentGrid } from "@/components/page/EquipmentGrid";
import { FaqText } from "@/components/page/FaqText";
import { PageHero } from "@/components/page/PageHero";

/*
 * Sub-service page (/{service}/{area}): header → what it is beside a photo →
 * who it is for → how it works → questions → booking band → the other areas
 * of the same service.
 */

export const dynamicParams = false;

export function generateStaticParams() {
  return subServices.map((s) => ({ slug: s.parent, sub: s.slug }));
}

export async function generateMetadata({ params }: PageProps<"/[locale]/[slug]/[sub]">): Promise<Metadata> {
  const { locale, slug, sub } = await params;
  const area = getSubService(slug, sub);
  if (!area) return {};
  const seo = tr(area.seo, locale as Locale);
  return pageMetadata({ locale: locale as Locale, path: subServiceHref(area), title: seo.title, description: seo.description });
}

export default async function SubServicePage({ params }: PageProps<"/[locale]/[slug]/[sub]">) {
  const { locale: raw, slug, sub } = await params;
  const locale = raw as Locale;
  setRequestLocale(locale);
  const area = getSubService(slug, sub);
  const service = getService(slug);
  if (!area || !service) notFound();

  const t = await getTranslations({ locale });
  const title = tr(area.title, locale);
  const serviceTitle = tr(service.title, locale);
  const intro = paragraphs(tr(area.intro, locale));
  const siblings = subServicesOf(slug).filter((s) => s.slug !== area.slug);
  const href = subServiceHref(area);
  const equipmentTitle = tr(equipment.pageTitle, locale);

  return (
    <>
      <PageHero
        locale={locale}
        title={title}
        standfirst={tr(area.short, locale)}
        path={href}
        trail={[
          { label: t("page.services"), href: "/servicos" },
          { label: serviceTitle, href: `/${service.slug}` },
        ]}
        picture={visual(area.visual)}
      >
        <Actions locale={locale} whatsappText={tr(area.whatsappText, locale)} />
      </PageHero>

      <section aria-labelledby="what-title" className="bg-paper py-20 lg:py-28">
        <div className="frame grid items-center gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
          <div>
            <h2 id="what-title" {...rv(0)} className="split-title text-head">
              {t("page.what")}
            </h2>
            {intro.map((p, i) => (
              <p key={i} {...rv(i)} className={i === 0 ? "mt-8 text-lead leading-relaxed" : "mt-5 max-w-[64ch] leading-relaxed text-soft"}>
                {p}
              </p>
            ))}
          </div>
          <div {...rv(1)}>
            <Figure
              picture={visual(area.visualDetail)}
              locale={locale}
              sizes="(min-width: 1024px) 35vw, 100vw"
              className="aspect-[4/4.6] rounded-frame shadow-lift"
            />
          </div>
        </div>
      </section>

      <section aria-labelledby="for-title" className="bg-mist py-20 lg:py-28">
        <div className="frame">
          <h2 id="for-title" {...rv(0)} className="split-title text-head">
            {t("page.indications")}
          </h2>
          <ul className="mt-10 flex flex-wrap gap-2.5">
            {tr(area.indications, locale).map((item, i) => (
              <li key={item} {...rv(i % 4)} className="inline-flex min-h-12 items-center gap-2.5 rounded-full bg-paper px-5 py-2.5 font-medium">
                <span aria-hidden className="size-2 shrink-0 rounded-full bg-cyan" />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {area.equipment && (
        <section aria-labelledby="equipment-title" className="bg-paper py-20 lg:py-28">
          <div className="frame">
            <h2 id="equipment-title" {...rv(0)} className="split-title text-head">
              {equipmentTitle.light} <strong>{equipmentTitle.strong}</strong>
            </h2>
            <EquipmentGrid
              locale={locale}
              className="mt-10 sm:grid-cols-2 lg:grid-cols-4"
              sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
            />
          </div>
        </section>
      )}

      <section aria-labelledby="how-title" data-tone="cyan" className="relative isolate overflow-hidden bg-cyan py-24 text-ink lg:py-32">
        <Image src={visual(area.visual).src} alt="" fill sizes="100vw" className="breathe -z-20 object-cover opacity-60" />
        <span aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-b from-cyan via-cyan/85 to-cyan/95" />
        <div className="frame">
          <h2 id="how-title" {...rv(0)} className="split-title text-head">
            {t("page.how")}
          </h2>
          <ol className="mt-12 grid gap-4 md:grid-cols-3 md:gap-5">
            {tr(area.howItWorks, locale).map((s, i) => (
              <li key={s.step} {...rv(i)} className="rounded-card bg-paper p-7 shadow-lift transition-transform duration-500 hover:-translate-y-1">
                <span className="font-display text-numeral leading-none font-light text-cyan-deep">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-6 text-title">{s.step}</h3>
                <p className="mt-3 leading-relaxed text-soft">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section aria-labelledby="faq-title" className="bg-shell py-20 lg:py-28">
        <div className="frame grid gap-10 lg:grid-cols-[0.75fr_1.25fr] lg:gap-16">
          <h2 id="faq-title" {...rv(0)} className="split-title text-title">
            {t("page.faqService", { service: title })}
          </h2>
          <FaqText items={tr(area.faq, locale)} />
        </div>
      </section>

      <CtaBand locale={locale} whatsappText={tr(area.whatsappText, locale)} seam={false} />

      {siblings.length > 0 && (
        <section aria-labelledby="siblings-title" className="bg-paper py-20 lg:py-28">
          <div className="frame">
            <h2 id="siblings-title" className="split-title text-head">
              {t("page.areas", { service: serviceTitle })}
            </h2>
            <ul className="mt-10 grid gap-3 md:grid-cols-3">
              {siblings.map((s) => (
                <li key={s.slug}>
                  <Link
                    href={subServiceHref(s)}
                    className="group flex h-full items-start justify-between gap-4 rounded-card border border-line p-6 transition-colors hover:border-cyan hover:bg-shell"
                  >
                    <span>
                      <span className="block font-display text-title leading-tight font-semibold">{tr(s.title, locale)}</span>
                      <span className="mt-2 block text-soft">{tr(s.short, locale)}</span>
                    </span>
                    <ArrowUpRight className="mt-1 size-5 shrink-0 text-cyan-deep" aria-hidden />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "MedicalTherapy",
            name: title,
            description: tr(area.short, locale),
            url: `${SITE_URL}${localePath(locale, href)}`,
            provider: { "@id": `${SITE_URL}/#clinic` },
          }).replace(/</g, "\\u003c"),
        }}
      />
    </>
  );
}
