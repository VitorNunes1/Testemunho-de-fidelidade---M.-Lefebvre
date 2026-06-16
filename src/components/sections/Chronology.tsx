'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import type { ChronologyEvent, Dictionary } from '@/i18n/types';
import SectionHeading from '../SectionHeading';

export default function Chronology({ dict }: { dict: Dictionary }) {
  const events = dict.chronology.events;
  const scrollRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [active, setActive] = useState<string>(events[0].decade);

  const decades = useMemo(() => {
    const seen: string[] = [];
    for (const e of events) if (!seen.includes(e.decade)) seen.push(e.decade);
    return seen;
  }, [events]);

  const scrollToIndex = useCallback((idx: number) => {
    const el = itemRefs.current[idx];
    const container = scrollRef.current;
    if (el && container) {
      const left = el.offsetLeft - container.clientWidth / 2 + el.clientWidth / 2;
      container.scrollTo({ left, behavior: 'smooth' });
    }
  }, []);

  const scrollToDecade = (decade: string) => {
    setActive(decade);
    scrollToIndex(events.findIndex((e) => e.decade === decade));
  };

  const nudge = (dir: number) => scrollRef.current?.scrollBy({ left: dir * 380, behavior: 'smooth' });

  useEffect(() => {
    const container = scrollRef.current;
    if (!container) return;
    const onScroll = () => {
      const center = container.scrollLeft + container.clientWidth / 2;
      let nearest = 0;
      let best = Infinity;
      itemRefs.current.forEach((el, i) => {
        if (!el) return;
        const c = el.offsetLeft + el.clientWidth / 2;
        const d = Math.abs(c - center);
        if (d < best) {
          best = d;
          nearest = i;
        }
      });
      setActive(events[nearest].decade);
    };
    container.addEventListener('scroll', onScroll, { passive: true });
    return () => container.removeEventListener('scroll', onScroll);
  }, [events]);

  return (
    <section id="chronology" className="grain relative bg-[#141414] py-28 sm:py-36">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading
          index="IX"
          kicker={dict.chronology.kicker}
          heading={dict.chronology.heading}
          intro={dict.chronology.intro}
        />

        {/* Decade navigation */}
        <div className="mt-14 flex flex-wrap items-center justify-center gap-2">
          {decades.map((d) => (
            <button
              key={d}
              onClick={() => scrollToDecade(d)}
              className={`display-title border px-4 py-2 text-xs tracking-[0.18em] transition-all duration-300 ${
                active === d
                  ? 'border-cardinal bg-cardinal text-ivory shadow-[0_0_20px_-6px_rgba(139,30,30,0.8)]'
                  : 'border-ivory/15 text-ivory/55 hover:border-gold/50 hover:text-ivory/85'
              }`}
            >
              {d}s
            </button>
          ))}
        </div>
      </div>

      {/* Horizontal timeline */}
      <div className="relative mt-16">
        <button
          onClick={() => nudge(-1)}
          className="absolute left-3 top-1/2 z-20 hidden -translate-y-1/2 border border-ivory/20 bg-graphite/80 p-3 text-ivory/70 backdrop-blur-sm transition-colors hover:border-gold hover:text-ivory md:block"
          aria-label="Previous"
        >
          <Chevron dir="left" />
        </button>
        <button
          onClick={() => nudge(1)}
          className="absolute right-3 top-1/2 z-20 hidden -translate-y-1/2 border border-ivory/20 bg-graphite/80 p-3 text-ivory/70 backdrop-blur-sm transition-colors hover:border-gold hover:text-ivory md:block"
          aria-label="Next"
        >
          <Chevron dir="right" />
        </button>

        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-20 bg-gradient-to-r from-[#141414] to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-20 bg-gradient-to-l from-[#141414] to-transparent" />

        <div
          ref={scrollRef}
          className="no-scrollbar flex snap-x snap-mandatory overflow-x-auto scroll-smooth px-[max(1.5rem,calc((100vw-78rem)/2))] py-2"
        >
          <div className="relative flex">
            {/* Central rail — fixed at the vertical centre of every column's middle band */}
            <span className="absolute left-0 right-0 top-[13.5rem] h-px bg-gradient-to-r from-transparent via-cardinal/70 to-transparent" />

            {events.map((event, i) => {
              const above = i % 2 === 0;
              const isActive = event.decade === active;
              return (
                <div
                  key={event.year + event.title}
                  ref={(el) => {
                    itemRefs.current[i] = el;
                  }}
                  className="relative flex w-[230px] shrink-0 snap-center flex-col sm:w-[256px]"
                >
                  {/* Top zone (fixed height) */}
                  <div className="flex h-48 items-end justify-center pb-3">
                    {above && <Card event={event} />}
                  </div>

                  {/* Rail zone (fixed height) */}
                  <div className="relative flex h-12 items-center justify-center">
                    {/* connector */}
                    <span
                      className={`absolute left-1/2 w-px -translate-x-1/2 bg-cardinal/40 ${
                        above ? 'bottom-1/2 h-6' : 'top-1/2 h-6'
                      }`}
                    />
                    {/* year marker */}
                    <motion.span
                      initial={{ scale: 0.9, opacity: 0 }}
                      whileInView={{ scale: 1, opacity: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                      className={`display-title relative z-10 border px-3 py-1 text-sm tracking-[0.05em] transition-colors duration-300 ${
                        isActive
                          ? 'border-cardinal bg-cardinal text-ivory'
                          : 'border-gold/40 bg-[#141414] text-gold'
                      }`}
                    >
                      {event.year}
                    </motion.span>
                  </div>

                  {/* Bottom zone (fixed height) */}
                  <div className="flex h-48 items-start justify-center pt-3">
                    {!above && <Card event={event} />}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

function Card({ event }: { event: ChronologyEvent }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className="mx-2.5 flex h-40 w-full flex-col justify-center border border-ivory/10 bg-graphite/70 p-5 transition-colors duration-300 hover:border-gold/40 hover:bg-graphite"
    >
      <h3 className="serif-title text-lg leading-tight text-ivory">{event.title}</h3>
      <div className="gold-rule my-3 w-8 opacity-60" />
      <p className="text-xs leading-relaxed text-ivory/55">{event.text}</p>
    </motion.div>
  );
}

function Chevron({ dir }: { dir: 'left' | 'right' }) {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path
        d={dir === 'left' ? 'M15 6l-6 6 6 6' : 'M9 6l6 6-6 6'}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
