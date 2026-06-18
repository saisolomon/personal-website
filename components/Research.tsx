import Reveal from "./Reveal";
import SectionHeader from "./SectionHeader";
import { research } from "@/lib/content";

export default function Research() {
  return (
    <section
      id="research"
      className="scroll-mt-24 border-t border-line bg-surface/30 py-24 md:py-32"
    >
      <div className="mx-auto max-w-shell px-6">
        <SectionHeader
          index="04"
          label="Research & Focus"
          title="The future of money, up close."
          intro="Where my attention goes outside of work — research interests at the intersection of stablecoins, crypto, and the payment rails moving money across borders."
        />

        <div className="mt-14 grid gap-5 lg:grid-cols-3">
          {research.map((item, i) => (
            <Reveal key={item.title} delay={i * 110}>
              <article className="card-elev flex h-full flex-col rounded-2xl border border-line bg-surface p-7">
                <span className="w-fit rounded-full border border-gold/30 bg-gold/[0.07] px-3 py-1 font-mono text-[0.68rem] uppercase tracking-[0.14em] text-gold">
                  {item.tag}
                </span>

                <h3 className="mt-6 font-serif text-xl leading-tight text-ink">
                  {item.title}
                </h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-ink-muted">
                  {item.body}
                </p>

                <div className="mt-6 border-t border-line pt-5">
                  <p className="font-mono text-[0.65rem] uppercase tracking-[0.16em] text-ink-faint">
                    Currently exploring
                  </p>
                  <p className="mt-2 text-sm leading-snug text-ink">
                    {item.writing}
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={120}>
          <p className="mt-10 text-sm text-ink-faint">
            Want to trade notes on any of this?{" "}
            <a href="#contact" className="link-draw text-gold">
              Reach out
            </a>{" "}
            — always up for a conversation.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
