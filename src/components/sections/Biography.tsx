'use client';

import { useRef } from 'react';
import { motion, useScroll } from 'framer-motion';
import type { Dictionary } from '@/i18n/types';
import SectionHeading from '../SectionHeading';
import Reveal from '../Reveal';
import ArchivalImage from '../ArchivalImage';

export default function Biography({ dict }: { dict: Dictionary }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start center', 'end center'],
  });

  return (
    <section id="biography" className="relative bg-graphite py-28 sm:py-36">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading index="I" kicker={dict.bio.kicker} heading={dict.bio.heading} intro={dict.bio.intro} />

        <div ref={ref} className="relative mt-24">
          {/* Central spine */}
          <div className="absolute left-8 top-0 h-full w-px bg-ivory/10 md:left-1/2 md:-translate-x-1/2">
            <motion.div
              style={{ scaleY: scrollYProgress }}
              className="absolute inset-0 origin-top bg-gradient-to-b from-cardinal to-wine"
            />
          </div>

          <div className="space-y-16 md:space-y-28">
            {dict.bio.events.map((event, i) => {
              const left = i % 2 === 0;
              return (
                <div
                  key={event.year}
                  className="relative grid items-center gap-8 md:grid-cols-2"
                >
                  {/* Node */}
                  <div className="absolute left-8 top-2 z-10 -translate-x-1/2 md:left-1/2">
                    <span className="block h-4 w-4 rounded-full border-2 border-cardinal bg-graphite shadow-[0_0_0_4px_rgba(139,30,30,0.15)]" />
                  </div>

                  {/* Text block */}
                  <Reveal
                    className={`pl-16 md:pl-0 ${left ? 'md:order-1 md:pr-16 md:text-right' : 'md:order-2 md:pl-16'}`}
                  >
                    <span className="display-title text-5xl font-semibold text-cardinal/90 sm:text-6xl">
                      {event.year}
                    </span>
                    <h3 className="serif-title mt-3 text-2xl text-ivory sm:text-3xl">
                      {event.title}
                    </h3>
                    <p className="body-serif mt-4 text-base leading-relaxed text-ivory/65">
                      {event.text}
                    </p>
                    {event.quote && (
                      <p
                        className={`body-serif mt-5 border-cardinal/50 pl-4 text-sm italic text-ivory/75 ${
                          left ? 'md:border-l-0 md:border-r-2 md:pl-0 md:pr-4' : 'border-l-2'
                        }`}
                      >
                        {event.quote}
                      </p>
                    )}
                  </Reveal>

                  {/* Image block */}
                  <Reveal
                    delay={0.1}
                    className={`pl-16 md:pl-0 ${left ? 'md:order-2 md:pl-16' : 'md:order-1 md:pr-16'}`}
                  >
                    <ArchivalImage
                      src={`/images/bio-${i + 1}.jpg`}
                      alt={`${event.year} — ${event.title}`}
                      seed={i + 11}
                      fit="contain"
                      grayscale
                      sizes="(max-width: 768px) 90vw, 45vw"
                      className="aspect-[4/3] w-full border border-ivory/10 shadow-plate"
                    />
                  </Reveal>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
