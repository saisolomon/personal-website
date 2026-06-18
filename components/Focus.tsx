import Reveal from "./Reveal";
import SectionHeader from "./SectionHeader";
import { focus } from "@/lib/content";

export default function Focus() {
  return (
    <section
      id="focus"
      className="scroll-mt-24 border-t border-line bg-surface/30 py-24 md:py-32"
    >
      <div className="mx-auto max-w-shell px-6">
        <SectionHeader
          index="02"
          label="Focus"
          title="What I do."
          intro="Three disciplines, one throughline — understanding how value is sourced, priced, and moved."
        />

        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {focus.map((card, i) => (
            <Reveal key={card.title} delay={i * 110}>
              <article className="card-elev group flex h-full flex-col rounded-2xl border border-line bg-surface p-7 transition-colors duration-300 hover:border-gold/35">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs tracking-[0.18em] text-ink-faint">
                    {card.index}
                  </span>
                  <span
                    className="h-8 w-8 rounded-full border border-line transition-colors duration-300 group-hover:border-gold/50"
                    aria-hidden="true"
                  />
                </div>

                <h3 className="mt-6 font-serif text-2xl leading-tight text-ink">
                  {card.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                  {card.body}
                </p>

                <ul className="mt-6 flex flex-wrap gap-2 border-t border-line pt-6">
                  {card.skills.map((skill) => (
                    <li
                      key={skill}
                      className="rounded-full border border-line bg-bg/40 px-3 py-1 font-mono text-[0.7rem] tracking-wide text-ink-muted"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
