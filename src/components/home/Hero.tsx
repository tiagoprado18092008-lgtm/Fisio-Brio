import Image, { getImageProps } from "next/image";
import type { ReactNode } from "react";
import { home } from "@/content/home";
import { photos } from "@/content/images";
import type { Locale } from "@/content/types";
import { tr } from "@/lib/i18n";
import { Actions } from "@/components/ui/Actions";

/**
 * Hero (client reference, 2026-12-04): one photo frame almost as wide and as
 * tall as the screen, a small margin all round, the floating header sitting
 * inside its top edge. Over the photograph's darker left side: a big white
 * headline with one word on a cyan highlight box, the standfirst, the booking
 * actions and the landline note. Nothing else sits on the photo.
 * The section slides up behind the sticky header (pt-4 + h-16 = 5rem;
 * lg: pt-6 + h-[4.25rem] = 5.75rem, see Header.tsx).
 * Nothing under the frame: the facts row was removed (client 2026-12-07).
 * On scroll (globals.css, view timeline --hero) the frame recedes, the words
 * (.hero-out) lift and fade, and the photograph sinks slower than the page.
 */
export async function Hero({ locale }: { locale: Locale }) {
  const h = home.hero;
  const lines = tr(h.titleLines, locale);
  const mark = tr(h.highlight, locale);
  // A service photo from the clinic's own shoot, chosen by the client: a
  // physiotherapist guiding a patient's squat in the exercise room. Art
  // direction: the full frame from lg, below lg a crop around the
  // physiotherapist so her face stays clear of the headline.
  const main = photos.heroPilates;
  const small = photos.heroPilatesMobile;
  const alt = tr(main.alt, locale);
  const video = h.video?.src;
  const {
    props: { srcSet: wideSet },
  } = getImageProps({ alt, src: main.src, width: main.width, height: main.height, sizes: "100vw" });
  const {
    props: { srcSet: smallSet, ...img },
  } = getImageProps({
    alt,
    src: small.src,
    width: small.width,
    height: small.height,
    sizes: "100vw",
    loading: "eager",
    fetchPriority: "high",
  });

  return (
    <section aria-labelledby="hero-title" className="-mt-[5rem] bg-shell lg:-mt-[5.75rem]">
      <div className="p-2 lg:p-3">
        <div className="hero-frame relative isolate flex min-h-[calc(100svh-1rem)] items-end overflow-hidden rounded-frame bg-shade text-on-ink shadow-lift lg:min-h-[max(42rem,calc(100svh-1.5rem))]">
          {/* Photograph and scrims move as one layer (.hero-media: pull-back on
              load, sink on scroll), so while the frame is scaled no edge of
              the photo can show past the scrims. */}
          <div className="hero-media absolute inset-0 -z-10">
            {video && (
              <Image
                src={main.src}
                alt={alt}
                fill
                sizes="100vw"
                className="hidden object-cover object-[50%_20%] motion-reduce:block"
              />
            )}
            {video ? (
              <video
                className="absolute inset-0 size-full object-cover motion-reduce:hidden"
                src={video}
                poster={main.src}
                autoPlay
                muted
                playsInline
                aria-label={alt}
              />
            ) : (
              <picture>
                <source media="(min-width: 1024px)" srcSet={wideSet} sizes="100vw" />
                <source srcSet={smallSet} sizes="100vw" />
                <img
                  {...img}
                  alt={alt}
                  className="absolute inset-0 size-full object-cover object-[55%_0%] lg:object-[50%_20%]"
                />
              </picture>
            )}
            <span aria-hidden className="absolute inset-0 bg-gradient-to-r from-shade/80 via-shade/40 to-shade/0" />
            <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-shade/60 via-shade/5 to-transparent" />
          </div>

          <div className="hero-out w-full px-6 pt-36 pb-10 sm:px-10 sm:pb-12 lg:px-20 lg:pt-44 lg:pb-16">
            <h1 id="hero-title" className="max-w-[14ch] text-display font-bold text-balance">
              {lines.map((line, i) => (
                <span key={line} className="mask-line" style={{ ["--l" as string]: i }}>
                  <span>{highlight(line, mark)}</span>
                </span>
              ))}
            </h1>
            <div className="after-mask">
              <p className="mt-7 max-w-[44ch] text-lead leading-relaxed text-on-ink/90">{tr(h.standfirst, locale)}</p>
              <Actions locale={locale} tone="photo" className="mt-9" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/** Sets `word` (when it appears in the line) on the cyan highlight box. */
function highlight(line: string, word: string): ReactNode {
  const at = word ? line.indexOf(word) : -1;
  if (at < 0) return line;
  return (
    <>
      {line.slice(0, at)}
      <span className="inline-block rounded-md bg-cyan px-[0.12em] pb-[0.04em] leading-[1.08] text-ink">{word}</span>
      {line.slice(at + word.length)}
    </>
  );
}
