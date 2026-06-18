import Reveal from "./Reveal";
import SectionHeader from "./SectionHeader";
import { experience } from "@/lib/content";

export default function Experience() {
  return (
    <section id="work" className="mx-auto max-w-shell scroll-mt-24 px-6 py-24 md:py-32">
      <SectionHeader
        index="03"
        label="Experience"
        title="A track record built early."
        intro="Reverse chronological — from selling the future of money at Jeeves back to the two companies I founded."
      />

      <ol className="mt-14 space-y-0">
        {experience.map((job, i) => (
          <Reveal key={job.company} as="li" delay={i * 60}>
            <div className="group relative grid gap-x-8 gap-y-4 border-t border-line py-9 md:grid-cols-[200px_1fr] md:py-10">
              {/* gold spine marker */}
              <span
                className="absolute -top-px left-0 h-px w-12 bg-gold transition-all duration-300 group-hover:w-20"
                aria-hidden="true"
              />

              {/* Left: period + metric */}
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.14em] text-ink-faint">
                  {job.period}
                </p>
                <p className="mt-4 flex items-baseline gap-2">
                  <span className="tnum font-mono text-2xl font-medium text-gold">
                    {job.metric}
                  </span>
                </p>
                <p className="mt-1 text-xs leading-relaxed text-ink-faint">
                  {job.metricLabel}
                </p>
              </div>

              {/* Right: role detail */}
              <div>
                <h3 className="font-serif text-2xl leading-tight text-ink">
                  {job.role}
                </h3>
                <p className="mt-1 flex flex-wrap items-center gap-x-2 text-sm text-ink-muted">
                  <span className="text-ink">{job.company}</span>
                  <span className="text-line" aria-hidden="true">
                    ·
                  </span>
                  <span>{job.place}</span>
                </p>
                {job.descriptor ? (
                  <p className="mt-2 text-xs leading-relaxed text-ink-faint">
                    {job.descriptor}
                  </p>
                ) : null}
                <ul className="mt-5 space-y-2.5">
                  {job.points.map((point) => (
                    <li
                      key={point}
                      className="relative pl-5 text-sm leading-relaxed text-ink-muted"
                    >
                      <span
                        className="absolute left-0 top-2 h-1 w-1 rounded-full bg-ink-faint"
                        aria-hidden="true"
                      />
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>
        ))}
      </ol>
    </section>
  );
}
