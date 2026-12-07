import { CalendarCheck, Phone } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { contact, whatsappUrl } from "@/content/contact";
import type { Locale } from "@/content/types";
import { bookingLink } from "@/lib/booking";
import { lcFirst, tr } from "@/lib/i18n";
import { cn } from "@/lib/cn";
import { Button } from "./Button";
import { WhatsAppIcon } from "./BrandIcons";

/**
 * The booking actions: Marcar consulta (primary pill), WhatsApp (outlined pill)
 * and the phone as a quiet link with the legal "rede fixa" note.
 * `tone` is the ground the group sits on: light, a cyan field, or a shaded photo.
 */
export async function Actions({
  locale,
  whatsappText,
  tone = "paper",
  showPhone = true,
  className,
}: {
  locale: Locale;
  whatsappText?: string;
  tone?: "paper" | "cyan" | "photo";
  showPhone?: boolean;
  className?: string;
}) {
  const t = await getTranslations({ locale, namespace: "cta" });
  const booking = bookingLink(locale);
  const wa = whatsappUrl(whatsappText ?? tr(contact.whatsapp.defaultText, locale));
  const note = tr(contact.phone.note, locale);

  return (
    // data-float-clear: the WhatsApp float steps aside on phones while these are on screen.
    <div data-float-clear className={cn("flex flex-col gap-5", className)}>
      <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
        <Button
          href={booking.href}
          external
          track={booking.track}
          size="lg"
          variant={tone === "paper" ? "cyan" : "white"}
          icon={<CalendarCheck aria-hidden />}
          className="w-full sm:w-auto"
        >
          {t("book")}
        </Button>
        <Button
          href={wa}
          external
          track="click_whatsapp"
          size="lg"
          variant={tone === "photo" ? "line-light" : tone === "cyan" ? "line-cyan" : "line"}
          icon={<WhatsAppIcon size={18} />}
          className="w-full sm:w-auto"
        >
          WhatsApp
        </Button>
      </div>
      {showPhone && (
        <a
          href={contact.phone.href}
          data-track="click_phone"
          aria-label={`${t("call")} ${contact.phone.display} (${note})`}
          className={cn(
            "group inline-flex min-h-11 w-fit items-center gap-2.5 text-ui transition-colors",
            tone === "photo" ? "text-on-ink/85 hover:text-on-ink" : tone === "cyan" ? "text-ink" : "text-soft hover:text-ink",
          )}
        >
          <span
            className={cn(
              "inline-flex size-8 items-center justify-center rounded-full transition-[rotate,scale] duration-300 ease-[var(--ease-soft)] group-hover:-rotate-12 group-hover:scale-110 group-active:scale-95",
              tone === "photo" ? "bg-paper/15 text-on-ink" : tone === "cyan" ? "bg-paper/50 text-ink" : "bg-mist text-cyan-deep",
            )}
          >
            <Phone className="size-4" aria-hidden />
          </span>
          <span>
            <span className={cn("font-semibold", tone === "photo" ? "text-on-ink" : "text-ink")}>{contact.phone.display}</span>{" "}
            <span className="text-small">({lcFirst(note)})</span>
          </span>
        </a>
      )}
    </div>
  );
}
