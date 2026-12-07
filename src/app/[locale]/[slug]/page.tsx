import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowRight, ArrowUpRight, Check, House, MapPin } from "lucide-react";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { whatsappUrl } from "@/content/contact";
import { equipment } from "@/content/equipment";
import { home } from "@/content/home";
import { visual } from "@/content/images";
import { categories, getService, serviceHref, services } from "@/content/services";
import { pillars, practical } from "@/content/service-details";
import { subServiceHref, subServicesOf } from "@/content/subservices";
import { getMember } from "@/content/team";
import type { Locale } from "@/content/types";
import { paragraphs, tr } from "@/lib/i18n";
import { localePath, pageMetadata } from "@/lib/metadata";
import { SITE_URL } from "@/config/site";
import { rv } from "@/lib/reveal";
import { cn } from "@/lib/cn";
import { Actions } from "@/components/ui/Actions";
import { ExpandPanels } from "@/components/ui/ExpandPanels";
import { Figure } from "@/components/ui/Figure";
import { ServiceIcon } from "@/components/ui/ServiceIcon";
import { WhatsAppIcon } from "@/components/ui/BrandIcons";
import { Button } from "@/components/ui/Button";
import { CtaBand } from "@/components/page/CtaBand";
import { EquipmentGrid } from "@/components/page/EquipmentGrid";
import { FaqText } from "@/components/page/FaqText";
import { PageHero } from "@/components/page/PageHero";

/*
 * Service page, one per entry in content/services.ts (structure 2026-12-04):
 * header with photo → areas (sub-pages, when the service has them) → the
 * service at the clinic (intro beside a photo, then three pillars) → who it is
 * for (numbered list + a help card) → how it works and what to expect (cyan
 * band, steps joined by a line that draws itself) → who treats you + questions
 * → other services → booking card. Photo-free services (home physiotherapy)
 * swap every photograph for information: a route card in the header and the
 * practical facts beside the intro.
 */

export const dynamicParams = false;

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: PageProps<"/[locale]/[slug]">): Promise<Metadata> {
  const { locale, slug } = await params;
  const service = getService(slug);
  if (!service) return {};
  const seo = tr(service.seo, locale as Locale);
  return pageMetadata({ locale: locale as Locale, path: `/${slug}`, title: seo.title, description: seo.description });
}

