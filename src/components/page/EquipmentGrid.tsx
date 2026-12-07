import Image from "next/image";
import { equipment } from "@/content/equipment";
import { photos } from "@/content/images";
import type { Locale } from "@/content/types";
import { tr } from "@/lib/i18n";
import { rv } from "@/lib/reveal";
import { cn } from "@/lib/cn";

/**
 * The clinic's equipment as white cards: the device photo on top, uncovered,
 * so the machine itself is what you see (each photo cropped on its device),
 * then its name, the model as printed on it, and one line on what it is for.
 * Used on the Fisioterapia page and on /fisioterapia/equipamentos.
 */
export function EquipmentGrid({ locale, className, sizes }: { locale: Locale; className?: string; sizes: string }) {
  return (
    <ul className={cn("grid gap-4", className)}>
      {equipment.items.map((item, i) => {
        const pic = photos[item.photo];
        return (
          <li key={item.id} {...rv(i % 4)} className="flex flex-col rounded-pic bg-paper p-2.5 text-ink shadow-chip sm:p-3">
            <div className="relative aspect-[4/3] overflow-hidden rounded-panel bg-mist">
              <Image
                src={pic.src}
                alt={tr(pic.alt, locale)}
                fill
                sizes={sizes}
                className="object-cover"
                style={{ objectPosition: item.position }}
              />
            </div>
            <div className="px-2.5 pt-5 pb-3 sm:px-3">
              <h3 className="font-display text-title leading-tight font-semibold">{tr(item.name, locale)}</h3>
              {item.model && <p className="mt-1 text-small font-semibold text-cyan-deep">{item.model}</p>}
              <p className="mt-2.5 text-small leading-relaxed text-soft">{tr(item.text, locale)}</p>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
