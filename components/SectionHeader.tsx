import Reveal from "./Reveal";

export default function SectionHeader({
  index,
  label,
  title,
  intro,
}: {
  index: string;
  label: string;
  title: string;
  intro?: string;
}) {
  return (
    <div className="max-w-2xl">
      <Reveal className="flex items-center gap-3">
        <span className="eyebrow">
          {index} — {label}
        </span>
        <span className="h-px flex-1 bg-line sm:w-24 sm:flex-none" aria-hidden="true" />
      </Reveal>
      <Reveal
        as="h2"
        delay={80}
        className="mt-5 font-serif text-3xl leading-[1.08] tracking-tight text-ink sm:text-4xl md:text-5xl"
      >
        {title}
      </Reveal>
      {intro ? (
        <Reveal as="p" delay={140} className="mt-4 text-base leading-relaxed text-ink-muted sm:text-lg">
          {intro}
        </Reveal>
      ) : null}
    </div>
  );
}
