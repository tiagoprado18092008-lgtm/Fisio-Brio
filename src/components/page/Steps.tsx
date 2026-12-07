import { rv } from "@/lib/reveal";

/** Numbered steps as white cards on a cyan band (how we work, how to leave a review). */
export function Steps({ id, title, steps }: { id: string; title: string; steps: { step?: string; text: string }[] }) {
  return (
    <section aria-labelledby={id} data-tone="cyan" className="bg-cyan py-20 text-ink lg:py-28">
      <div className="frame">
        <h2 id={id} {...rv(0)} className="split-title text-head">
          {title}
        </h2>
        <ol className="mt-12 grid gap-4 md:grid-cols-3 md:gap-5">
          {steps.map((s, i) => (
            <li key={i} {...rv(i)} className="rounded-card bg-paper p-7 shadow-chip">
              <span className="font-display text-numeral leading-none font-light text-cyan-deep">
                {String(i + 1).padStart(2, "0")}
              </span>
              {s.step && <h3 className="mt-6 text-title">{s.step}</h3>}
              <p className={s.step ? "mt-3 leading-relaxed text-soft" : "mt-6 text-lead leading-snug"}>{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
