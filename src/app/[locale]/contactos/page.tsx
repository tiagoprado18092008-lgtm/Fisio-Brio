import { ArrowUpRight, Mail, Navigation, Phone, Smartphone } from "lucide-react";
import { getTranslations, setRequestLocale } from "next-intl/server";
import type { ReactNode } from "react";
import { contact, fullAddress, hoursSummary, mapsDirectionsUrl, mapsEmbedUrl, whatsappUrl } from "@/content/contact";
import { contactPage } from "@/content/pages";
import { home } from "@/content/home";
import { photos } from "@/content/images";
import type { Locale } from "@/content/types";
import { lcFirst, tr } from "@/lib/i18n";
import { metaFor, pageText } from "@/lib/page";
import { ZAPPY_URL, hasZappy } from "@/config/site";
import { rv } from "@/lib/reveal";
import { cn } from "@/lib/cn";
import { Actions } from "@/components/ui/Actions";
import { Button } from "@/components/ui/Button";
import { MapEmbed } from "@/components/ui/MapEmbed";
import { WhatsAppIcon } from "@/components/ui/BrandIcons";
import { PageHero } from "@/components/page/PageHero";
import { HoursList } from "@/components/page/HoursList";
import { OpenStatus } from "@/components/layout/OpenStatus";

export const generateMetadata = metaFor("contactos");

/**
 * Contacts only (client 2026-12-04: "preocupa-te mesmo com a parte dos
 * contactos", no FAQ here): header, four large ways in (WhatsApp first, on the
 * cyan), then the opening hours with today marked and a live open/closed line
 * beside the map and directions, then the company details.
 */
