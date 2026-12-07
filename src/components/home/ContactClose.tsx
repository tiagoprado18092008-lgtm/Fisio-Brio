import { Mail, Navigation, Phone } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { contact, fullAddress, hoursSummary, mapsDirectionsUrl, mapsEmbedUrl, whatsappUrl } from "@/content/contact";
import { home } from "@/content/home";
import type { Locale } from "@/content/types";
import { lcFirst, tr } from "@/lib/i18n";
import { rv } from "@/lib/reveal";
import { WhatsAppIcon } from "@/components/ui/BrandIcons";
import { Actions } from "@/components/ui/Actions";
import { MapEmbed } from "@/components/ui/MapEmbed";

/**
 * The close: where we are and how to reach us. A cyan-tint panel with every way
 * in (WhatsApp, phone, email, address) and the opening hours, the map beside it.
 * `showIntro={false}` drops the booking sentence and actions, for pages where
 * the closing booking card (CtaBand) follows and already asks for them.
 */
export async function ContactClose({
  locale,
  headingLevel = "h2",
  showIntro = true,
}: {
  locale: Locale;
  headingLevel?: "h1" | "h2";
  showIntro?: boolean;
}) {
  const t = await getTranslations({ locale });
  const H = headingLevel;
  const c = home.contact;
  const title = tr(c.closeTitle, locale);
  const note = tr(contact.phone.note, locale);

  const rows = [
    {
      icon: <WhatsAppIcon size={18} />,
      label: t("contact.whatsapp"),
      value: contact.whatsapp.display,
      href: whatsappUrl(tr(contact.whatsapp.defaultText, locale)),
      track: "click_whatsapp",
      external: true,
    },
    {
      icon: <Phone className="size-[18px]" aria-hidden />,
      label: t("contact.phone"),
      value: `${contact.phone.display} (${lcFirst(note)})`,
      href: contact.phone.href,
      track: "click_phone",
      external: false,
    },
    {
      icon: <Mail className="size-[18px]" aria-hidden />,
      label: t("contact.email"),
      value: contact.email,
      href: `mailto:${contact.email}`,
      track: "click_email",
      external: false,
    },
    {
      icon: <Navigation className="size-[18px]" aria-hidden />,
      label: t("contact.address"),
      value: fullAddress,
      href: mapsDirectionsUrl,
      track: "click_directions",
      external: true,
    },
  ];

  return (
    <section aria-labelledby="contact-title" className="bg-paper py-20 lg:py-28">
      <div className="frame">
        <div className="mb-12 grid gap-6 lg:grid-cols-[1fr_auto] lg:items-end">
          <div>
            <H id="contact-title" {...rv(0)} className="split-title text-head">
              {title.light} <strong>{title.strong}</strong>
            </H>
            {showIntro && (
              <p {...rv(1)} className="mt-5 max-w-[52ch] text-lead text-soft">
                {tr(c.sentence, locale)}
              </p>
            )}
          </div>
          {showIntro && (
            <div {...rv(2)}>
              <Actions locale={locale} showPhone={false} />
            </div>
          )}
        </div>

        <div className="grid gap-4 lg:grid-cols-[0.85fr_1.15fr]">
          <div {...rv(1)} className="rounded-frame bg-mist p-6 text-ink sm:p-8">
            <ul className="grid gap-1">
              {rows.map((row) => (
                <li key={row.label}>
                  <a
                    href={row.href}
                    data-track={row.track}
                    {...(row.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className="group flex items-center gap-4 rounded-inset p-3 transition-colors hover:bg-paper"
                  >
                    <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-full bg-cyan text-ink transition-[rotate,scale] duration-300 ease-[var(--ease-soft)] group-hover:-rotate-8 group-hover:scale-110">{row.icon}</span>
                    <span className="min-w-0">
                      <span className="block text-small text-soft">{row.label}</span>
                      <span className="block break-words group-hover:underline">{row.value}</span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
            <div className="mt-6 rounded-inset bg-paper p-5">
              <p className="font-display font-semibold">{t("hours.title")}</p>
              <dl className="mt-3 grid gap-2">
                {tr(hoursSummary, locale).map((h) => (
                  <div key={h.label} className="flex justify-between gap-6">
                    <dt className="text-soft">{h.label}</dt>
                    <dd className="font-medium">{h.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
          <div {...rv(2)} className="relative min-h-[24rem] overflow-hidden rounded-frame bg-mist">
            <MapEmbed
              src={mapsEmbedUrl}
              title={t("contact.mapTitle")}
              address={fullAddress}
              loadLabel={t("map.load")}
              note={t("map.note")}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
