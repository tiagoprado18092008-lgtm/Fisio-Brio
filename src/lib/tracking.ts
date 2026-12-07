/**
 * Click tracking. Each event goes to two places:
 * - the GTM dataLayer (Google Ads / GA4), which GTM reads only after cookie consent;
 * - Umami (cookieless), so the visit list shows which visitor called, sent a
 *   WhatsApp or booked. Only the event name is sent: Umami already records the page.
 * Any element with `data-track="<event>"` is tracked automatically on click
 * (see components/layout/Analytics.tsx).
 */
export type TrackEvent =
  | "click_phone"
  | "click_whatsapp"
  | "click_zappy"
  | "click_email"
  | "click_directions"
  | (string & {});

declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[];
    /** Set by the Umami tracker once loaded (absent while NEXT_PUBLIC_UMAMI_WEBSITE_ID is empty). */
    umami?: { track: (event: string, data?: Record<string, unknown>) => void };
  }
}

export function trackEvent(name: TrackEvent, params: Record<string, unknown> = {}) {
  if (typeof window === "undefined") return;
  window.dataLayer = window.dataLayer ?? [];
  window.dataLayer.push({ event: name, ...params });
  window.umami?.track(name);
}
