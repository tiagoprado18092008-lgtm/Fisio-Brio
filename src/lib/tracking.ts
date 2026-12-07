/**
 * Google Ads / GA4 tracking helper. Events go to the GTM dataLayer, which is
 * only loaded after cookie consent (see components/layout/Analytics.tsx).
 * Any element with `data-track="<event>"` is tracked automatically on click.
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
  }
}

export function trackEvent(name: TrackEvent, params: Record<string, unknown> = {}) {
  if (typeof window === "undefined") return;
  window.dataLayer = window.dataLayer ?? [];
  window.dataLayer.push({ event: name, ...params });
}
