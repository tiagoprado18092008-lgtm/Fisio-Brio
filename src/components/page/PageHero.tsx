import Image from "next/image";
import type { ReactNode } from "react";
import { getTranslations } from "next-intl/server";
import type { Picture } from "@/content/images";
import type { ImageSlot, Locale } from "@/content/types";
import { tr } from "@/lib/i18n";
import { cn } from "@/lib/cn";
import { longestWord } from "@/lib/text";
import { Breadcrumb } from "./Breadcrumb";

/**
 * Inner-page header: breadcrumb, then a wide photograph under an ink scrim with
 * the title and standfirst in white (the home services mosaic's language);
 * the actions sit below it on the tint. Without a photo the title stands on
 * the tint, with an optional `aside` beside it (photo-free service pages).
 */
export async function PageHero({
  locale,
  title,
  standfirst,
  path,
  trail = [],
  picture,
  slot,
  position = "50% 40%",
  aside,
  children,
}: {
  locale: Locale;
  title: string;
  standfirst: string;
  path: string;
  trail?: { label: string; href: string }[];
  picture?: Picture;
  /** The clinic's own photo, used instead of `picture` once ready. */
  slot?: ImageSlot;
  position?: string;
  /** Shown beside the title in the text-only variant. */
  aside?: ReactNode;
  children?: ReactNode;
}) {
  const t = await getTranslations({ locale });
  const src = slot?.ready ? slot.src : picture?.src;
  const alt = slot?.ready ? tr(slot.alt, locale) : picture ? tr(picture.alt, locale) : "";
  // Long titles take the smaller size; one long word only on phones, where it
  // would otherwise be cut by the .mask-line reveal (EN "Physiotherapy").
  const size = title.length > 24 ? "text-head" : longestWord(title) > 12 ? "text-head sm:text-display" : "text-display";

  return (
    <section aria-labelledby="page-title" className="bg-shell">
      <div className="frame pt-8 lg:pt-10">
        <Breadcrumb
          locale={locale}
          label={t("a11y.breadcrumb")}
          items={[{ label: t("page.home"), href: "/" }, ...trail, { label: title, href: path }]}
        />
      </div>
      {src ? (
        <div className="frame pt-6 pb-14 lg:pt-8 lg:pb-20">
          <div className="after-mask relative isolate flex min-h-[26rem] items-end overflow-hidden rounded-frame bg-shade shadow-lift lg:min-h-[34rem]">
            <Image
              src={src}
              alt={alt}
              fill
              loading="eager"
              fetchPriority="high"
              // On phones the banner is taller than wide, so a landscape photo is drawn
              // about 1.7× the screen width (object-cover): ask for that, or it looks soft.
              sizes="(min-width: 1280px) 1280px, (min-width: 768px) 100vw, 150vw"
              className="settle -z-10 object-cover"
              style={{ objectPosition: position }}
            />
            <span aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-shade/80 via-shade/40 to-shade/5" />
            <span aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-r from-shade/50 to-transparent" />
            <div className="w-full p-7 sm:p-10 lg:p-14">
              <h1
                id="page-title"
                className={cn(
                  "max-w-[18ch] text-on-ink",
                  size,
                  "leading-[1.02] font-bold tracking-[-0.035em] text-balance",
                )}
              >
                <span className="mask-line">
                  <span>{title}</span>
                </span>
              </h1>
              <p className="after-mask mt-5 max-w-[48ch] text-lead leading-relaxed text-on-ink/90">{standfirst}</p>
            </div>
          </div>
          {children && <div className="after-mask mt-8">{children}</div>}
        </div>
      ) : (
        <div className={cn("frame pt-8 pb-16 lg:pt-12 lg:pb-24", aside && "grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16")}>
          <div>
            <h1 id="page-title" className={cn("text-ink", size, "leading-[1.02] font-bold tracking-[-0.035em] text-balance")}>
              <span className="mask-line">
                <span>{title}</span>
              </span>
            </h1>
            <p className="after-mask mt-6 max-w-[44ch] text-lead leading-relaxed text-soft">{standfirst}</p>
            {children && <div className="after-mask mt-9">{children}</div>}
          </div>
          {aside && <div className="after-mask">{aside}</div>}
        </div>
      )}
    </section>
  );
}
