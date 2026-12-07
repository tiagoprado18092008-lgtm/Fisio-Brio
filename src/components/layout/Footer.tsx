import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { AGENCY, isPending } from "@/config/site";
import { contact, hoursSummary } from "@/content/contact";
import { mainNav } from "@/content/navigation";
import { categories, serviceHref, servicesByCategory } from "@/content/services";
import type { Locale } from "@/content/types";
import { tr } from "@/lib/i18n";
import { FacebookIcon, InstagramIcon } from "@/components/ui/BrandIcons";
import { CookieSettingsButton } from "./CookieSettingsButton";
import { OpenStatus } from "./OpenStatus";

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

  const pageLinks = [
    { label: t("services"), href: "/servicos" },
    ...mainNav.flatMap((n) => (n.kind === "link" ? [{ label: tr(n.label, locale), href: n.href }] : [])),
  ];

  const heading = "text-small font-semibold tracking-[0.08em] text-cyan-deep uppercase";
  const link = "group inline-flex min-h-11 items-center gap-2 text-ink/80 transition-colors hover:text-ink";
  const dot = "size-1.5 rounded-full bg-cyan opacity-0 -ml-3.5 transition-[opacity,margin] duration-300 group-hover:ml-0 group-hover:opacity-100";
  const legal = "inline-flex min-h-11 items-center text-soft transition-colors hover:text-cyan-deep";
  const social = "fx-lift inline-flex size-11 items-center justify-center rounded-full bg-cyan text-ink hover:bg-cyan-press";

  return (
    <footer className="bg-shell px-2 pt-6 pb-2 lg:px-3 lg:pb-3">
      <div className="relative isolate overflow-hidden rounded-frame bg-paper ring-1 ring-line/70">
        {/* Soft cyan light in the top corner, and the brand mark as a watermark. */}
        <span aria-hidden className="absolute -top-40 -right-24 -z-10 size-[34rem] rounded-full bg-[radial-gradient(closest-side,color-mix(in_oklab,var(--color-cyan)_18%,transparent),transparent)]" />
        <span aria-hidden className="absolute -bottom-48 -left-40 -z-10 size-[30rem] rounded-full bg-[radial-gradient(closest-side,color-mix(in_oklab,var(--color-cyan)_10%,transparent),transparent)]" />

        <div className="frame pt-16 lg:pt-20">
          <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-[1.5fr_0.8fr_1fr_0.9fr] lg:gap-10">
            <div className="sm:col-span-2 lg:col-span-1">
              <p className="split-title max-w-[14ch] font-display text-head leading-[1.08] text-balance">
                {t("statementLight")} <strong>{t("statementStrong")}</strong>
              </p>
              <p className="mt-5 max-w-sm text-soft">{t("tagline")}</p>
              <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3">
                <ul className="flex gap-2">
                  <li>
                    <a href={contact.social.instagram.url} target="_blank" rel="noopener noreferrer" aria-label={`Instagram ${contact.social.instagram.handle} ${ta("newTab")}`} className={social}>
                      <InstagramIcon size={18} />
                    </a>
                  </li>
                  <li>
                    <a href={contact.social.facebook.url} target="_blank" rel="noopener noreferrer" aria-label={`Facebook ${ta("newTab")}`} className={social}>
                      <FacebookIcon size={18} />
                    </a>
                  </li>
                </ul>
                <OpenStatus
                  locale={locale}
                  fallback={tr(hoursSummary, locale).map((h) => `${h.label} ${h.value}`).slice(0, 2).join(" · ")}
                  className="rounded-full bg-shell px-4 py-2.5 text-small font-medium text-ink"
                />
              </div>
            </div>

            <nav aria-label={t("pages")}>
              <p className={heading}>{t("pages")}</p>
              <ul className="mt-4">
                {pageLinks.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className={link}>
                      <span aria-hidden className={dot} />
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            {categories.map((cat) => (
              <nav key={cat.id} aria-label={tr(cat.title, locale)}>
                <p className={heading}>{tr(cat.title, locale)}</p>
                <ul className="mt-4">
                  {servicesByCategory(cat.id).map((s) => (
                    <li key={s.slug}>
                      <Link href={serviceHref(s.slug)} className={link}>
                        <span aria-hidden className={dot} />
                        {tr(s.title, locale).split(" — ")[0]}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>

          <div className="mt-14 flex flex-col border-t border-line pt-5 text-small text-soft lg:flex-row lg:flex-wrap lg:items-center lg:gap-x-6">
            <p className="py-2">
              © {year} {contact.legalName} · {t("nif")} {contact.nif}
            </p>
            <p className="py-2">
              {t("ers")}: {isPending(contact.ersRegistration) ? "[CONFIRMAR]" : contact.ersRegistration}
            </p>
            <a href={contact.complaintsBookUrl} target="_blank" rel="noopener noreferrer" className={legal}>
              {t("complaints")}
            </a>
            <Link href="/politica-de-privacidade" className={legal}>
              {t("privacy")}
            </Link>
            <Link href="/politica-de-cookies" className={legal}>
              {t("cookies")}
            </Link>
            <CookieSettingsButton label={t("cookieSettings")} className={`${legal} text-left`} />
            <Link href="/aviso-legal" className={legal}>
              {t("legal")}
            </Link>
            <Link href="/creditos" className={legal}>
              {t("imageCredits")}
            </Link>
            <p className="py-2 lg:ml-auto">
              {t("credit")}{" "}
              <a href={AGENCY.url} target="_blank" rel="noopener" className="inline-flex min-h-11 items-center font-semibold text-ink hover:text-cyan-deep">
                {AGENCY.name}
              </a>
            </p>
          </div>
        </div>

        {/* The logo, large and centred, at the foot of the frame, on a cyan
            gradient that rises from the frame's bottom edge, with a soft glow
            pooled under the logo. The decoration sits outside .footer-logo so
            the logo's rise (globals.css) moves the logo alone. */}
        <div className="relative">
          <span aria-hidden className="absolute inset-x-0 bottom-0 -z-10 h-[120%] bg-gradient-to-t from-cyan/30 via-cyan/10 to-transparent" />
          <span aria-hidden className="absolute bottom-0 left-1/2 -z-10 h-3/4 w-4/5 -translate-x-1/2 translate-y-1/2 rounded-[50%] bg-cyan/40 blur-3xl" />
          <div className="footer-logo mx-auto w-[82%] max-w-[62rem] pt-10 pb-10 lg:pt-12 lg:pb-14">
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
