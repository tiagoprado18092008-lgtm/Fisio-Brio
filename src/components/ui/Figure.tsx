import Image from "next/image";
import type { Picture } from "@/content/images";
import type { ImageSlot, Locale } from "@/content/types";
import { tr } from "@/lib/i18n";
import { cn } from "@/lib/cn";

/**
 * A picture cropped to its box (object-fit: cover), rounded corners.
 * Pass `slot` to prefer the clinic's own photo once it exists (ready: true);
 * until then the open-licence `picture` is shown.
 */
export function Figure({
  picture,
  slot,
  locale,
  sizes,
  className,
  imgClassName,
  position = "center",
  priority,
  caption,
}: {
  picture: Picture;
  slot?: ImageSlot;
  locale: Locale;
  sizes: string;
  className?: string;
  imgClassName?: string;
  position?: string;
  priority?: boolean;
  caption?: string;
}) {
  const useSlot = slot?.ready;
  const src = useSlot ? slot.src : picture.src;
  const alt = useSlot ? tr(slot.alt, locale) : tr(picture.alt, locale);

  const img = (
    <div className={cn("pic-wipe drift relative overflow-hidden rounded-pic bg-mist", className)}>
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        loading={priority ? "eager" : undefined}
        fetchPriority={priority ? "high" : undefined}
        className={cn("object-cover", imgClassName)}
        style={{ objectPosition: position }}
      />
    </div>
  );

  if (!caption) return img;
  return (
    <figure>
      {img}
      <figcaption className="mt-3 text-small text-soft">{caption}</figcaption>
    </figure>
  );
}
