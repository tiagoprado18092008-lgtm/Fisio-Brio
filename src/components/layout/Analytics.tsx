"use client";

import { useEffect, useState } from "react";
import Script from "next/script";
import { GTM_ID, UMAMI_DOMAINS, UMAMI_SCRIPT_URL, UMAMI_WEBSITE_ID } from "@/config/site";
import { CONSENT_EVENT, readConsent, type Consent } from "@/lib/consent";
import { trackEvent } from "@/lib/tracking";

/**
 * 1. Delegated click tracking: any element with data-track="<event>" pushes
 *    that event to the dataLayer and to Umami (tel:, WhatsApp, Zappy, email…).
 * 2. Umami, when NEXT_PUBLIC_UMAMI_WEBSITE_ID is set: counts every visit
 *    without cookies (nothing is stored on the device, the IP is not kept), so
 *    it runs without consent. Only on the real domain; honours Do Not Track.
 *    It follows client-side navigation by itself (history.pushState).
 * 3. Loads Google Tag Manager only after the visitor accepts cookies and
 *    only when NEXT_PUBLIC_GTM_ID is set, declaring Consent Mode v2 state first
 *    (measurement and ad conversions granted; ad personalisation stays denied).
 */
export function Analytics() {
  const [consent, setConsent] = useState<Consent | null>(null);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setConsent(readConsent());
    const onConsent = (e: Event) => setConsent((e as CustomEvent<Consent>).detail);
    window.addEventListener(CONSENT_EVENT, onConsent);
    return () => window.removeEventListener(CONSENT_EVENT, onConsent);
  }, []);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const el = (e.target as HTMLElement | null)?.closest<HTMLElement>("[data-track]");
      if (!el) return;
      trackEvent(el.dataset.track ?? "click", {
        link_url: el.getAttribute("href") ?? undefined,
        page_path: window.location.pathname,
      });
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  return (
    <>
      {UMAMI_WEBSITE_ID && (
        <Script
          id="umami"
          src={UMAMI_SCRIPT_URL}
          strategy="afterInteractive"
          data-website-id={UMAMI_WEBSITE_ID}
          data-domains={UMAMI_DOMAINS}
          data-do-not-track="true"
        />
      )}
      {consent === "accepted" && GTM_ID && (
        <Script id="gtm" strategy="afterInteractive">
          {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('consent','default',{ad_storage:'granted',analytics_storage:'granted',ad_user_data:'granted',ad_personalization:'denied'});(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${GTM_ID}');`}
        </Script>
      )}
    </>
  );
}
