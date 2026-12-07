import Image from "next/image";
import { InstagramIcon } from "@/components/ui/BrandIcons";
import type { InstagramPost } from "@/lib/instagram";
import { rv } from "@/lib/reveal";

/** The latest Instagram posts as a square grid, each linking to the post. */
export function InstagramFeed({ posts, title, handle }: { posts: InstagramPost[]; title: string; handle: string }) {
  return (
    <section aria-labelledby="ig-title" className="bg-paper py-20 lg:py-28">
      <div className="frame">
        <h2 id="ig-title" {...rv(0)} className="split-title mb-10 text-head">
          {title} <strong>{handle}</strong>
        </h2>
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4">
          {posts.map((p, i) => (
            <li key={p.id} {...rv(i % 3)}>
              <a
                href={p.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative block aspect-square overflow-hidden rounded-card bg-mist"
              >
                <Image
                  src={p.image}
                  alt={p.caption || handle}
                  fill
                  sizes="(min-width: 640px) 30vw, 50vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                />
                <span className="absolute right-3 bottom-3 inline-flex size-9 items-center justify-center rounded-full bg-paper/90 text-ink opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
                  <InstagramIcon size={16} />
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
