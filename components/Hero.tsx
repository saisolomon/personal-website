import Image from "next/image";
import MaskedHeadline from "./MaskedHeadline";
import { profile } from "@/lib/content";

export default function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden pt-32 sm:pt-36 md:pt-44"
      aria-label="Introduction"
    >
      {/* Atmosphere: dark-blue mesh glow + faint hairline grid */}
      <div className="mesh-glow" aria-hidden="true" />
      <div className="hero-grid" aria-hidden="true" />

      <div className="relative mx-auto grid max-w-shell items-center gap-12 px-6 pb-20 md:grid-cols-[1.25fr_0.9fr] md:gap-10 md:pb-28 lg:gap-16">
        {/* Left — type column */}
        <div className="hero-enter">
          <p className="eyebrow flex items-center gap-2.5">
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-gold shadow-[0_0_12px_rgba(232,185,74,0.8)]" />
            {profile.role}
          </p>

          <MaskedHeadline
            className="mt-6 font-serif text-[2.75rem] font-normal leading-[0.98] tracking-[-0.01em] text-ink sm:text-6xl md:text-[4.25rem] lg:text-[4.75rem]"
            segments={[
              { text: "I've built two companies —" },
              { text: "now I sell the future", gold: true },
              { text: "of money." },
            ]}
          />

          <p className="hero-fade mt-7 max-w-xl text-base leading-relaxed text-ink-muted sm:text-lg">
            I&apos;m {profile.name} — a finance student and two-time founder on
            the Stablecoin Sales Team at{" "}
            <span className="text-ink">Jeeves</span>, focused on{" "}
            <span className="text-ink">stablecoins</span>, cross-border payments,
            and the AI tools reshaping how business gets done.
          </p>

          <div className="hero-fade-2 mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
            <a
              href="#contact"
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-gold px-6 py-3.5 text-sm font-medium text-bg shadow-[0_12px_32px_-10px_rgba(232,185,74,0.7)] transition-all hover:bg-gold-bright"
            >
              Get in touch
              <svg
                className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                viewBox="0 0 16 16"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M3.5 8h9m0 0L8.5 4m4 4L8.5 12"
                  stroke="currentColor"
                  strokeWidth="1.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </a>
            <a
              href="#work"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-line bg-surface/60 px-6 py-3.5 text-sm font-medium text-ink transition-colors hover:border-gold/40 hover:bg-surface-2"
            >
              See my work
            </a>
          </div>

          {/* Location line */}
          <p className="hero-fade-2 mt-8 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs uppercase tracking-[0.16em] text-ink-faint">
            <span>{profile.location}</span>
            <span className="text-line" aria-hidden="true">
              /
            </span>
            <span>SDR · Stablecoin Sales, Jeeves</span>
          </p>
        </div>

        {/* Right — portrait */}
        <div className="hero-portrait relative mx-auto w-full max-w-[340px] md:max-w-none">
          <div className="relative">
            {/* gold hairline frame offset */}
            <div
              className="absolute -inset-2.5 -z-10 rounded-[1.6rem] border border-gold/25"
              aria-hidden="true"
            />
            <div className="absolute -right-3 -top-3 h-16 w-16 rounded-tr-[1.4rem] border-r border-t border-gold/40" aria-hidden="true" />
            <div className="absolute -bottom-3 -left-3 h-16 w-16 rounded-bl-[1.4rem] border-b border-l border-gold/40" aria-hidden="true" />

            <div className="portrait-elev overflow-hidden rounded-[1.4rem] border border-line bg-surface">
              <Image
                src="/isaiah.jpg"
                alt="Isaiah Solomon, finance student and two-time founder, in a navy suit"
                width={880}
                height={1140}
                priority
                sizes="(max-width: 768px) 80vw, 400px"
                className="h-full w-full object-cover"
              />
              {/* subtle navy wash to tie portrait into the palette */}
              <div
                className="pointer-events-none absolute inset-0 rounded-[1.4rem] bg-gradient-to-t from-bg/45 via-transparent to-transparent"
                aria-hidden="true"
              />
            </div>

            {/* floating company tag */}
            <div className="absolute -bottom-4 left-1/2 flex -translate-x-1/2 items-center gap-2 whitespace-nowrap rounded-full border border-line bg-surface/90 px-4 py-2 backdrop-blur-md card-elev md:-left-6 md:translate-x-0">
              <span className="font-serif text-sm text-gold">
                {profile.portraitTag.name}
              </span>
              <span className="font-mono text-[0.65rem] uppercase tracking-[0.16em] text-ink-faint">
                {profile.portraitTag.label}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
