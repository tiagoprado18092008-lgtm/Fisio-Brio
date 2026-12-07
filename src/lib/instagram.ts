import "server-only";
import { INSTAGRAM_ACCESS_TOKEN } from "@/config/site";

/**
 * Latest posts of @fisio.brio from the Instagram API with Instagram Login
 * (graph.instagram.com). Refreshed at most once an hour (ISR). Returns [] when
 * no token is set or the request fails; the gallery then shows the Instagram link.
 * The long-lived token lasts 60 days: refresh it (GET /refresh_access_token) before it expires.
 */
export interface InstagramPost {
  id: string;
  image: string;
  caption: string;
  url: string;
}

interface MediaResponse {
  data?: {
    id: string;
    caption?: string;
    media_type: "IMAGE" | "VIDEO" | "CAROUSEL_ALBUM";
    media_url?: string;
    thumbnail_url?: string;
    permalink: string;
  }[];
}

export const hasInstagram = Boolean(INSTAGRAM_ACCESS_TOKEN);

export async function getInstagramPosts(limit = 9): Promise<InstagramPost[]> {
  if (!hasInstagram) return [];
  try {
    const fields = "id,caption,media_type,media_url,thumbnail_url,permalink";
    const res = await fetch(
      `https://graph.instagram.com/me/media?fields=${fields}&limit=${limit}&access_token=${encodeURIComponent(INSTAGRAM_ACCESS_TOKEN)}`,
      { next: { revalidate: 3600 } },
    );
    if (!res.ok) return [];
    const data = (await res.json()) as MediaResponse;
    return (data.data ?? [])
      .map((m) => ({
        id: m.id,
        image: (m.media_type === "VIDEO" ? m.thumbnail_url : m.media_url) ?? "",
        caption: (m.caption ?? "").split("\n")[0].slice(0, 140),
        url: m.permalink,
      }))
      .filter((p) => p.image);
  } catch {
    return [];
  }
}