export default async function ContactPage({ params }: PageProps<"/[locale]/contactos">) {
  const locale = (await params).locale as Locale;
  setRequestLocale(locale);
  const t = await getTranslations({ locale });
  const page = pageText("contactos", locale);
  const cards = tr(home.contact.cards, locale);
  const note = tr(contact.phone.note, locale);

  // The address breaks after the @ when the card is narrow, never inside a word.
  const [mailUser, mailDomain] = contact.email.split("@");

  const ways: { key: string; icon: ReactNode; title: string; value: ReactNode; text: string; action: string; href: string; track: string; external: boolean; primary?: boolean }[] = [
    {
      key: "whatsapp",
      icon: <WhatsAppIcon size={22} />,
      title: cards.whatsapp.title,
      value: contact.whatsapp.display,
      text: cards.whatsapp.text,
      action: cards.whatsapp.action,
      href: whatsappUrl(tr(contact.whatsapp.defaultText, locale)),
      track: "click_whatsapp",
      external: true,
      primary: true,
    },
    {
      key: "phone",
      icon: <Phone className="size-[22px]" aria-hidden />,
      title: cards.phone.title,
      value: contact.phone.display,
      text: `${cards.phone.text} (${lcFirst(note)})`,
      action: cards.phone.action,
      href: contact.phone.href,
      track: "click_phone",
      external: false,
    },
    {
      key: "mobile",
      icon: <Smartphone className="size-[22px]" aria-hidden />,
      title: tr(contactPage.mobileTitle, locale),
      value: contact.mobile.display,
      text: `${tr(contactPage.mobileText, locale)} (${lcFirst(tr(contact.mobile.note, locale))})`,
      action: cards.phone.action,
      href: contact.mobile.href,
      track: "click_phone",
      external: false,
    },
    {
      key: "email",
      icon: <Mail className="size-[22px]" aria-hidden />,
      title: t("contact.email"),
      value: (
        <>
          {mailUser}@<wbr />
          {mailDomain}
        </>
      ),
      text: tr(contactPage.emailText, locale),
      action: tr(contactPage.emailAction, locale),
      href: `mailto:${contact.email}`,
      track: "click_email",
      external: false,
    },
    {
      key: "visit",
      icon: <Navigation className="size-[22px]" aria-hidden />,
      title: cards.visit.title,
      value: contact.address.street,
      text: `${contact.address.postalCode} ${contact.address.locality}, ${contact.address.municipality}`,
      action: cards.visit.action,
      href: mapsDirectionsUrl,
      track: "click_directions",
      external: true,
    },
  ];

  return (
    <>
      <PageHero locale={locale} {...page} picture={photos.fachadaFrente} position="50% 60%">
        <Actions locale={locale} />
      </PageHero>

      {/* Ways in */}
      <section aria-label={page.title} className="bg-paper py-20 lg:py-24">
        <ul className="frame grid gap-4 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-5">
          {ways.map((w, i) => (
            <li key={w.key} {...rv(i)}>
              <a
                href={w.href}
                data-track={w.track}
                {...(w.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                {...(w.primary ? { "data-tone": "cyan" } : {})}
                className={cn(
                  "group flex h-full min-h-72 flex-col rounded-frame p-6 transition-[translate,box-shadow,background-color] duration-500 ease-[var(--ease-soft)] hover:-translate-y-1 hover:shadow-lift sm:p-7",
                  w.primary ? "bg-cyan text-ink shadow-lift" : "border border-line bg-paper text-ink hover:border-transparent",
                )}
              >
                <span className="flex items-start justify-between">
                  <span
                    className={cn(
                      "inline-flex size-14 items-center justify-center rounded-full transition-[rotate,scale] duration-500 ease-[var(--ease-soft)] group-hover:-rotate-12 group-hover:scale-110",
                      w.primary ? "bg-paper text-ink" : "bg-cyan text-ink",
                    )}
                  >
                    {w.icon}
                  </span>
                  <span className={cn("inline-flex size-10 items-center justify-center rounded-full transition-[rotate,background-color] duration-500 ease-[var(--ease-soft)] group-hover:rotate-45", w.primary ? "bg-paper/40" : "bg-mist text-cyan-deep")}>
                    <ArrowUpRight className="size-4" aria-hidden />
                  </span>
                </span>
                <span className="mt-10 block">
                  <span className={cn("block text-small font-semibold", w.primary ? "text-ink" : "text-cyan-deep")}>{w.title}</span>
                  <span className="mt-2 block font-display text-title leading-tight font-semibold break-words">{w.value}</span>
                  <span className={cn("mt-3 block text-ui leading-relaxed", w.primary ? "text-ink" : "text-soft")}>{w.text}</span>
                </span>
                <span className="mt-auto inline-flex items-center gap-1.5 pt-6 font-semibold underline-offset-4 group-hover:underline">{w.action}</span>
              </a>
            </li>
          ))}
        </ul>
      </section>

      {/* Online booking: the clinic's Zappy page, embedded (client 2026-12-09) */}
      {hasZappy && (
        <section id="marcar" aria-labelledby="booking-title" className="scroll-mt-28 bg-paper pb-20 lg:pb-28">
          <div className="frame">
            <div {...rv(0)} className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <h2 id="booking-title" className="split-title text-head">
                  {tr(contactPage.bookingTitle.light, locale)} <strong>{tr(contactPage.bookingTitle.strong, locale)}</strong>
                </h2>
                <p className="mt-3 max-w-[52ch] leading-relaxed text-soft">{tr(contactPage.bookingText, locale)}</p>
              </div>
              <a
                href={ZAPPY_URL}
                target="_blank"
                rel="noopener noreferrer"
                data-track="click_zappy"
                className="inline-flex min-h-11 items-center gap-1.5 font-semibold text-cyan-deep underline underline-offset-4"
              >
                {tr(contactPage.bookingOpen, locale)}
                <ArrowUpRight className="size-4" aria-hidden />
              </a>
            </div>
            <div {...rv(1)} className="mt-8 overflow-hidden rounded-frame border border-line bg-paper shadow-lift">
              <iframe
                src={ZAPPY_URL}
                title={tr(contactPage.bookingFrameTitle, locale)}
                loading="lazy"
                className="block h-[52rem] w-full"
              />
            </div>
          </div>
        </section>
      )}

      {/* Hours + map */}
      <section aria-labelledby="hours-title" className="bg-shell py-20 lg:py-28">
        <div className="frame grid gap-4 lg:grid-cols-[0.85fr_1.15fr]">
          <div {...rv(0)} className="flex flex-col rounded-frame bg-mist p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 id="hours-title" className="split-title text-head">
                {t("hours.title")}
              </h2>
              <OpenStatus
                locale={locale}
                fallback={tr(hoursSummary, locale)[0].value}
                className="rounded-full bg-paper px-4 py-2 text-small font-semibold"
              />
            </div>
            <div className="mt-8">
              <HoursList rows={tr(hoursSummary, locale)} todayLabel={t("hours.today")} />
            </div>
            <div className="mt-10 border-t border-ink/10 pt-8">
              <h3 className="font-display text-title font-semibold">{tr(contactPage.directionsTitle, locale)}</h3>
              <p className="mt-3 max-w-[48ch] leading-relaxed text-soft">{tr(contactPage.directions, locale)}</p>
              <div className="mt-6">
                <Button href={mapsDirectionsUrl} external track="click_directions" icon={<Navigation aria-hidden />}>
                  {t("cta.directions")}
                </Button>
              </div>
            </div>
          </div>
          <div {...rv(1)} className="relative min-h-[28rem] overflow-hidden rounded-frame bg-mist shadow-lift">
            <MapEmbed src={mapsEmbedUrl} title={t("contact.mapTitle")} address={fullAddress} loadLabel={t("map.load")} note={t("map.note")} />
          </div>
        </div>
      </section>

      {/* Company details */}
      <section aria-labelledby="legal-title" className="bg-paper py-16 lg:py-20">
        <div className="frame grid gap-8 lg:grid-cols-[0.7fr_1.3fr] lg:items-start lg:gap-16">
          <h2 id="legal-title" {...rv(0)} className="text-title">
            {tr(contactPage.legalTitle, locale)}
          </h2>
          <dl {...rv(1)} className="grid gap-x-8 gap-y-5 rounded-frame border border-line p-6 sm:grid-cols-2 sm:p-8">
            <div>
              <dt className="text-small text-soft">{contact.legalName}</dt>
              <dd className="mt-1 font-semibold">
                {t("footer.nif")} {contact.nif}
              </dd>
            </div>
            <div>
              <dt className="text-small text-soft">{t("footer.ers")}</dt>
              <dd className="mt-1 font-semibold">{contact.ersRegistration}</dd>
            </div>
            <div>
              <dt className="text-small text-soft">{t("footer.complaints")}</dt>
              <dd className="mt-1">
                <a href={contact.complaintsBookUrl} target="_blank" rel="noopener noreferrer" className="-my-3 inline-flex min-h-11 items-center font-semibold text-cyan-deep underline underline-offset-4">
                  livroreclamacoes.pt
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-small text-soft">{t("contact.insurance")}</dt>
              <dd className="mt-1 font-semibold">{tr(contact.insurance, locale)}</dd>
            </div>
          </dl>
        </div>
      </section>
    </>
  );
}
