"use client";

import { useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";

/**
 * "Built for clinics / salons / lawyers…", cycling every couple of seconds.
 * Screen readers get the whole list once instead of a moving word.
 */
export function HeroTicker({ words }: { words: string[] }) {
  const reduce = useReducedMotion();
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (reduce) return;
    const timer = window.setInterval(
      () => setIndex((i) => (i + 1) % words.length),
      2200,
    );
    return () => window.clearInterval(timer);
  }, [reduce, words.length]);

  return (
    <p className="flex flex-wrap items-baseline gap-x-3 text-[clamp(1.25rem,2.4vw,2rem)] font-semibold tracking-[-0.03em]">
      <span className="text-foreground/60">Built for</span>
      <span className="sr-only">{words.join(", ")} and every other service business.</span>
      <span
        aria-hidden="true"
        className="relative inline-flex h-[1.3em] min-w-[12ch] overflow-hidden align-bottom"
      >
        <span
          key={words[index]}
          className="whitespace-nowrap text-brand-text underline decoration-2 underline-offset-[0.2em] motion-safe:animate-in motion-safe:fade-in-0 motion-safe:slide-in-from-bottom-[100%] motion-safe:duration-500"
        >
          {words[index]}.
        </span>
      </span>
    </p>
  );
}
