import { ChevronRight } from "lucide-react";
import { home } from "@/content/home";
import { visual } from "@/content/images";
import type { Locale } from "@/content/types";
import { tr } from "@/lib/i18n";
import { rv } from "@/lib/reveal";
import { Figure } from "@/components/ui/Figure";

/**
 * "O que pode esperar da Fisio Brio" (client 2026-12-07, from a reference): a
 * centred title, then four points as an exclusive accordion (native
 * <details name>) beside three of the clinic's photos — two landscape ones
 * stacked and a tall one. Closed points read as a quiet list; the open one
 * turns ink, its chevron turns down and a cyan bar marks it on the left.
 */
export function AdvantagesSection({ locale }: { locale: Locale }) {
  const a = home.advantages;
  const title = tr(a.title, locale);
  const items = tr(a.items, locale);
  const [top, bottom, tall] = a.visuals.map(visual);

  return (
    <section aria-labelledby="advantages-title" className="bg-paper py-20 lg:py-28">
      <div className="frame">
        <h2 id="advantages-title" {...rv(0)} className="split-title mx-auto max-w-[22ch] text-center text-head text-balance">
          {title.light} <strong>{title.strong}</strong>
        </h2>

        <div className="mt-12 grid items-center gap-12 lg:mt-16 lg:grid-cols-[1fr_1.05fr] lg:gap-20">
          <div>
            {items.map((item, i) => (
              <details
                key={item.title}
                name="advantages"
                open={i === 0}
                {...rv(i)}
                className="faq-item group relative pl-6 before:absolute before:inset-y-2 before:left-0 before:w-0.5 before:rounded-full before:bg-line before:transition-colors before:duration-300 open:before:bg-cyan"
              >
                <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-6 py-4 [&::-webkit-details-marker]:hidden">
                  <h3 className="font-display text-title leading-snug font-semibold tracking-[-0.02em] text-soft transition-colors duration-300 group-hover:text-ink group-open:text-ink">
                    {item.title}
                  </h3>
                  <ChevronRight
                    aria-hidden
                    className="size-5 shrink-0 text-soft transition-[rotate,color] duration-300 ease-[var(--ease-soft)] group-hover:text-cyan-deep group-open:rotate-90 group-open:text-cyan-deep"
                  />
                </summary>
                <p className="faq-answer max-w-[50ch] pb-6 leading-relaxed text-soft">{item.text}</p>
              </details>
            ))}
          </div>

          <div {...rv(1)} className="grid grid-cols-2 grid-rows-2 gap-3 sm:gap-4">
            <Figure picture={top} locale={locale} sizes="(min-width: 1024px) 24vw, 50vw" className="aspect-[4/3] rounded-card" />
            <Figure
              picture={tall}
              locale={locale}
              sizes="(min-width: 1024px) 24vw, 50vw"
              position="50% 40%"
              className="row-span-2 h-full rounded-card"
            />
            <Figure picture={bottom} locale={locale} sizes="(min-width: 1024px) 24vw, 50vw" className="aspect-[4/3] rounded-card" />
          </div>
        </div>
      </div>
    </section>
  );
}