export default async function ServicePage({ params }: PageProps<"/[locale]/[slug]">) {
  const { locale: raw, slug } = await params;
  const locale = raw as Locale;
  setRequestLocale(locale);
  const service = getService(slug);
  if (!service) notFound();

  const t = await getTranslations({ locale });
  const title = tr(service.title, locale);
  const name = title.split(" — ")[0];
  const category = categories.find((c) => c.id === service.category);
  const free = !!service.photoFree;
  const pic = visual(service.visual);
  const detail = visual(service.visualDetail);
  const members = service.professionals.map(getMember).filter((m) => !!m);
  const others = services.filter((s) => s.slug !== service.slug);
  const intro = paragraphs(tr(service.intro, locale));
  const areas = subServicesOf(service.slug);
  const ideas = pillars[service.slug] ? tr(pillars[service.slug], locale) : [];
  const facts = practical[service.slug] ? tr(practical[service.slug], locale) : null;
  const help = tr(home.services.help, locale);
  const steps = tr(service.howItWorks, locale);
  const equipmentTitle = tr(equipment.title, locale);
  const equipmentPage = areas.find((a) => a.equipment);

  return (
    <>
      <PageHero
        locale={locale}
        title={title}
        standfirst={tr(service.short, locale)}
        path={`/${service.slug}`}
        trail={[{ label: category ? tr(category.title, locale) : t("page.services"), href: "/servicos" }]}
        picture={free ? undefined : pic}
        slot={free ? undefined : service.image}
        // Fisioterapia: lift the ultrasound probe above the title (client 2026-12-05 photo).
        position={service.slug === "fisioterapia" ? "50% 85%" : undefined}
        aside={free ? <RouteCard area={tr(home.homeVisit.area, locale)} points={tr(home.homeVisit.points, locale)} /> : undefined}
      >
        <Actions locale={locale} whatsappText={tr(service.whatsappText, locale)} />
      </PageHero>

      {areas.length > 0 && (
        <section aria-labelledby="areas-title" className="bg-paper py-20 lg:py-28">
          <div className="frame">
            <h2 id="areas-title" {...rv(0)} className="split-title text-head">
              {t("page.areas", { service: title })}
            </h2>
            <div {...rv(1)} className="mt-12">
              <ExpandPanels
                label={t("page.areas", { service: title })}
                openLabel={t("cta.open")}
                panels={areas.map((a) => {
                  const ap = visual(a.visual);
                  return {
                    id: a.slug,
                    label: tr(a.title, locale),
                    text: tr(a.short, locale),
                    points: tr(a.indications, locale).slice(0, 3),
                    href: subServiceHref(a),
                    linkLabel: t("page.learnMore"),
                    image: ap.src,
                    alt: tr(ap.alt, locale),
                  };
                })}
              />
            </div>
          </div>
        </section>
      )}

      {/* The service at the clinic: intro beside a photo (or the practical facts), then three pillars. */}
      <section aria-labelledby="what-title" className={cn("py-20 lg:py-28", areas.length > 0 ? "bg-shell" : "bg-paper")}>
        <div className="frame">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-7">
              <h2 id="what-title" {...rv(0)} className="split-title text-head">
                {name} <strong>{t("page.atClinic")}</strong>
              </h2>
              {intro.map((p, i) => (
                <p
                  key={i}
                  {...rv(i + 1)}
                  className={
                    i === 0
                      ? "mt-8 font-display text-title leading-snug font-medium tracking-[-0.015em] text-ink"
                      : "mt-5 max-w-[62ch] leading-relaxed text-soft"
                  }
                >
                  {p}
                </p>
              ))}
            </div>
            <div className="lg:col-span-5">
              {free && facts ? (
                <div {...rv(1)} className="rounded-frame bg-mist p-6 sm:p-8">
                  <p className="font-display text-title font-semibold">{facts.title}</p>
                  <ul className="mt-6 grid gap-3">
                    {facts.items.map((f) => (
                      <li key={f.title} className="flex gap-4 rounded-card bg-paper p-4">
                        <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-full bg-cyan text-ink">
                          <ServiceIcon name={f.icon} className="size-[18px]" />
                        </span>
                        <span>
                          <span className="block font-semibold">{f.title}</span>
                          <span className="mt-0.5 block text-ui leading-relaxed text-soft">{f.text}</span>
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : (
                <div {...rv(1)} className="relative">
                  <Figure
                    picture={detail}
                    locale={locale}
                    sizes="(min-width: 1024px) 38vw, 100vw"
                    className="aspect-[4/4.6] rounded-frame shadow-lift"
                    position="50% 35%"
                  />
                  <span className="absolute bottom-4 left-4 inline-flex items-center gap-3 glass-light rounded-full py-2 pr-5 pl-2 font-semibold shadow-glass">
                    <span className="inline-flex size-9 items-center justify-center rounded-full bg-cyan text-ink">
                      <ServiceIcon name={service.icon} className="size-[18px]" />
                    </span>
                    {name}
                  </span>
                </div>
              )}
            </div>
          </div>

          {ideas.length > 0 && (
            <ul className="mt-16 grid gap-4 md:grid-cols-3 md:gap-5 lg:mt-20">
              {ideas.map((p, i) => (
                <li
                  key={p.title}
                  {...rv(i)}
                  className="group relative overflow-hidden rounded-frame border border-line bg-paper p-7 transition-[translate,box-shadow,border-color] duration-500 ease-[var(--ease-soft)] hover:-translate-y-1 hover:border-transparent hover:shadow-lift sm:p-8"
                >
                  <span aria-hidden className="absolute -top-16 -right-16 size-40 rounded-full bg-mist transition-transform duration-700 ease-[var(--ease-soft)] group-hover:scale-125" />
                  <span className="relative flex items-start justify-between">
                    <span className="inline-flex size-12 items-center justify-center rounded-full bg-cyan text-ink transition-[rotate,scale] duration-500 ease-[var(--ease-soft)] group-hover:-rotate-8 group-hover:scale-110">
                      <ServiceIcon name={p.icon} className="size-5" />
                    </span>
                    <span aria-hidden className="font-display text-ui font-semibold tabular-nums text-cyan-deep">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </span>
                  <h3 className="relative mt-8 text-title">{p.title}</h3>
                  <p className="relative mt-3 leading-relaxed text-soft">{p.text}</p>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>

      {/* Who it is for: a numbered list, and a help card for those unsure. */}
      <section aria-labelledby="for-title" className={cn("py-20 lg:py-28", areas.length > 0 ? "bg-paper" : "bg-shell")}>
        <div className="frame grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div className="lg:sticky lg:top-32 lg:self-start">
            <h2 id="for-title" {...rv(0)} className="split-title text-head">
              {t("page.forLight")} <strong>{t("page.forStrong")}</strong>
            </h2>
            <a
              {...rv(1)}
              href={whatsappUrl(tr(service.whatsappText, locale))}
              target="_blank"
              rel="noopener noreferrer"
              data-track="click_whatsapp"
              data-tone="cyan"
              className="group mt-10 block rounded-frame bg-cyan p-6 text-ink shadow-lift sm:p-7"
            >
              <span className="inline-flex size-11 items-center justify-center rounded-full bg-paper transition-[rotate,scale] duration-500 ease-[var(--ease-soft)] group-hover:-rotate-12 group-hover:scale-110">
                <WhatsAppIcon size={20} />
              </span>
              <span className="mt-5 block font-display text-title leading-tight font-semibold">{help.title}</span>
              <span className="mt-2 block max-w-[40ch] leading-relaxed">{help.text}</span>
              <span className="mt-5 inline-flex items-center gap-2 font-semibold underline-offset-4 group-hover:underline">
                {help.action}
                <ArrowUpRight className="size-4 transition-[translate] duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden />
              </span>
            </a>
          </div>
          <ol className="border-t border-line">
            {tr(service.indications, locale).map((item, i) => (
              <li
                key={item}
                {...rv(i % 4)}
                className="group relative flex items-baseline gap-6 border-b border-line py-6 transition-[padding] duration-500 ease-[var(--ease-soft)] hover:pl-3"
              >
                <span aria-hidden className="absolute inset-y-0 left-0 -z-0 w-0 bg-mist transition-[width] duration-500 ease-[var(--ease-soft)] group-hover:w-full" />
                <span aria-hidden className="relative font-display text-ui font-semibold tabular-nums text-cyan-deep">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="relative text-lead leading-snug font-medium">{item}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* The machines used in this service (client 2026-12-05), with a link to the Equipamentos page. */}
      {service.equipment && (
        <section aria-labelledby="equipment-title" className="bg-shell py-20 lg:py-28">
          <div className="frame">
            <div className="mb-12 grid gap-5 lg:grid-cols-2 lg:items-end">
              <h2 id="equipment-title" {...rv(0)} className="split-title text-head">
                {equipmentTitle.light} <strong className="block">{equipmentTitle.strong}</strong>
              </h2>
              <div {...rv(1)} className="lg:justify-self-end">
                <p className="max-w-[46ch] text-lead text-soft">{tr(equipment.intro, locale)}</p>
                {equipmentPage && (
                  <div className="mt-6">
                    <Button href={subServiceHref(equipmentPage)} variant="line" trailing={<ArrowRight aria-hidden />}>
                      {t("cta.seeEquipment")}
                    </Button>
                  </div>
                )}
              </div>
            </div>
            <EquipmentGrid
              locale={locale}
              className="sm:grid-cols-2 lg:grid-cols-4"
              sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
            />
          </div>
        </section>
      )}

      {/* How it works + what to expect, on the logo cyan. */}
      <section aria-labelledby="how-title" data-tone="cyan" className="relative isolate overflow-hidden bg-cyan py-24 text-ink lg:py-32">
        <Image
          src="/brand/mark.png"
          alt=""
          aria-hidden
          width={600}
          height={600}
          className="pointer-events-none absolute -top-24 -right-28 -z-10 w-[34rem] max-w-none opacity-10 brightness-0 invert select-none"
        />
        <div className="frame">
          <h2 id="how-title" {...rv(0)} className="split-title text-head">
            {t("page.howLight")} <strong>{t("page.howStrong")}</strong>
          </h2>
          <ol className="relative mt-14 grid gap-5 md:grid-cols-3">
            <span aria-hidden className="absolute top-6 right-[16%] left-[16%] hidden h-0.5 rounded-full bg-ink/15 md:block">
              <span className="draw-x block h-full rounded-full bg-paper" />
            </span>
            {steps.map((s, i) => (
              <li key={s.step} {...rv(i)} className="relative flex flex-col items-start md:items-center md:text-center">
                <span className="relative z-10 inline-flex size-12 items-center justify-center rounded-full bg-paper font-display text-title font-semibold text-cyan-deep shadow-chip ring-8 ring-cyan">
                  {i + 1}
                </span>
                <div className="mt-6 w-full flex-1 rounded-card bg-paper p-7 shadow-lift transition-transform duration-500 ease-[var(--ease-soft)] hover:-translate-y-1">
                  <h3 className="text-title">{s.step}</h3>
                  <p className="mt-3 leading-relaxed text-soft">{s.text}</p>
                </div>
              </li>
            ))}
          </ol>

          <div className="mt-16 grid gap-6 lg:grid-cols-[0.6fr_1.4fr] lg:items-start lg:gap-12">
            <h3 {...rv(0)} className="font-display text-title font-semibold">
              {t("page.benefits")}
            </h3>
            <ul className="flex flex-wrap gap-3">
              {tr(service.benefits, locale).map((b, i) => (
                <li
                  key={b}
                  {...rv(i)}
                  className="inline-flex min-h-12 items-center gap-3 rounded-full border border-paper/60 bg-paper/35 py-2 pr-5 pl-2 font-medium backdrop-blur-sm"
                >
                  <span className="inline-flex size-8 shrink-0 items-center justify-center rounded-full bg-paper text-cyan-deep">
                    <Check className="size-4" aria-hidden />
                  </span>
                  {b}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Who treats you + questions */}
      <section aria-labelledby="faq-service-title" className="bg-paper py-20 lg:py-28">
        <div className="frame grid gap-14 lg:grid-cols-[0.75fr_1.25fr] lg:gap-16">
          <div>
            <h2 id="team-title" {...rv(0)} className="split-title text-title">
              {t("page.whoTreats")}
            </h2>
            {members.length > 0 ? (
              <ul className="mt-6 grid gap-3">
                {members.map((m, i) => (
                  <li key={m.slug} {...rv(i + 1)}>
                    <Link
                      href={`/equipa#${m.slug}`}
                      className="group flex items-center gap-4 rounded-card border border-line bg-paper p-3 pr-5 transition-[box-shadow,border-color] duration-500 hover:border-transparent hover:shadow-lift"
                    >
                      <span className="relative size-20 shrink-0 overflow-hidden rounded-panel bg-mist">
                        <Image src={m.photo.src} alt="" fill sizes="80px" className="object-cover object-top transition-transform duration-700 group-hover:scale-[1.06]" />
                      </span>
                      <span className="flex-1">
                        <span className="block font-display text-lead font-semibold group-hover:text-cyan-deep">{m.name}</span>
                        <span className="mt-0.5 block text-small text-soft">{tr(m.role, locale)}</span>
                      </span>
                      <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-full bg-mist text-cyan-deep transition-[rotate,background-color,color] duration-500 ease-[var(--ease-soft)] group-hover:rotate-45 group-hover:bg-cyan group-hover:text-ink">
                        <ArrowUpRight className="size-4" aria-hidden />
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-6 flex items-center gap-4 rounded-card bg-shell p-5 text-soft">
                <Image src="/brand/mark.png" alt="" width={48} height={48} className="size-12 opacity-60" />
                {t("page.toConfirm")} [CONFIRMAR]
              </p>
            )}
          </div>
          <div>
            <h2 id="faq-service-title" {...rv(0)} className="split-title mb-8 text-title">
              {t("page.faqService", { service: name })}
            </h2>
            <FaqText items={tr(service.faq, locale)} name={`faq-${service.slug}`} />
          </div>
        </div>
      </section>

      {/* Other services: compact cards, no photographs (they would repeat the site's pictures). */}
      <section aria-labelledby="others-title" className="bg-shell pt-20 pb-4 lg:pt-28">
        <div className="frame">
          <h2 id="others-title" {...rv(0)} className="split-title text-head">
            {t("cta.otherServices")}
          </h2>
          <ul className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {others.map((s, i) => (
              <li key={s.slug} {...rv(i % 3)}>
                <Link
                  href={serviceHref(s.slug)}
                  className="group flex h-full items-center gap-4 rounded-card bg-paper p-4 pr-5 transition-[translate,box-shadow] duration-500 ease-[var(--ease-soft)] hover:-translate-y-0.5 hover:shadow-lift"
                >
                  <span className="inline-flex size-12 shrink-0 items-center justify-center rounded-full bg-mist text-cyan-deep transition-[background-color,color,rotate] duration-500 ease-[var(--ease-soft)] group-hover:-rotate-8 group-hover:bg-cyan group-hover:text-ink">
                    <ServiceIcon name={s.icon} className="size-5" />
                  </span>
                  <span className="flex-1">
                    <span className="block font-semibold leading-snug">{tr(s.title, locale).split(" — ")[0]}</span>
                    <span className="mt-0.5 line-clamp-1 block text-small text-soft">{tr(s.short, locale)}</span>
                  </span>
                  <ArrowUpRight className="size-4 shrink-0 text-cyan-deep transition-[rotate] duration-500 group-hover:rotate-45" aria-hidden />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <div className="bg-shell">
        <CtaBand locale={locale} whatsappText={tr(service.whatsappText, locale)} />
      </div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "MedicalTherapy",
            name: title,
            description: tr(service.short, locale),
            url: `${SITE_URL}${localePath(locale, `/${service.slug}`)}`,
            provider: { "@id": `${SITE_URL}/#clinic` },
          }).replace(/</g, "\\u003c"),
        }}
      />
    </>
  );
}

/**
 * Header card for photo-free pages (home physiotherapy): a dashed route that
 * flows from the clinic to a house, the area, and the key points.
 */
function RouteCard({ area, points }: { area: string; points: string[] }) {
  return (
    <div data-tone="cyan" className="relative isolate overflow-hidden rounded-frame bg-cyan p-7 text-ink shadow-lift sm:p-9">
      <Image
        src="/brand/mark.png"
        alt=""
        aria-hidden
        width={600}
        height={600}
        className="pointer-events-none absolute -right-20 -bottom-24 -z-10 w-80 max-w-none opacity-10 brightness-0 invert select-none"
      />
      <div aria-hidden className="flex items-center gap-3">
        <span className="inline-flex size-12 shrink-0 items-center justify-center rounded-full bg-paper/60">
          <Image src="/brand/mark.png" alt="" width={600} height={600} className="size-8" />
        </span>
        <svg viewBox="0 0 200 24" className="h-6 flex-1" preserveAspectRatio="none">
          <path d="M2 12 C 50 -4, 80 28, 120 12 S 180 4, 198 12" fill="none" className="dash-flow stroke-ink" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
        <span className="bob inline-flex size-14 shrink-0 items-center justify-center rounded-full bg-paper text-cyan-deep shadow-chip">
          <House className="size-6" strokeWidth={1.75} />
        </span>
      </div>
      <ul className="mt-8 grid gap-3">
        {points.map((p) => (
          <li key={p} className="flex items-center gap-3 font-medium">
            <span className="inline-flex size-7 shrink-0 items-center justify-center rounded-full bg-paper text-cyan-deep">
              <Check className="size-4" aria-hidden />
            </span>
            {p}
          </li>
        ))}
      </ul>
      <p className="mt-7 inline-flex items-center gap-2.5 rounded-full bg-paper/50 py-2.5 pr-5 pl-3 text-ui font-semibold">
        <MapPin className="size-[18px]" aria-hidden />
        {area}
      </p>
    </div>
  );
}
