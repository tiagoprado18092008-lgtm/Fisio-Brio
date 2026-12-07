import Image from "next/image";
import { Check, Mail } from "lucide-react";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { contact } from "@/content/contact";
import { about, careers, clinicPage, galleryPage } from "@/content/pages";
import { home } from "@/content/home";
import { photos, type PhotoKey } from "@/content/images";
import type { Locale } from "@/content/types";
import { tr } from "@/lib/i18n";
import { metaFor, pageText } from "@/lib/page";
import { rv } from "@/lib/reveal";
import { getInstagramPosts } from "@/lib/instagram";
import { Button } from "@/components/ui/Button";
import { InstagramIcon } from "@/components/ui/BrandIcons";
import { PageHero } from "@/components/page/PageHero";
import { CtaBand } from "@/components/page/CtaBand";
import { SectionNav } from "@/components/page/SectionNav";
import { InstagramFeed } from "@/components/page/InstagramFeed";
import { WhyAccordion } from "@/components/home/WhyAccordion";
import { ReviewsBand } from "@/components/home/ReviewsBand";

export const generateMetadata = metaFor("sobre");

/**
 * The clinic's rooms as a closed bento grid (captions on hover). Spans are
 * chosen by each photo's orientation and fill every cell, in order: 4 columns ×
 * 5 rows on desktop, 2 columns × 10 rows on phones.
 */
type Span = "big" | "tall" | "wide" | "one";
const wall: { key: PhotoKey; span: Span }[] = [
  { key: "espaco", span: "big" },
  { key: "bolas", span: "tall" },
  { key: "ecografo", span: "tall" },
  { key: "salaExercicio", span: "wide" },
  { key: "salaTratamento", span: "one" },
  { key: "rececao", span: "tall" },
  { key: "espaldar", span: "one" },
  { key: "anatomia", span: "one" },
  { key: "toalhas", span: "one" },
  { key: "salaEquipamento", span: "wide" },
  { key: "salaBancada", span: "one" },
  { key: "fachadaFrente", span: "one" },
];
const spanClass: Record<Span, string> = {
  big: "col-span-2 row-span-2",
  tall: "row-span-2",
  wide: "col-span-2",
  one: "",
};
// A landscape photo in a tall or square tile is drawn wider than the tile
// (object-cover), so those ask for more than their column (2026-12-05).
const spanSizes: Record<Span, string> = {
  big: "(min-width: 1024px) 50vw, 100vw",
  tall: "(min-width: 1024px) 35vw, 75vw",
  wide: "(min-width: 1024px) 50vw, 100vw",
  one: "(min-width: 1024px) 28vw, 75vw",
};

/**
 * The clinic page (client 2026-12-04: no dropdown, no separate pages): one
 * page in four sections reached from a sticky in-page menu — about us (story,
 * how we work, why us), gallery, the Google rating, careers — then the
 * booking card.
 */
