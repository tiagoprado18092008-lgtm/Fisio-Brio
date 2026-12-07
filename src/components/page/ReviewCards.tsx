import Image from "next/image";
import { Star } from "lucide-react";
import type { GoogleReview } from "@/lib/google-reviews";
import { rv } from "@/lib/reveal";

/** Real Google reviews, attributed to their authors and linked to Google, text unedited. */
export function ReviewCards({ reviews, sourceLabel }: { reviews: GoogleReview[]; sourceLabel: string }) {
  return (
    <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      {reviews.map((r, i) => (
        <li key={`${r.author}-${i}`} {...rv(i % 3)}>
          <figure className="flex h-full flex-col rounded-card border border-line bg-paper p-6 text-ink">
            <div className="flex gap-0.5 text-cyan" role="img" aria-label={`${r.rating}/5`}>
              {Array.from({ length: 5 }, (_, k) => (
                <Star key={k} aria-hidden className="size-4" fill={k < Math.round(r.rating) ? "currentColor" : "none"} strokeWidth={1.5} />
              ))}
            </div>
            <blockquote className="mt-4 line-clamp-6 flex-1 leading-relaxed">{r.text}</blockquote>
            <figcaption className="mt-5 flex items-center gap-3">
              {r.photo && <Image src={r.photo} alt="" width={36} height={36} className="size-9 rounded-full" />}
              <span className="text-small">
                <a href={r.url ?? r.authorUrl} target="_blank" rel="noopener noreferrer" className="font-semibold hover:underline">
                  {r.author}
                </a>
                <span className="block text-soft">
                  {r.when} · {sourceLabel}
                </span>
              </span>
            </figcaption>
          </figure>
        </li>
      ))}
    </ul>
  );
}
