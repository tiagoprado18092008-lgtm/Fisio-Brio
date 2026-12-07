import Image from "next/image";
import { ArrowUpRight, Quote } from "lucide-react";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { whatsappUrl } from "@/content/contact";
import { photos } from "@/content/images";
import { teamPage } from "@/content/pages";
import { getService, serviceHref, services } from "@/content/services";
import { team } from "@/content/team";
import type { Locale } from "@/content/types";
import { tr } from "@/lib/i18n";
import { metaFor, pageText } from "@/lib/page";
import { rv } from "@/lib/reveal";
import { cn } from "@/lib/cn";
import { Button } from "@/components/ui/Button";
import { ServiceIcon } from "@/components/ui/ServiceIcon";
import { WhatsAppIcon } from "@/components/ui/BrandIcons";
import { PageHero } from "@/components/page/PageHero";
import { CtaBand } from "@/components/page/CtaBand";

export const generateMetadata = metaFor("equipa");

/**
 * The team (page again since 2026-12-04): header with the two of them, then a
 * large profile per member (portrait with a glass name tag, bio, the services
 * they deliver, a WhatsApp shortcut to book with them), alternating sides; the
 * clinic's motto as a statement; and the specialities run with colleagues who
 * asked not to be named (osteopathy for children, psychology).
 */
