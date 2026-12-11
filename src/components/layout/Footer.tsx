import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { AGENCY, isPending } from "@/config/site";
import { Clock, Mail, MapPin, Phone, Smartphone } from "lucide-react";
import { contact, hoursSummary, mapsDirectionsUrl, whatsappUrl } from "@/content/contact";
import { mainNav } from "@/content/navigation";
import { categories, serviceHref, servicesByCategory } from "@/content/services";
import type { Locale } from "@/content/types";
import { tr } from "@/lib/i18n";
import { FacebookSolid, GoogleSolid, InstagramIcon, WhatsAppSolid } from "@/components/ui/BrandIcons";
import { CookieSettingsButton } from "./CookieSettingsButton";

/**
 * Light footer in its own rounded frame (client 2026-12-04: it must read as a
 * footer, not as more page): the frame mirrors the home hero's near
 * full-bleed frame, so the site opens and closes the same way. Inside: a
 * brand statement with the live open/closed line and socials, the site map
 * (pages, then the services by category), the legal line, and the logo set
 * very large across the foot, rising into place as the page ends. No contact
 * column (client request 2026-12-03).
 */
export async function Footer({ locale }: { locale: Locale }) {
  const t = await getTranslations({ locale, namespace: "footer" });
  const ta = await getTranslations({ locale, namespace: "a11y" });
  const year = new Date().getFullYear();
  const googleUrl = isPending(contact.googleProfileUrl) ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`Fisio Brio ${contact.address.municipality}`)}` : contact.googleProfileUrl;

  const pageLinks = [
    { label: t("services"), href: "/servicos" },
    ...mainNav.flatMap((n) => (n.kind === "link" ? [{ label: tr(n.label, locale), href: n.href }] : [])),
  ];

  const heading = "text-body font-semibold text-cyan-deep";
  const link = "inline-flex min-h-7 items-center text-small text-ink/80 transition-colors hover:text-cyan-deep";
  const legal = "inline-flex min-h-11 items-center text-soft transition-colors hover:text-cyan-deep";
  const social = "fx-lift inline-flex size-9 items-center justify-center rounded-full bg-white text-ink ring-1 ring-line transition-[color,box-shadow] hover:text-cyan-deep hover:ring-cyan";

  return (
    <footer className="bg-shell px-2 pt-6 pb-2 lg:px-3 lg:pb-3">
      <div className="relative isolate overflow-hidden rounded-frame bg-[#e3f0f1]">

        <div className="frame pt-14 lg:pt-16">
          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.3fr_0.9fr_1fr_1.1fr] lg:gap-10">
            {/* Brand: logo, one line, socials. */}
            <div>
              <Link href="/" aria-label={ta("home")} className="inline-block">
                <Image src="/brand/logo.png" alt="Fisio Brio" width={2110} height={622} className="h-12 w-auto" />
              </Link>
              <p className="mt-4 max-w-xs text-small font-medium text-cyan-deep">{t("tagline")}</p>
              <ul className="mt-5 flex gap-2">
                <li>
                  <a href={contact.social.facebook.url} target="_blank" rel="noopener noreferrer" aria-label={`Facebook ${ta("newTab")}`} className={social}>
                    <FacebookSolid size={15} />
                  </a>
                </li>
                <li>
                  <a href={contact.social.instagram.url} target="_blank" rel="noopener noreferrer" aria-label={`Instagram ${contact.social.instagram.handle} ${ta("newTab")}`} className={social}>
                    <InstagramIcon size={15} />
                  </a>
                </li>
                <li>
                  <a href={googleUrl} target="_blank" rel="noopener noreferrer" aria-label={`Google ${ta("newTab")}`} className={social}>
                    <GoogleSolid size={14} />
                  </a>
                </li>
                <li>
                  <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" aria-label={`WhatsApp ${ta("newTab")}`} className={social}>
                    <WhatsAppSolid size={15} />
                  </a>
                </li>
              </ul>
            </div>

            {/* Pages + company data. */}
            <nav aria-label={t("pages")}>
              <p className={heading}>{t("clinic")}</p>
              <ul className="mt-3">
                {pageLinks.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className={link}>
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-small leading-relaxed font-medium text-ink">
                {contact.legalName}
                <br />
                {t("nif")} {contact.nif}
                {!isPending(contact.ersRegistration) && (
                  <>
                    <br />
                    {t("ers")} n.º {contact.ersRegistration}
                  </>
                )}
              </p>
            </nav>

            {/* Services, grouped by category. */}
            <div className="space-y-6">
              {categories.map((cat) => (
                <nav key={cat.id} aria-label={tr(cat.title, locale)}>
                  <p className={heading}>{tr(cat.title, locale)}</p>
                  <ul className="mt-3">
                    {servicesByCategory(cat.id).map((s) => (
                      <li key={s.slug}>
                        <Link href={serviceHref(s.slug)} className={link}>
                          {tr(s.title, locale).split(" — ")[0]}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </nav>
              ))}
            </div>

            {/* Contacts + complaints book. */}
            <div>
              <p className={heading}>{t("contacts")}</p>
              <ul className="mt-3 space-y-2.5 text-small text-ink/80">
                <li className="flex gap-2.5">
                  <MapPin size={15} className="mt-0.5 shrink-0 text-cyan-deep" aria-hidden />
                  <a href={mapsDirectionsUrl} target="_blank" rel="noopener noreferrer" className="hover:text-ink">
                    {contact.address.street}
                    <br />
                    {contact.address.postalCode} {contact.address.locality}, {contact.address.municipality}
                  </a>
                </li>
                <li className="flex gap-2.5">
                  <Phone size={15} className="mt-0.5 shrink-0 text-cyan-deep" aria-hidden />
                  <span>
                    <a href={contact.landline.href} data-track="click_phone" className="text-body hover:text-ink">{contact.landline.display}</a>
                    <br />
                    <span className="text-[0.7rem] text-soft">({tr(contact.landline.note, locale).toLowerCase()})</span>
                  </span>
                </li>
                <li className="flex gap-2.5">
                  <Smartphone size={15} className="mt-0.5 shrink-0 text-cyan-deep" aria-hidden />
                  <span>
                    <a href={contact.phone.href} data-track="click_phone" className="text-body hover:text-ink">{contact.phone.display}</a>
                    <br />
                    <span className="text-[0.7rem] text-soft">({tr(contact.phone.note, locale).toLowerCase()})</span>
                  </span>
                </li>
                <li className="flex gap-2.5">
                  <Mail size={15} className="mt-0.5 shrink-0 text-cyan-deep" aria-hidden />
                  <a href={`mailto:${contact.email}`} className="hover:text-ink">{contact.email}</a>
                </li>
                <li className="flex gap-2.5">
                  <WhatsAppSolid size={14} className="mt-0.5 shrink-0 text-cyan-deep" />
                  <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" className="hover:text-ink">WhatsApp</a>
                </li>
                <li className="flex gap-2.5">
                  <Clock size={15} className="mt-0.5 shrink-0 text-cyan-deep" aria-hidden />
                  <span>
                    {tr(hoursSummary, locale).slice(0, 2).map((h) => (
                      <span key={h.label} className="block">{h.label} {h.value}</span>
                    ))}
                  </span>
                </li>
              </ul>
              <a
                href={contact.complaintsBookUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${t("complaints")} ${ta("newTab")}`}
                className="group relative mt-5 inline-flex h-12 items-center pl-1"
              >
                {/* Official mark: white disc behind "Livro de", "Reclamações" to its right. */}
                <span aria-hidden className="absolute top-0 left-0 size-12 rounded-full bg-white transition-transform duration-500 ease-[cubic-bezier(.34,1.56,.64,1)] group-hover:scale-110" />
                <span aria-hidden className="relative z-10 text-[0.72rem] leading-none font-semibold whitespace-nowrap text-ink">
                  <span className="transition-colors duration-300 group-hover:text-[#b40000]">Livro de</span>{" "}
                  <span className="ml-1.5 transition-colors duration-300 group-hover:text-[#b40000]">Reclamações</span>
                </span>
              </a>
            </div>
          </div>

          <div className="mt-12 flex flex-col border-t border-line pt-4 text-small text-soft lg:flex-row lg:flex-wrap lg:items-center lg:gap-x-6">
            <p className="py-2 lg:mr-auto">
              © {year} {contact.name}. {t("rights")}
            </p>
            <Link href="/politica-de-privacidade" className={legal}>{t("privacy")}</Link>
            <Link href="/aviso-legal" className={legal}>{t("legal")}</Link>
            <Link href="/politica-de-cookies" className={legal}>{t("cookies")}</Link>
            <CookieSettingsButton label={t("cookieSettings")} className={`${legal} text-left`} />
            <a href={AGENCY.url} target="_blank" rel="noopener" className="group inline-flex min-h-11 items-center gap-2.5 transition-colors hover:text-ink">
              {t("credit")}
              <Image
                src="/brand/alphascale-logo.png"
                alt="AlphaScale"
                width={104}
                height={25}
                className="h-[25px] w-auto transition-transform duration-500 ease-[cubic-bezier(.34,1.56,.64,1)] group-hover:-translate-y-0.5 group-hover:scale-110"
              />
            </a>
          </div>
        </div>

        {/* The logo, large and centred, at the foot of the frame, on a cyan
            gradient that rises from the frame's bottom edge, with a soft glow
            pooled under the logo. The decoration sits outside .footer-logo so
            the logo's rise (globals.css) moves the logo alone. */}
        <div className="relative">
          <div data-float-clear className="footer-logo mx-auto w-[60%] max-w-[32rem] pt-6 pb-4 [mask-image:linear-gradient(to_bottom,#000_45%,transparent_100%)]">
            <Link href="/" aria-label={ta("home")} className="block">
              <Image
                src="/brand/logo-xl.png"
                alt="Fisio Brio — fisioterapia, saúde, bem-estar"
                width={2110}
                height={622}
                sizes="(min-width: 1210px) 992px, 82vw"
                className="h-auto w-full select-none"
              />
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
