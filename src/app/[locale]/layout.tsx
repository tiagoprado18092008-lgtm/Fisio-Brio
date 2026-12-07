import type { Metadata, Viewport } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import { notFound } from "next/navigation";
import { NextIntlClientProvider, hasLocale } from "next-intl";
import { getMessages, getTranslations, setRequestLocale } from "next-intl/server";
import { routing } from "@/i18n/routing";
import { SITE_URL } from "@/config/site";
import { contact, whatsappUrl } from "@/content/contact";
import type { Locale } from "@/content/types";
import { tr } from "@/lib/i18n";
import { bookingLink } from "@/lib/booking";
import { resolveNav } from "@/lib/nav";
import { pageMetadata } from "@/lib/metadata";
import { Analytics } from "@/components/layout/Analytics";
import { CookieBanner } from "@/components/layout/CookieBanner";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { JsonLd } from "@/components/layout/JsonLd";
import { Providers } from "@/components/layout/Providers";
import { RevealObserver } from "@/components/layout/RevealObserver";
import { RouteLoader } from "@/components/layout/RouteLoader";
import { SmoothScroll } from "@/components/layout/SmoothScroll";
import { WhatsAppFloat } from "@/components/layout/WhatsAppFloat";
import "../globals.css";

// Plus Jakarta Sans for titles and figures, Inter for reading and UI
// (client 2026-12-04). Both variable, so light (300) to bold from one file each.
const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin", "latin-ext"],
  variable: "--font-jakarta",
  display: "swap",
});
const inter = Inter({
  subsets: ["latin", "latin-ext"],
  variable: "--font-inter",
  display: "swap",
});

// Only "pt" and "en" exist; anything else is a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export const viewport: Viewport = {
  themeColor: "#ffffff",
  width: "device-width",
  initialScale: 1,
};

export async function generateMetadata({ params }: LayoutProps<"/[locale]">): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) return {};
  const t = await getTranslations({ locale, namespace: "meta" });
  return {
    metadataBase: new URL(SITE_URL),
    title: {
      default: t("siteTitle"),
      template: "%s | Fisio Brio",
    },
    applicationName: "Fisio Brio",
    ...pageMetadata({
      locale,
      path: "/",
      description: t("siteDescription"),
      shareTitle: t("shareTitle"),
      shareDescription: t("shareDescription"),
    }),
  };
}

export default async function LocaleLayout({ children, params }: LayoutProps<"/[locale]">) {
  const { locale: raw } = await params;
  if (!hasLocale(routing.locales, raw)) notFound();
  const locale = raw as Locale;
  setRequestLocale(locale);

  const messages = await getMessages();
  const t = await getTranslations({ locale });
  const booking = bookingLink(locale);
  const whatsappHref = whatsappUrl(tr(contact.whatsapp.defaultText, locale));

  return (
    <html lang={locale === "pt" ? "pt-PT" : "en-GB"} className={`${jakarta.variable} ${inter.variable}`} suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html:
              "document.documentElement.classList.add('js');setTimeout(function(){if(!document.documentElement.dataset.revealReady)document.documentElement.classList.add('reveal-all')},3000);",
          }}
        />
      </head>
      <body className="flex min-h-dvh flex-col">
        <NextIntlClientProvider locale={locale} messages={messages}>
          <Providers>
            <a
              href="#conteudo"
              className="sr-only z-[60] bg-cyan px-5 py-3 font-bold text-ink focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
            >
              {t("a11y.skip")}
            </a>
            <Header
              nav={resolveNav(locale)}
              labels={{
                book: t("cta.book"),
                bookOnline: t("cta.bookOnline"),
                whatsapp: t("cta.whatsapp"),
                call: t("cta.call"),
                openMenu: t("a11y.openMenu"),
                closeMenu: t("a11y.closeMenu"),
                mainNav: t("a11y.mainNav"),
                home: t("a11y.home"),
                language: t("a11y.language"),
                callNote: tr(contact.phone.note, locale),
              }}
              actions={{
                booking,
                whatsappHref,
                phoneHref: contact.phone.href,
                phoneDisplay: contact.phone.display,
              }}
            />
            <main id="conteudo" tabIndex={-1} className="flex-1 bg-paper outline-none">
              {children}
            </main>
            <Footer locale={locale} />
            <WhatsAppFloat number={contact.whatsapp.number} locale={locale} label={t("a11y.whatsappFloat")} />
            <CookieBanner
              labels={{
                text: t("cookies.text"),
                accept: t("cookies.accept"),
                reject: t("cookies.reject"),
                more: t("cookies.more"),
              }}
            />
            <Analytics />
            <RevealObserver />
            <RouteLoader label={t("a11y.loading")} />
            <SmoothScroll />
          </Providers>
        </NextIntlClientProvider>
        <JsonLd locale={locale} />
      </body>
    </html>
  );
}
