import { places } from "@/content/images";
import type { Locale } from "@/content/types";
import { tr } from "@/lib/i18n";
import { rv } from "@/lib/reveal";
import { Figure } from "@/components/ui/Figure";

/** Oldrões and Penafiel in four rounded photographs, each with its caption. */
export function Places({ locale, title, text }: { locale: Locale; title: string; text: string }) {
  const list = [
    { pic: places.oldroes, cls: "sm:col-span-2 aspect-[16/9]" },
    { pic: places.rua, cls: "aspect-[4/5] sm:row-span-2 sm:aspect-auto" },
    { pic: places.sameiro, cls: "aspect-[4/3]" },
    { pic: places.avelada, cls: "aspect-[4/3]" },
  ];
  return (
    <section aria-labelledby="places-title" className="bg-paper py-20 lg:py-28">
      <div className="frame">
        <div className="mb-12 max-w-2xl">
          <h2 id="places-title" {...rv(0)} className="split-title text-head">
            {title}
          </h2>
          <p {...rv(1)} className="mt-5 text-lead text-soft">
            {text}
          </p>
        </div>
        <ul className="grid gap-4 sm:grid-cols-3 sm:gap-5">
          {list.map(({ pic, cls }, i) => (
            <li key={pic.src} {...rv(i)} className={cls}>
              <figure className="h-full">
                <Figure picture={pic} locale={locale} sizes="(min-width: 640px) 33vw, 100vw" className="h-full min-h-56" />
                <figcaption className="sr-only">{tr(pic.alt, locale)}</figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
