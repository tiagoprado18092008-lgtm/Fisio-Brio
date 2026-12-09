/**
 * Technical configuration. Editable clinic information (contacts, hours,
 * services, team, texts) lives in `src/content/`.
 * Integrations switch on by themselves when their environment variable is set
 * (see .env.example); until then the site uses the fallbacks.
 */

/** Zappy online booking link. While unset, every "Marcar" button opens WhatsApp. */
export const ZAPPY_URL = process.env.NEXT_PUBLIC_ZAPPY_URL || "https://zappysoftware.com/m/fisiobrio";

export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://fisiobrio.pt";

export const GTM_ID = process.env.NEXT_PUBLIC_GTM_ID ?? "";

/**
 * Umami: visit counting without cookies (every visitor, no consent needed):
 * which page, where they came from (site, search, UTM campaign), approximate
 * city, device, and the tracked clicks. Website ID from Umami → Websites → Edit.
 */
export const UMAMI_WEBSITE_ID = process.env.NEXT_PUBLIC_UMAMI_WEBSITE_ID ?? "";
/** Umami Cloud by default; point it at a self-hosted Umami if the clinic ever moves. */
export const UMAMI_SCRIPT_URL = process.env.NEXT_PUBLIC_UMAMI_SCRIPT_URL || "https://cloud.umami.is/script.js";
/** Count visits only on the real domain (and its www), never on localhost or previews. */
const SITE_HOST = new URL(SITE_URL).hostname.replace(/^www\./, "");
export const UMAMI_DOMAINS = `${SITE_HOST},www.${SITE_HOST}`;

/** Google Places API (New): key + the clinic's Place ID. Server-side only. */
export const GOOGLE_PLACES_API_KEY = process.env.GOOGLE_PLACES_API_KEY ?? "";
export const GOOGLE_PLACE_ID = process.env.GOOGLE_PLACE_ID ?? "";

/** Instagram API with Instagram Login: long-lived token of @fisio.brio. Server-side only. */
export const INSTAGRAM_ACCESS_TOKEN = process.env.INSTAGRAM_ACCESS_TOKEN ?? "";

export const AGENCY = {
  name: "AlphaScale AI",
  url: "https://alphascaleai.com",
};

/** True while a value is still a placeholder awaiting client confirmation. */
export function isPending(value: string | undefined | null): boolean {
  return !value || value.includes("[CONFIRMAR");
}

export const hasZappy = !isPending(ZAPPY_URL);
