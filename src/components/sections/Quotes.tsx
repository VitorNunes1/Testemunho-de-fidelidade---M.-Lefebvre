'use client';

import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import type { Dictionary } from '@/i18n/types';
import Reveal from '../Reveal';

export default function Quotes({ dict }: { dict: Dictionary }) {
  const items = dict.quotes.items;
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);

  const go = useCallback(
    (dir: number) => {
      setDirection(dir);
      setIndex((prev) => (prev + dir + items.length) % items.length);
    },
    [items.length],
  );

  useEffect(() => {
    const t = setInterval(() => go(1), 8000);
    return () => clearInterval(t);
  }, [go]);

  const quote = items[index];

  return (
    <section id="quotes" className="relative overflow-hidden bg-graphite py-28 sm:py-36">
      {/* Oversized watermark glyph */}
      <span
        aria-hidden
        className="cormorant pointer-events-none absolute left-1/2 top-10 -translate-x-1/2 select-none text-[28rem] leading-none text-cardinal/10"
        style={{ fontFamily: 'var(--font-cormorant), serif' }}
      >
        “
      </span>

      <div className="relative mx-auto max-w-4xl px-6 text-center">
        <Reveal>
          <div className="mb-5 flex items-center justify-center gap-3">
            <span className="h-px w-8 bg-gold/40" />
            <span className="display-title text-xs tracking-[0.35em] text-gold">VIII</span>
            <span className="h-px w-8 bg-gold/40" />
          </div>
          <p className="kicker mb-10">{dict.quotes.kicker}</p>
        </Reveal>

        <div className="relative min-h-[16rem]">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.figure
              key={index}
              custom={direction}
              initial={{ opacity: 0, x: direction * 60 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: direction * -60 }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            >
              <blockquote className="serif-title text-balance text-3xl font-light leading-snug text-ivory sm:text-4xl md:text-5xl">
                “{quote.text}”
              </blockquote>
              <figcaption className="mt-8 text-[0.7rem] uppercase tracking-[0.25em] text-cardinal">
                — {quote.source}
              </figcaption>
            </motion.figure>
          </AnimatePresence>
        </div>

        {/* Controls */}
        <div className="mt-12 flex items-center justify-center gap-6">
          <button
            onClick={() => go(-1)}
            className="border border-ivory/20 p-3 text-ivory/70 transition-colors hover:border-cardinal hover:text-ivory"
            aria-label="Previous"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M15 6l-6 6 6 6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>

          <div className="flex gap-2">
            {items.map((_, i) => (
              <button
                key={i}
                onClick={() => {
                  setDirection(i > index ? 1 : -1);
                  setIndex(i);
                }}
                className={`h-1.5 rounded-full transition-all duration-500 ${
                  i === index ? 'w-8 bg-cardinal' : 'w-1.5 bg-ivory/25'
                }`}
                aria-label={`Quote ${i + 1}`}
              />
            ))}
          </div>

          <button
            onClick={() => go(1)}
            className="border border-ivory/20 p-3 text-ivory/70 transition-colors hover:border-cardinal hover:text-ivory"
            aria-label="Next"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M9 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
}
