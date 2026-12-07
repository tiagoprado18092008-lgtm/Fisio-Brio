import "server-only";
import { GOOGLE_PLACES_API_KEY, GOOGLE_PLACE_ID } from "@/config/site";
import type { Locale } from "@/content/types";

/**
 * Real Google reviews of the clinic, from the Places API (New).
 * Fetched at build time and refreshed at most once a day (ISR). Returns null
 * when the key/Place ID are not set or the request fails, so pages fall back
 * to the "read our reviews on Google" link. Never edit or invent reviews.
 */
export interface GoogleReview {
  author: string;
  authorUrl?: string;
  photo?: string;
  rating: number;
  text: string;
  when: string; // relative time as Google writes it ("há 2 meses")
  url?: string;
}

export interface GoogleReviews {
  rating: number;
  count: number;
  url: string;
  reviews: GoogleReview[];
}

interface PlacesResponse {
  rating?: number;
  userRatingCount?: number;
  googleMapsUri?: string;
  reviews?: {
    rating?: number;
    relativePublishTimeDescription?: string;
    text?: { text?: string };
    originalText?: { text?: string };
    googleMapsUri?: string;
    authorAttribution?: { displayName?: string; uri?: string; photoUri?: string };
  }[];
}

export const hasGoogleReviews = Boolean(GOOGLE_PLACES_API_KEY && GOOGLE_PLACE_ID);

export async function getGoogleReviews(locale: Locale): Promise<GoogleReviews | null> {
  if (!hasGoogleReviews) return null;
  try {
    const res = await fetch(
      `https://places.googleapis.com/v1/places/${encodeURIComponent(GOOGLE_PLACE_ID)}?languageCode=${locale}`,
      {
        headers: {
          "X-Goog-Api-Key": GOOGLE_PLACES_API_KEY,
          "X-Goog-FieldMask": "rating,userRatingCount,googleMapsUri,reviews",
        },
        next: { revalidate: 86400 },
      },
    );
    if (!res.ok) return null;
    const data = (await res.json()) as PlacesResponse;
    if (!data.rating || !data.googleMapsUri) return null;
    return {
      rating: data.rating,
      count: data.userRatingCount ?? 0,
      url: data.googleMapsUri,
      reviews: (data.reviews ?? [])
        .map((r) => ({
          author: r.authorAttribution?.displayName ?? "Google",
          authorUrl: r.authorAttribution?.uri,
          photo: r.authorAttribution?.photoUri,
          rating: r.rating ?? 0,
          text: (r.text?.text ?? r.originalText?.text ?? "").trim(),
          when: r.relativePublishTimeDescription ?? "",
          url: r.googleMapsUri,
        }))
        .filter((r) => r.text.length > 0),
    };
  } catch {
    return null;
  }
}
