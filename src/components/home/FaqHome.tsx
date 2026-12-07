import Image from "next/image";
import { Phone } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { contact, whatsappUrl } from "@/content/contact";
import { generalFaq } from "@/content/faq";
import { home } from "@/content/home";
import { team } from "@/content/team";
import type { Locale } from "@/content/types";
import { lcFirst, tr } from "@/lib/i18n";
import { rv } from "@/lib/reveal";
import { Button } from "@/components/ui/Button";
import { WhatsAppIcon } from "@/components/ui/BrandIcons";
import { FaqText } from "@/components/page/FaqText";

/**
 * The only general FAQ on the site (client 2026-12-04: no FAQ page, fewer
 * questions). Title and a help card with the team's faces on the left (sticky),
 * five numbered questions on the right; answers slide open.
 */
export async function FaqHome({ locale }: { locale: Locale }) {
  const t = await getTranslations({ locale, namespace: "cta" });
  const title = tr(home.faq.title, locale);
  const help = tr(home.faq.help, locale);
  const items = tr(generalFaq, locale);
  const note = tr(contact.phone.note, locale);
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };

  return (
    <section id="perguntas" aria-labelledby="faq-title" className="scroll-mt-24 bg-shell py-20 lg:py-28">
      <div className="frame grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <h2 id="faq-title" {...rv(0)} className="split-title text-head">
            {title.light} <strong>{title.strong}</strong>
          </h2>
          <p {...rv(1)} className="mt-5 max-w-[36ch] text-lead text-soft">
            {tr(home.faq.intro, locale)}
          </p>

          <div {...rv(2)} className="mt-10 rounded-frame bg-paper p-6 shadow-lift sm:p-7">
            <div className="flex items-center gap-4">
              <span className="flex -space-x-3">
                {team.map((m) => (
                  <span key={m.slug} className="relative size-12 overflow-hidden rounded-full bg-mist ring-[3px] ring-paper">
                    <Image src={m.photo.src} alt="" fill sizes="48px" className="object-cover object-top" />
                  </span>
                ))}
              </span>
              <p className="font-display text-title leading-tight font-semibold">{help.title}</p>
            </div>
            <p className="mt-4 max-w-[40ch] leading-relaxed text-soft">{help.text}</p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <Button
                href={whatsappUrl(tr(contact.whatsapp.defaultText, locale))}
                external
                track="click_whatsapp"
                icon={<WhatsAppIcon size={18} />}
              >
                {t("whatsappLong")}
              </Button>
              <a
                href={contact.phone.href}
                data-track="click_phone"
                aria-label={`${t("call")} ${contact.phone.display} (${note})`}
                className="group inline-flex min-h-11 items-center gap-2 text-ui text-soft hover:text-ink"
              >
                <Phone className="size-4 text-cyan-deep transition-[rotate] duration-300 group-hover:-rotate-12" aria-hidden />
                <span>
                  <span className="font-semibold text-ink">{contact.phone.display}</span> <span className="text-small">({lcFirst(note)})</span>
                </span>
              </a>
            </div>
          </div>
        </div>
        <FaqText items={items} variant="feature" name="faq-home" />
      </div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd).replace(/</g, "\\u003c") }} />
    </section>
  );
}
