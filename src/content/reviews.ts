/**
 * Google reviews. Empty until the Google Business integration (Phase 5).
 * Never add reviews by hand that were not published by real patients.
 */
export interface Review {
  author: string;
  rating: 1 | 2 | 3 | 4 | 5;
  text: string;
  date: string; // ISO date
  url?: string;
}

export const reviews: Review[] = [];

/**
 * The clinic's Google rating as stated by the client on 2026-12-04 ("temos 5
 * estrelas no Google"; there are no written reviews yet). Shown until the
 * Places API integration supplies the live rating, which then replaces it.
 * Update or remove it if the profile's rating changes.
 */
export const googleRating = { value: 5 };