export default async function ClinicPage({ params }: PageProps<"/[locale]/sobre">) {
  const locale = (await params).locale as Locale;
  setRequestLocale(locale);
  const t = await getTranslations({ locale });
  const page = pageText("sobre", locale);
  const story = tr(about.story, locale);
  const aboutTitle = tr(clinicPage.aboutTitle, locale);
  const careersTitle = tr(clinicPage.careersTitle, locale);
  const gallery = tr(galleryPage.title, locale);
  const posts = await getInstagramPosts(9);
  const mailto = `mailto:${contact.email}?subject=${encodeURIComponent(tr(careers.mailSubject, locale))}&body=${encodeURIComponent(tr(careers.mailBody, locale))}`;

  return (
    <>
      <PageHero locale={locale} {...page} picture={photos.fachada} position="50% 55%" />
      <div className="-mt-8 bg-transparent lg:-mt-12">
        <SectionNav items={tr(clinicPage.nav, locale)} label={tr(clinicPage.navLabel, locale)} />
      </div>

      {/* About us */}
      <section id="sobre-nos" aria-labelledby="sobre-nos-title" className="scroll-mt-40 bg-shell pt-14 pb-20 lg:pt-20 lg:pb-28">
        <div className="frame grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          <div>
            <h2 id="sobre-nos-title" {...rv(0)} className="split-title text-head">
              {aboutTitle.light} <strong>{aboutTitle.strong}</strong>
            </h2>
            {story.map((p, i) => (
              <p
                key={i}
                {...rv(i + 1)}
                className={i === 0 ? "mt-8 font-display text-title leading-snug font-medium tracking-[-0.02em] text-ink" : "mt-5 max-w-[60ch] leading-relaxed text-soft"}
              >
                {p}
              </p>
            ))}
            <ul {...rv(4)} className="mt-8 flex flex-wrap gap-2.5">
              {tr(about.modalities, locale).map((m) => (
                <li key={m} className="inline-flex items-center gap-2.5 rounded-full bg-paper py-2 pr-4 pl-2 text-ui shadow-chip">
                  <span className="inline-flex size-7 shrink-0 items-center justify-center rounded-full bg-cyan text-ink">
                    <Check className="size-3.5" aria-hidden />
                  </span>
                  {m}
                </li>
              ))}
            </ul>
          </div>
          <div {...rv(1)} className="relative">
            <div className="pic-wipe relative aspect-[4/4.6] overflow-hidden rounded-frame bg-mist shadow-lift">
              <Image src={photos.equipaEntrada.src} alt={tr(photos.equipaEntrada.alt, locale)} fill sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover" />
            </div>
            <div className="absolute -bottom-6 -left-4 hidden rounded-card bg-paper p-5 shadow-lift sm:block lg:-left-10">
              <p className="font-display text-numeral leading-none font-light text-cyan-deep">7</p>
              <p className="mt-1 max-w-[14ch] text-small text-soft">{tr(home.hero.facts, locale)[0].label}</p>
            </div>
          </div>
        </div>

        {/* How we work: three steps, numbered, joined by a line. */}
        <div className="frame mt-24 lg:mt-28">
          <h3 {...rv(0)} className="font-display text-title font-semibold">
            {tr(about.howTitle, locale)}
          </h3>
          <ol className="relative mt-8 grid gap-4 md:grid-cols-3 md:gap-5">
            {tr(about.how, locale).map((s, i) => (
              <li key={s.step} {...rv(i)} className="relative rounded-frame bg-paper p-7 transition-[translate,box-shadow] duration-500 ease-[var(--ease-soft)] hover:-translate-y-1 hover:shadow-lift sm:p-8">
                <span className="inline-flex size-11 items-center justify-center rounded-full bg-mist font-display text-ui font-semibold text-cyan-deep">{i + 1}</span>
                <h4 className="mt-6 font-display text-title leading-tight font-semibold">{s.step}</h4>
                <p className="mt-3 leading-relaxed text-soft">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <WhyAccordion locale={locale} tone="paper" />

      {/* Gallery */}
      <section id="galeria" aria-labelledby="galeria-title" className="scroll-mt-40 bg-shell py-20 lg:py-28">
        <div className="frame">
          <div className="mb-12 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <h2 id="galeria-title" {...rv(0)} className="split-title text-head">
                {gallery.light} <strong>{gallery.strong}</strong>
              </h2>
              <p {...rv(1)} className="mt-4 max-w-[52ch] text-lead text-soft">
                {tr(galleryPage.text, locale)}
              </p>
            </div>
            <div {...rv(2)}>
              <Button href={contact.social.instagram.url} external variant="line" icon={<InstagramIcon />}>
                {t("cta.followInstagram")} {contact.social.instagram.handle}
              </Button>
            </div>
          </div>
          <ul className="grid grid-flow-dense auto-rows-[9.5rem] grid-cols-2 gap-3 sm:auto-rows-[13rem] sm:gap-4 lg:grid-cols-4 lg:auto-rows-[14rem]">
            {wall.map(({ key, span }, i) => {
              const p = photos[key];
              return (
                <li key={key} {...rv(i % 4)} className={spanClass[span]}>
                  <figure className="group relative h-full overflow-hidden rounded-card bg-mist">
                    <Image
                      src={p.src}
                      alt={tr(p.alt, locale)}
                      fill
                      sizes={spanSizes[span]}
                      className="object-cover transition-transform duration-[1200ms] ease-[var(--ease-soft)] group-hover:scale-[1.05]"
                    />
                    <figcaption
                      aria-hidden
                      className="absolute inset-x-2 bottom-2 translate-y-3 glass-light rounded-panel px-4 py-3 text-small font-medium opacity-0 shadow-glass transition-[opacity,translate] duration-500 ease-[var(--ease-soft)] group-hover:translate-y-0 group-hover:opacity-100"
                    >
                      {tr(p.alt, locale)}
                    </figcaption>
                  </figure>
                </li>
              );
            })}
          </ul>
        </div>
        {posts.length > 0 && <InstagramFeed posts={posts} title={tr(galleryPage.instagramTitle, locale)} handle={contact.social.instagram.handle} />}
      </section>

      {/* Google rating */}
      <ReviewsBand locale={locale} steps />

      {/* Careers */}
      <section id="recrutamento" aria-labelledby="recrutamento-title" className="scroll-mt-40 bg-paper py-20 lg:py-28">
        <div className="frame grid gap-12 lg:grid-cols-[1fr_1fr] lg:gap-16">
          <div>
            <h2 id="recrutamento-title" {...rv(0)} className="split-title text-head">
              {careersTitle.light} <strong>{careersTitle.strong}</strong>
            </h2>
            {tr(careers.intro, locale).map((p, i) => (
              <p
                key={i}
                {...rv(i + 1)}
                className={i === 0 ? "mt-8 font-display text-title leading-snug font-medium tracking-[-0.02em]" : "mt-5 max-w-[56ch] leading-relaxed text-soft"}
              >
                {p}
              </p>
            ))}
            <p {...rv(3)} className="mt-8 max-w-[48ch] text-small text-soft">
              {tr(careers.privacyNote, locale)}{" "}
              <Link href="/politica-de-privacidade" className="font-semibold text-ink underline underline-offset-4">
                {t("footer.privacy")}
              </Link>
            </p>
          </div>
          <div {...rv(1)} className="rounded-frame bg-mist p-6 sm:p-9">
            <p className="font-display text-title font-semibold">{tr(careers.sendTitle, locale)}</p>
            <ul className="mt-6 grid gap-2.5">
              {tr(careers.send, locale).map((item) => (
                <li key={item} className="flex items-center gap-4 rounded-card bg-paper p-4">
                  <span className="inline-flex size-8 shrink-0 items-center justify-center rounded-full bg-cyan text-ink">
                    <Check className="size-4" aria-hidden />
                  </span>
                  <span className="font-medium">{item}</span>
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:flex-wrap sm:items-center">
              <Button href={mailto} size="lg" track="click_email" icon={<Mail aria-hidden />}>
                {t("cta.sendCv")}
              </Button>
              <a href={`mailto:${contact.email}`} data-track="click_email" className="inline-flex min-h-11 items-center font-semibold break-all text-cyan-deep underline underline-offset-4 hover:text-ink">
                {contact.email}
              </a>
            </div>
          </div>
        </div>
      </section>

      <CtaBand locale={locale} />
    </>
  );
}
