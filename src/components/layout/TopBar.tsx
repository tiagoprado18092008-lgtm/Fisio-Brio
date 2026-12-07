import { Phone } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { contact, hoursSummary } from "@/content/contact";
import type { Locale } from "@/content/types";
import { lcFirst, tr } from "@/lib/i18n";
import { FacebookIcon, InstagramIcon } from "@/components/ui/BrandIcons";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { OpenStatus } from "./OpenStatus";

/** Thin desktop-only bar on cyan: phone · live status · language · social. */
export async function TopBar({ locale }: { locale: Locale }) {
  const t = await getTranslations({ locale, namespace: "a11y" });
  const summary = tr(hoursSummary, locale)
    .filter((h) => !/Encerrado|Closed/.test(h.value))
    .map((h) => `${h.label} ${h.value}`)
    .join(" · ");

  return (
    <div data-tone="cyan" className="hidden bg-cyan text-small text-ink lg:block">
      <div className="frame flex h-11 items-center gap-8 whitespace-nowrap">
        <a href={contact.phone.href} data-track="click_phone" className="inline-flex items-center gap-2 font-bold hover:underline">
          <Phone className="size-4" aria-hidden />
          {contact.phone.display}
          <span className="font-normal">({lcFirst(tr(contact.phone.note, locale))})</span>
        </a>
        <OpenStatus locale={locale} fallback={summary} tone="cyan" />
        <span className="hidden 2xl:inline">{summary}</span>
        <span className="ml-auto flex items-center gap-2">
          <LanguageSwitcher label={t("language")} tone="cyan" className="mr-2" />
          <a
            href={contact.social.instagram.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Instagram ${contact.social.instagram.handle} ${t("newTab")}`}
            className="inline-flex size-10 items-center justify-center rounded-full hover:bg-paper/40"
          >
            <InstagramIcon size={18} />
          </a>
          <a
            href={contact.social.facebook.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Facebook ${t("newTab")}`}
            className="inline-flex size-10 items-center justify-center rounded-full hover:bg-paper/40"
          >
            <FacebookIcon size={18} />
          </a>
        </span>
      </div>
    </div>
  );
}
