import { ZAPPY_URL, hasZappy } from "@/config/site";
import { contact, whatsappUrl } from "@/content/contact";
import type { Locale } from "@/content/types";
import { tr } from "./i18n";

/** Where "Marcar consulta / Marcar online" goes: Zappy, or WhatsApp until Zappy exists. */
export function bookingLink(locale: Locale) {
  if (hasZappy) {
    return { href: ZAPPY_URL, track: "click_zappy" as const };
  }
  return { href: whatsappUrl(tr(contact.whatsapp.defaultText, locale)), track: "click_whatsapp" as const };
}
