import Reveal from "./Reveal";
import { profile } from "@/lib/content";

const links = [
  {
    label: "Email",
    value: profile.email,
    href: `mailto:${profile.email}`,
  },
  {
    label: "LinkedIn",
    value: "/in/isaiah-solomon",
    href: profile.linkedin,
  },
  {
    label: "GitHub",
    value: "@saisolomon",
    href: profile.github,
  },
];

export default function Contact() {
  const year = new Date().getFullYear();

  return (
    <footer id="contact" className="relative scroll-mt-24 overflow-hidden border-t border-line">
      {/* faint gold glow at the base */}
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-64 bg-[radial-gradient(60%_100%_at_50%_120%,rgba(232,185,74,0.14),transparent_70%)]"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-shell px-6 py-24 md:py-32">
        <div className="grid gap-12 md:grid-cols-[1.3fr_1fr] md:gap-16">
          {/* CTA column */}
          <div>
            <Reveal as="p" className="eyebrow">
              06 — Contact
            </Reveal>
            <Reveal
              as="h2"
              delay={80}
              className="mt-5 max-w-xl font-serif text-4xl leading-[1.05] tracking-tight text-ink sm:text-5xl md:text-[3.5rem]"
            >
              Let&apos;s talk markets, money, and what&apos;s next.
            </Reveal>
            <Reveal as="p" delay={140} className="mt-5 max-w-md text-base leading-relaxed text-ink-muted">
              Open to roles and conversations in fintech, sales, and business
              development — and always up for trading notes on stablecoins,
              payments, and building with AI.
            </Reveal>
            <Reveal delay={200}>
              <a
                href={`mailto:${profile.email}`}
                className="group mt-9 inline-flex items-center gap-2 rounded-full bg-gold px-7 py-4 text-sm font-medium text-bg shadow-[0_14px_36px_-12px_rgba(232,185,74,0.7)] transition-all hover:bg-gold-bright"
              >
                Email me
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
            </Reveal>
          </div>

          {/* Links column */}
          <Reveal delay={160}>
            <div className="space-y-0 border-t border-line">
              {links.map((link) => {
                const external = link.href.startsWith("http");
                return (
                  <a
                    key={link.label}
                    href={link.href}
                    target={external ? "_blank" : undefined}
                    rel={external ? "noopener noreferrer" : undefined}
                    className="group flex items-center justify-between gap-4 border-b border-line py-5 transition-colors hover:bg-surface/40"
                  >
                    <span className="flex flex-col">
                      <span className="font-mono text-[0.65rem] uppercase tracking-[0.18em] text-ink-faint">
                        {link.label}
                      </span>
                      <span className="mt-1 text-ink transition-colors group-hover:text-gold-bright">
                        {link.value}
                      </span>
                    </span>
                    <svg
                      className="h-4 w-4 shrink-0 text-ink-faint transition-all group-hover:translate-x-0.5 group-hover:text-gold"
                      viewBox="0 0 16 16"
                      fill="none"
                      aria-hidden="true"
                    >
                      <path
                        d="M5 11L11 5m0 0H6m5 0v5"
                        stroke="currentColor"
                        strokeWidth="1.4"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </a>
                );
              })}
              <div className="flex items-center justify-between gap-4 py-5">
                <span className="flex flex-col">
                  <span className="font-mono text-[0.65rem] uppercase tracking-[0.18em] text-ink-faint">
                    Location
                  </span>
                  <span className="mt-1 text-ink">{profile.location}</span>
                </span>
                <span className="font-mono text-xs text-ink-faint" aria-hidden="true">
                  EST · UTC−5
                </span>
              </div>
            </div>
          </Reveal>
        </div>

        {/* footer baseline */}
        <div className="mt-20 flex flex-col items-start justify-between gap-4 border-t border-line pt-8 sm:flex-row sm:items-center">
          <div className="flex items-center gap-2.5">
            <span className="grid h-7 w-7 place-items-center rounded-full border border-gold/40 bg-gold/5 font-serif text-xs text-gold">
              {profile.monogram}
            </span>
            <span className="text-sm text-ink-muted">
              {profile.name} · <span className="text-ink-faint">{profile.role}</span>
            </span>
          </div>
          <p className="font-mono text-xs text-ink-faint">
            © {year} — Built in {profile.location}
          </p>
        </div>
      </div>
    </footer>
  );
}
