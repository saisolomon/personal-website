import Reveal from "./Reveal";
import SectionHeader from "./SectionHeader";
import { education } from "@/lib/content";

export default function Education() {
  return (
    <section
      id="education"
      className="mx-auto max-w-shell scroll-mt-24 px-6 py-24 md:py-32"
    >
      <SectionHeader
        index="05"
        label="Education & Credentials"
        title="The foundation."
      />

      <div className="mt-12 divide-y divide-line border-y border-line">
        {education.map((item, i) => (
          <Reveal key={item.credential} delay={i * 80}>
            <div className="grid grid-cols-[auto_1fr] items-baseline gap-x-5 gap-y-1 py-7 md:grid-cols-[auto_1fr_auto] md:gap-x-8">
              <span className="font-mono text-xs text-ink-faint">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div>
                <h3 className="font-serif text-xl leading-tight text-ink sm:text-2xl">
                  {item.credential}
                </h3>
                <p className="mt-1 text-sm text-ink-muted">{item.org}</p>
              </div>
              <p className="col-span-2 mt-1 font-mono text-xs uppercase tracking-[0.12em] text-gold md:col-span-1 md:mt-0 md:text-right">
                {item.meta}
              </p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
