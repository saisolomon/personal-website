import Reveal from "./Reveal";
import SectionHeader from "./SectionHeader";

export default function About() {
  return (
    <section id="about" className="mx-auto max-w-shell scroll-mt-24 px-6 py-24 md:py-32">
      <SectionHeader
        index="01"
        label="About"
        title="An operator working the frontier of money and AI."
      />

      <div className="mt-12 grid gap-12 md:grid-cols-[1.4fr_1fr] md:gap-16">
        <div className="space-y-5 text-base leading-relaxed text-ink-muted sm:text-[1.05rem]">
          <Reveal as="p">
            I started by selling things. At around 20 I founded{" "}
            <span className="text-ink">Sovereign Luxury International</span>,
            moving high-end watches and jewelry — Rolex, Omega, and other fine
            timepieces — to $7,500 in revenue. Then I founded{" "}
            <span className="text-ink">Midas Touch Real Estate Group</span>, a
            wholesaling business where I cold-called sellers, built a CRM of
            1,000+ contacts, and closed deals for $6,000 in assignment fees.
          </Reveal>
          <Reveal as="p" delay={80}>
            Today I&apos;m a{" "}
            <span className="text-ink">Sales Development Representative on the
            Stablecoin Sales Team at Jeeves</span>{" "}
            — a global fintech serving 5,000+ clients across 20+ countries —
            driving volume to Jeeves&apos; new stablecoin product,{" "}
            <span className="text-ink">Jeeves Instant Pay</span>. I&apos;m
            finishing a{" "}
            <span className="text-ink">B.S. in Finance</span> at the University of
            North Florida, graduating December 2026.
          </Reveal>
          <Reveal as="p" delay={140}>
            Alongside that, I&apos;m an obsessive AI builder — I ship{" "}
            <span className="text-ink">AI agents</span> and vibe-code with{" "}
            <span className="text-ink">Claude Code and Cursor</span>. The
            throughline across all of it is the same place I want to spend my
            career: where finance, payments, and AI meet.
          </Reveal>
        </div>

        {/* Side panel — the throughline */}
        <Reveal delay={120}>
          <div className="card-elev rounded-2xl border border-line bg-surface p-7">
            <p className="eyebrow">The throughline</p>
            <ul className="mt-6 space-y-6">
              {[
                {
                  k: "Two-time founder",
                  v: "Built and ran two companies before finishing my degree — luxury goods, then real estate.",
                },
                {
                  k: "Selling the future of money",
                  v: "SDR on Jeeves' Stablecoin Sales Team, driving volume to Jeeves Instant Pay.",
                },
                {
                  k: "AI builder",
                  v: "Ships AI agents and vibe-codes products with Claude Code and Cursor.",
                },
              ].map((item) => (
                <li key={item.k} className="relative pl-5">
                  <span
                    className="absolute left-0 top-1.5 h-1.5 w-1.5 rounded-full bg-gold"
                    aria-hidden="true"
                  />
                  <p className="text-sm font-medium text-ink">{item.k}</p>
                  <p className="mt-1 text-sm leading-relaxed text-ink-muted">
                    {item.v}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
