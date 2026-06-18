import Reveal from "./Reveal";
import { stats } from "@/lib/content";

export default function Stats() {
  return (
    <section aria-label="Key figures" className="relative border-y border-line bg-surface/40">
      <div className="mx-auto max-w-shell px-6">
        <dl className="grid grid-cols-2 md:grid-cols-4">
          {stats.map((stat, i) => {
            // Mobile (2-up): left border on right column (odd index); bottom border on top row.
            // Desktop (4-up): left border on every cell except the first.
            const mobileLeft = i % 2 === 1 ? "border-l border-line pl-5" : "pr-5";
            const mobileBottom = i < 2 ? "border-b border-line" : "";
            const desktopLeft =
              i === 0 ? "md:border-l-0 md:pl-0" : "md:border-l md:border-line md:pl-7";
            return (
              <Reveal
                key={stat.label}
                delay={i * 90}
                className={[
                  "flex flex-col py-8 md:py-10 md:pr-7",
                  mobileLeft,
                  mobileBottom,
                  "md:border-b-0",
                  desktopLeft,
                ].join(" ")}
              >
                <dt className="sr-only">{stat.label}</dt>
                <dd className="tnum font-mono text-3xl font-medium tracking-tight text-gold sm:text-4xl md:text-[2.75rem]">
                  {stat.value}
                </dd>
                <p className="mt-2 text-sm font-medium text-ink">{stat.label}</p>
                <p className="mt-0.5 text-xs text-ink-faint">{stat.note}</p>
              </Reveal>
            );
          })}
        </dl>
      </div>
    </section>
  );
}
