import Image from "next/image";
import type { ReactNode } from "react";
import { ArrowUpRight, CalendarCheck, Clock, Mail, Phone, Smartphone } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { ZAPPY_URL, hasZappy } from "@/config/site";
import { contact, hoursSummary, whatsappUrl } from "@/content/contact";
import { home } from "@/content/home";
import type { Locale } from "@/content/types";
import { tr } from "@/lib/i18n";
import { cn } from "@/lib/cn";
import { rv } from "@/lib/reveal";
import { Button } from "@/components/ui/Button";
import { WhatsAppIcon } from "@/components/ui/BrandIcons";
import { OpenStatus } from "@/components/layout/OpenStatus";

interface Channel {
  key: string;
  icon: ReactNode;
  title: string;
  text: string;
  href: string;
  track: string;
  external: boolean;
  label?: string;
}

/**
 * Closing booking card (client 2026-12-07, replaces the centred card): a cyan
 * card split in two. Left: title, sentence, the main "Marcar consulta" pill and
 * the opening hours. Right: a white panel with the live open/closed status and
 * one row per way to book — online (once Zappy exists), WhatsApp, phone with
 * the legal landline note, or email while there is no online booking.
 * With `seam` (the default, for when it is the last block before the footer)
 * the section's lower half is the footer's shell, so the card straddles the
 * page and the light footer. The card grows to full size as it scrolls in.
 */
export async function CtaBand({
  locale,
  title,
  text,
  whatsappText,
  seam = true,
}: {
  locale: Locale;
  title?: string;
  text?: string;
  whatsappText?: string;
  seam?: boolean;
}) {
  const t = await getTranslations({ locale, namespace: "cta" });
  const ch = tr(home.contact.channels, locale);
  const wa = whatsappUrl(whatsappText ?? tr(contact.whatsapp.defaultText, locale));
  const note = tr(contact.phone.note, locale);
  const hours = tr(hoursSummary, locale);
  const hoursLine = hours
    .slice(0, 2)
    .map((h) => `${h.label} ${h.value}`)
    .join(" · ");

  const main = hasZappy ? { href: ZAPPY_URL, track: "click_zappy" } : { href: wa, track: "click_whatsapp" };

  const online: Channel = {
    key: "online",
    icon: <CalendarCheck className="size-[18px]" aria-hidden />,
    title: ch.online.title,
    text: ch.online.text,
    href: ZAPPY_URL,
    track: "click_zappy",
    external: true,
  };
  const whatsapp: Channel = {
    key: "whatsapp",
    icon: <WhatsAppIcon size={18} />,
    title: ch.whatsapp.title,
    text: ch.whatsapp.text,
    href: wa,
    track: "click_whatsapp",
    external: true,
  };
  const phone: Channel = {
    key: "phone",
    icon: <Phone className="size-[18px]" aria-hidden />,
    title: contact.phone.display,
    text: note,
    href: contact.phone.href,
    track: "click_phone",
    external: false,
    label: `${t("call")} ${contact.phone.display} (${note})`,
  };
  const mobileNote = tr(contact.mobile.note, locale);
  const mobile: Channel = {
    key: "mobile",
    icon: <Smartphone className="size-[18px]" aria-hidden />,
    title: contact.mobile.display,
    text: mobileNote,
    href: contact.mobile.href,
    track: "click_phone",
    external: false,
    label: `${t("call")} ${contact.mobile.display} (${mobileNote})`,
  };
  const email: Channel = {
    key: "email",
    icon: <Mail className="size-[18px]" aria-hidden />,
    title: ch.email.title,
    text: contact.email,
    href: `mailto:${contact.email}`,
    track: "click_email",
    external: false,
  };
  const channels = hasZappy ? [online, whatsapp, phone, mobile] : [whatsapp, phone, mobile, email];

  return (
    <section
      aria-labelledby="cta-title"
      className={cn(
        "pt-16 lg:pt-24",
        seam ? "bg-[linear-gradient(to_bottom,transparent_50%,var(--color-shell)_50%)]" : "pb-16 lg:pb-24",
      )}
    >
      <div className="frame">
        <div
          data-tone="cyan"
          className="grow-in relative isolate grid items-center gap-10 overflow-hidden rounded-frame bg-cyan px-6 py-10 text-ink shadow-lift sm:p-10 lg:grid-cols-[1fr_minmax(0,27rem)] lg:gap-16 lg:p-14"
        >
          <Image
            src="/brand/mark.png"
            alt=""
            aria-hidden
            width={600}
            height={600}
            className="pointer-events-none absolute -bottom-44 -left-24 -z-10 w-[22rem] max-w-none opacity-10 brightness-0 invert select-none"
          />

          <div>
            <h2 id="cta-title" {...rv(0)} className="split-title text-head text-balance">
              {title ?? tr(home.contact.title, locale)}
            </h2>
            <p {...rv(1)} className="mt-4 max-w-[46ch] text-lead">
              {text ?? tr(home.contact.sentence, locale)}
            </p>
            <div {...rv(2)} className="mt-8 flex flex-col gap-5 sm:flex-row sm:flex-wrap sm:items-center">
              <Button
                href={main.href}
                external
                track={main.track}
                size="lg"
                variant="white"
                icon={<CalendarCheck aria-hidden />}
                className="w-full sm:w-auto"
              >
                {t("book")}
              </Button>
              <p className="inline-flex items-center gap-2 text-small">
                <Clock className="size-4 shrink-0" aria-hidden />
                {hoursLine}
              </p>
            </div>
          </div>

          <div {...rv(2)} className="rounded-card bg-paper p-3 shadow-float sm:p-4">
            <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 px-3 pt-2 pb-3">
              <p className="font-display font-semibold">{ch.heading}</p>
              <OpenStatus
                locale={locale}
                fallback={hoursLine}
                className="rounded-full bg-mist px-3 py-1.5 text-small font-medium"
              />
            </div>
            <ul className="divide-y divide-line border-t border-line">
              {channels.map((c) => (
                <li key={c.key}>
                  <a
                    href={c.href}
                    data-track={c.track}
                    aria-label={c.label}
                    {...(c.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className="group flex min-h-16 items-center gap-4 rounded-inset px-3 py-3 transition-colors hover:bg-shell"
                  >
                    <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-full bg-cyan text-ink transition-[rotate,scale] duration-300 ease-[var(--ease-soft)] group-hover:-rotate-8 group-hover:scale-110">
                      {c.icon}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block font-semibold">{c.title}</span>
                      <span className="block break-words text-small text-soft">{c.text}</span>
                    </span>
                    <span className="inline-flex size-8 shrink-0 items-center justify-center rounded-full bg-mist text-cyan-deep transition-[rotate,background-color,color] duration-300 ease-[var(--ease-soft)] group-hover:rotate-45 group-hover:bg-cyan group-hover:text-ink">
                      <ArrowUpRight className="size-4" aria-hidden />
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
