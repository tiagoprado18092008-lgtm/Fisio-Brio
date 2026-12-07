import { rv } from "@/lib/reveal";

/** Long text (legal pages): one comfortable reading column with clear section titles. */
export function ReadingSections({ sections }: { sections: { title: string; paragraphs: string[] }[] }) {
  return (
    <div className="frame py-16 lg:py-24">
      <div className="mx-auto grid max-w-3xl gap-12">
        {sections.map((s) => (
          <section key={s.title}>
            <h2 {...rv(0)} className="text-title text-ink">
              {s.title}
            </h2>
            <div className="mt-4">
              {s.paragraphs.map((p, i) => (
                <p key={i} {...rv(1)} className="mb-4 leading-relaxed text-soft">
                  {p}
                </p>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
