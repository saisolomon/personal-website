"use client";

import { Fragment, useEffect, useRef, useState } from "react";

type Segment = { text: string; gold?: boolean };

/**
 * Editorial masked word-reveal headline. Each word rises through an overflow
 * mask on mount, staggered by index. Screen readers get the full plain text
 * via aria-label; reduced-motion users see static text (handled in CSS).
 */
export default function MaskedHeadline({
  segments,
  className = "",
}: {
  segments: Segment[];
  className?: string;
}) {
  const [ready, setReady] = useState(false);
  const ref = useRef<HTMLHeadingElement | null>(null);

  useEffect(() => {
    // Trigger on the next frame so the initial (translated) state paints first.
    const raf = requestAnimationFrame(() => setReady(true));
    return () => cancelAnimationFrame(raf);
  }, []);

  const plain = segments.map((s) => s.text).join(" ");

  // Flatten to words while preserving which segment (and color) each belongs to.
  let wordIndex = 0;
  const rendered = segments.map((segment, si) => {
    const words = segment.text.split(" ");
    return (
      <Fragment key={si}>
        {si > 0 ? " " : null}
        <span className={segment.gold ? "italic text-gold" : undefined}>
          {words.map((word, wi) => {
            const delay = wordIndex * 55;
            wordIndex += 1;
            return (
              <Fragment key={wi}>
                {wi > 0 ? " " : null}
                <span className="word-mask" aria-hidden="true">
                  <span
                    className="word"
                    style={{ "--wd": `${delay}ms` } as React.CSSProperties}
                  >
                    {word}
                  </span>
                </span>
              </Fragment>
            );
          })}
        </span>
      </Fragment>
    );
  });

  return (
    <h1
      ref={ref}
      aria-label={plain}
      className={`reveal-line ${ready ? "reveal-ready" : ""} ${className}`}
    >
      {rendered}
    </h1>
  );
}
