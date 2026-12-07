import { getTranslations } from "next-intl/server";
import { contact } from "@/content/contact";
import { photos, type PhotoKey } from "@/content/images";
import { galleryPage } from "@/content/pages";
import type { Locale } from "@/content/types";
import { tr } from "@/lib/i18n";
import { rv } from "@/lib/reveal";
import { getInstagramPosts } from "@/lib/instagram";
import { Button } from "@/components/ui/Button";
import { Figure } from "@/components/ui/Figure";
import { InstagramIcon } from "@/components/ui/BrandIcons";
import { InstagramFeed } from "@/components/page/InstagramFeed";

/**
 * The clinic's own photos as an editorial mosaic: big room, then details.
 * The equipment close-ups live on the Fisioterapia page (EquipmentGrid), so none
 * of them repeat here (2026-12-05: rooms not shown before — exercise room,
 * treatment rooms, side facade). `sizes` follows each tile's span: the double
 * tiles asked for a quarter of the screen and came out soft.
 */
const DOUBLE = "(min-width: 1024px) 50vw, 100vw";
const SINGLE = "(min-width: 1024px) 28vw, 75vw";
const tiles: { key: PhotoKey; className: string; sizes: string; position?: string }[] = [
  { key: "salaExercicio", className: "col-span-2 aspect-[4/3] lg:row-span-2 lg:aspect-auto", sizes: DOUBLE },
  { key: "fachadaLado", className: "row-span-2 lg:aspect-auto", sizes: SINGLE, position: "50% 60%" },
  { key: "toalhas", className: "aspect-square lg:aspect-auto", sizes: SINGLE },
  { key: "espaco", className: "aspect-square lg:aspect-auto", sizes: SINGLE },
  { key: "salaClara", className: "col-span-2 aspect-[16/9] lg:aspect-auto", sizes: DOUBLE },
  { key: "salaBancada", className: "aspect-square lg:aspect-auto", sizes: SINGLE },
  { key: "bolas", className: "aspect-square lg:aspect-auto", sizes: SINGLE },
];

export async function GallerySection({ locale }: { locale: Locale }) {
  const t = await getTranslations({ locale, namespace: "cta" });
  const posts = await getInstagramPosts(9);

  return (
    <section id="galeria" aria-labelledby="gallery-title" className="scroll-mt-24 bg-paper py-20 lg:py-28">
      <div className="frame">
        <div className="mb-12 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <h2 id="gallery-title" {...rv(0)} className="split-title text-head">
              {tr(galleryPage.title, locale).light} <strong>{tr(galleryPage.title, locale).strong}</strong>
            </h2>
            <p {...rv(1)} className="mt-4 max-w-[52ch] text-lead text-soft">
              {tr(galleryPage.text, locale)}
            </p>
          </div>
          <div {...rv(2)}>
            <Button href={contact.social.instagram.url} external variant="line" icon={<InstagramIcon />}>
              {t("followInstagram")} {contact.social.instagram.handle}
            </Button>
          </div>
        </div>

        <ul className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4 lg:auto-rows-[15rem]">
          {tiles.map((tile, i) => (
            <li key={tile.key} {...rv(i % 4)} className={tile.className}>
              <Figure
                picture={photos[tile.key]}
                locale={locale}
                sizes={tile.sizes}
                position={tile.position}
                className="size-full rounded-card"
              />
            </li>
          ))}
        </ul>
      </div>
      {posts.length > 0 && (
        <InstagramFeed posts={posts} title={tr(galleryPage.instagramTitle, locale)} handle={contact.social.instagram.handle} />
      )}
    </section>
  );
}