export default async function TeamPage({ params }: PageProps<"/[locale]/equipa">) {
  const locale = (await params).locale as Locale;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "page" });
  const page = pageText("equipa", locale);
  const collabTitle = tr(teamPage.collabTitle, locale);
  const collab = teamPage.collabServices.map(getService).filter((s) => !!s);

  return (
    <>
      <PageHero locale={locale} {...page} picture={photos.equipa} position="50% 30%" />

      <section aria-label={page.title} className="bg-paper py-20 lg:py-28">
        <div className="frame grid gap-24 lg:gap-32">
          {team.map((m, i) => {
            const own = services.filter((s) => s.professionals.includes(m.slug));
            const flip = i % 2 === 1;
            return (
              <article key={m.slug} id={m.slug} aria-labelledby={`${m.slug}-name`} className="grid scroll-mt-32 items-center gap-10 lg:grid-cols-2 lg:gap-20">
                <div {...rv(0)} className={cn("relative", flip && "lg:order-2")}>
                  <div className="pic-wipe relative aspect-[4/5] overflow-hidden rounded-frame bg-mist shadow-lift">
                    <Image
                      src={m.photo.src}
                      alt={tr(m.photo.alt, locale)}
                      fill
                      sizes="(min-width: 1024px) 40vw, 100vw"
                      className="object-cover object-top transition-transform duration-[1200ms] ease-[var(--ease-soft)] hover:scale-[1.03]"
                    />
                  </div>
                  <span className="absolute bottom-4 left-4 inline-flex items-center gap-3 glass-light rounded-full py-2 pr-5 pl-2 shadow-glass">
                    <span className="inline-flex size-9 items-center justify-center rounded-full bg-cyan font-display text-small font-semibold text-ink tabular-nums">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="font-semibold">{m.name}</span>
                  </span>
                  {m.founder && (
                    <span className="absolute top-4 right-4 rounded-full bg-cyan px-4 py-2 text-small font-semibold text-ink shadow-float">
                      {tr(teamPage.founder, locale)}
                    </span>
                  )}
                </div>

                <div className={cn(flip && "lg:order-1")}>
                  <p {...rv(1)} className="text-ui font-semibold text-cyan-deep">
                    {tr(m.role, locale)}
                  </p>
                  <h2 id={`${m.slug}-name`} {...rv(1)} className="mt-3 text-display font-bold">
                    {m.name}
                  </h2>
                  <p {...rv(2)} className="mt-6 max-w-[56ch] text-lead leading-relaxed text-soft">
                    {tr(m.bio, locale)}
                  </p>
                  {own.length > 0 && (
                    <div {...rv(3)} className="mt-8">
                      <p className="text-small font-semibold text-soft">{tr(teamPage.areas, locale)}</p>
                      <ul className="mt-3 flex flex-wrap gap-2">
                        {own.map((s) => (
                          <li key={s.slug}>
                            <Link
                              href={serviceHref(s.slug)}
                              className="group fx-lift inline-flex min-h-11 items-center gap-2.5 rounded-full bg-mist py-1.5 pr-4 pl-1.5 text-ui font-medium text-ink hover:bg-cyan"
                            >
                              <span className="inline-flex size-8 items-center justify-center rounded-full bg-paper text-cyan-deep">
                                <ServiceIcon name={s.icon} className="size-4" />
                              </span>
                              {tr(s.title, locale).split(" — ")[0]}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                  <div {...rv(4)} className="mt-9">
                    <Button
                      href={whatsappUrl(tr(teamPage.bookText, locale).replace("{name}", m.name))}
                      external
                      track="click_whatsapp"
                      variant="line"
                      size="lg"
                      icon={<WhatsAppIcon size={18} />}
                    >
                      {tr(teamPage.bookWith, locale).replace("{name}", m.name.split(" ")[0])}
                    </Button>
                  </div>
                  {m.cedula && (
                    <p className="mt-5 text-small text-soft">
                      {t("cedula")} {m.cedula}
                    </p>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* The motto, as a statement. */}
      <section aria-label={tr(teamPage.quote, locale)} className="bg-shell py-20 lg:py-28">
        <div className="frame">
          <figure {...rv(0)} className="relative mx-auto max-w-4xl text-center">
            <Quote aria-hidden className="mx-auto size-10 text-cyan" strokeWidth={1.5} />
            <blockquote className="mt-6 font-display text-head leading-[1.12] font-light tracking-[-0.03em] text-balance">
              {tr(teamPage.quote, locale)}
            </blockquote>
            <figcaption className="mt-8 inline-flex items-center gap-3 text-ui font-semibold text-soft">
              <Image src="/brand/mark.png" alt="" width={600} height={600} className="size-9" />
              Fisio Brio
            </figcaption>
          </figure>
        </div>
      </section>

      {/* Specialities delivered with colleagues (named by field only). */}
      <section aria-labelledby="collab-title" className="bg-paper py-20 lg:py-28">
        <div className="frame grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:gap-16">
          <div>
            <h2 id="collab-title" {...rv(0)} className="split-title text-head">
              {collabTitle.light} <strong>{collabTitle.strong}</strong>
            </h2>
            <p {...rv(1)} className="mt-6 max-w-[48ch] text-lead leading-relaxed text-soft">
              {tr(teamPage.collabText, locale)}
            </p>
          </div>
          <ul className="grid gap-4 sm:grid-cols-2">
            {collab.map((s, i) => (
              <li key={s.slug} {...rv(i + 1)}>
                <Link
                  href={serviceHref(s.slug)}
                  className="group flex h-full flex-col justify-between gap-10 rounded-frame bg-mist p-7 transition-[translate,box-shadow,background-color] duration-500 ease-[var(--ease-soft)] hover:-translate-y-1 hover:bg-cyan hover:shadow-lift"
                >
                  <span className="flex items-start justify-between">
                    <span className="inline-flex size-14 items-center justify-center rounded-full bg-paper text-cyan-deep transition-[rotate,scale] duration-500 ease-[var(--ease-soft)] group-hover:-rotate-8 group-hover:scale-110">
                      <ServiceIcon name={s.icon} className="size-6" />
                    </span>
                    <ArrowUpRight className="size-5 text-cyan-deep transition-[rotate,color] duration-500 group-hover:rotate-45 group-hover:text-ink" aria-hidden />
                  </span>
                  <span>
                    <span className="block font-display text-title leading-tight font-semibold">{tr(s.title, locale)}</span>
                    <span className="mt-2 block leading-relaxed text-soft group-hover:text-ink">{tr(s.short, locale)}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand locale={locale} />
    </>
  );
}
