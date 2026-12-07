import { ArrowUpRight, BadgeCheck, ShieldCheck, Star } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { isPending } from "@/config/site";
import { contact } from "@/content/contact";
import { home } from "@/content/home";
import { team } from "@/content/team";
import { reviewsPage } from "@/content/pages";
import { googleRating } from "@/content/reviews";
import type { Locale } from "@/content/types";
import { tr } from "@/lib/i18n";
import { rv } from "@/lib/reveal";
import { GOOGLE_STAR, GoogleIcon } from "@/components/ui/BrandIcons";
import { googleReviewsUrl } from "@/lib/reviews";
import { getGoogleReviews } from "@/lib/google-reviews";
import { ReviewCards } from "@/components/page/ReviewCards";

/**
 * The clinic's Google rating on a field of the logo cyan (redesigned
 * 2026-12-05): the title on the left, and on the right a white Google card —
 * the "G" mark, the score with five stars in Google's own yellow, and a small
 * "Ver no Google" link. The clinic has stars only, no written reviews, so the
 * band never says "read reviews" nor shows a review count. The score is the
 * one the client confirmed (content/reviews.ts) until the Places API supplies
 * the live rating. `steps` (clinic page) adds how to leave a review.
 * Without `steps` (home), two credentials anyone can check sit under the title
 * (trust audit 2026-12-07): the physiotherapists' licences and the clinic's
 * ERS registration, both read from content, so the band is never just a lone card.
 */
export async function ReviewsBand({
  locale,
  id = "testemunhos",
  steps = false,
  headingLevel = "h2",
}: {
  locale: Locale;
  id?: string;
  steps?: boolean;
  headingLevel?: "h2" | "h3";
}) {
  const t = await getTranslations({ locale, namespace: "cta" });
  const tr2 = await getTranslations({ locale, namespace: "reviews" });
  const r = home.reviews;
  const title = tr(r.title, locale);
  const google = await getGoogleReviews(locale);
  const href = google?.url ?? googleReviewsUrl;
  const rating = google?.rating ?? googleRating.value;
  const H = headingLevel;
  const cred = tr(r.credentials, locale);
  const cedulas = team.flatMap((m) => (m.cedula ? [m.cedula] : []));
  const and = locale === "pt" ? " e " : " and ";
  const credentials = [
    cedulas.length > 0 && { key: "cedulas", icon: BadgeCheck, title: cred.cedulas.title, detail: cred.cedulas.detail.replace("{numbers}", cedulas.join(and)) },
    !isPending(contact.ersRegistration) && { key: "ers", icon: ShieldCheck, title: cred.ers.title, detail: cred.ers.detail.replace("{number}", contact.ersRegistration) },
  ].filter((c) => c !== false);
  const score = rating.toLocaleString(locale === "pt" ? "pt-PT" : "en-GB", { minimumFractionDigits: 1, maximumFractionDigits: 1 });

  return (
    <section id={id} aria-labelledby={`${id}-title`} data-tone="cyan" className="relative isolate scroll-mt-40 overflow-hidden bg-cyan py-20 text-ink lg:py-24">
      <div className="frame grid items-center gap-10 lg:grid-cols-[1fr_auto] lg:gap-20">
        <div>
          <H id={`${id}-title`} {...rv(0)} className="split-title text-head">
            {title.light} <strong>{title.strong}</strong>
          </H>
          <p {...rv(1)} className="mt-5 max-w-[44ch] text-lead">
            {tr(r.text, locale)}
          </p>
          {!steps && credentials.length > 0 && (
            <ul {...rv(2)} className="mt-10 grid max-w-3xl gap-3 sm:grid-cols-2">
              {credentials.map(({ key, icon: Icon, title: ct, detail }) => (
                <li key={key} className="flex items-start gap-4 rounded-card bg-paper p-5 shadow-chip">
                  <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-full bg-mist text-cyan-deep">
                    <Icon className="size-5" aria-hidden />
                  </span>
                  <span>
                    <span className="block font-semibold leading-snug">{ct}</span>
                    <span className="mt-1 block text-small text-soft">{detail}</span>
                  </span>
                </li>
              ))}
            </ul>
          )}
          {steps && (
            <div {...rv(2)} className="mt-10 border-t border-ink/15 pt-8">
              <p className="font-display text-title font-semibold">{tr(reviewsPage.howTitle, locale)}</p>
              <p className="mt-2 max-w-[52ch] text-ui">{tr(r.ask, locale)}</p>
              <ol className="mt-5 grid gap-3 md:grid-cols-3">
                {tr(reviewsPage.how, locale).map((s, i) => (
                  <li key={s} className="flex gap-3 rounded-card border border-paper/60 bg-paper/30 p-4">
                    <span className="inline-flex size-8 shrink-0 items-center justify-center rounded-full bg-paper font-display text-small font-semibold text-cyan-deep">
                      {i + 1}
                    </span>
                    <span className="text-ui leading-snug">{s}</span>
                  </li>
                ))}
              </ol>
            </div>
          )}
        </div>

        {/* The Google card: the whole card is the link to the clinic's profile. */}
        <a
          {...rv(1)}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="group block w-full rounded-frame bg-paper p-7 text-ink shadow-lift transition-[translate,box-shadow] duration-500 ease-[var(--ease-soft)] hover:-translate-y-1 sm:w-[24rem] sm:p-8"
        >
          <span className="flex items-center gap-3">
            <span className="inline-flex size-12 shrink-0 items-center justify-center rounded-full bg-paper shadow-chip">
              <GoogleIcon size={24} />
            </span>
            <span>
              <span className="block font-display text-title leading-tight font-semibold">Google</span>
              <span className="block text-small text-soft">{tr(r.ratingLabel, locale)}</span>
            </span>
          </span>
          <span className="mt-7 flex items-end gap-4">
            <span className="font-display text-score leading-[0.8] font-light tabular-nums">{score}</span>
            <span className="mb-1 flex gap-1" role="img" aria-label={`${score} / 5`}>
              {[0, 1, 2, 3, 4].map((i) => (
                <Star
                  key={i}
                  aria-hidden
                  style={{ ["--i" as string]: i, ...(i < Math.round(rating) ? { color: GOOGLE_STAR, fill: GOOGLE_STAR } : {}) }}
                  className="star-pop size-6 text-line"
                />
              ))}
            </span>
          </span>
          <span className="mt-7 flex items-center justify-between border-t border-line pt-5 text-ui font-semibold text-cyan-deep">
            <span className="underline-offset-4 group-hover:underline">
              {t("seeOnGoogle")}
            </span>
            <span className="inline-flex size-9 items-center justify-center rounded-full bg-cyan text-ink transition-[rotate,background-color] duration-500 ease-[var(--ease-soft)] group-hover:rotate-45 group-hover:bg-cyan-press">
              <ArrowUpRight className="size-4" aria-hidden />
            </span>
          </span>
        </a>
      </div>
      {/* Only if Google ever returns written reviews (none today). */}
      {google && google.reviews.length > 0 && (
        <div className="frame mt-12">
          <ReviewCards reviews={google.reviews.slice(0, 3)} sourceLabel={tr2("source")} />
        </div>
      )}
    </section>
  );
}
