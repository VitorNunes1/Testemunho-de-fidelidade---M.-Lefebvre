'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import type { Dictionary } from '@/i18n/types';
import ArchivalImage from '../ArchivalImage';
import AnimatedCounter from '../AnimatedCounter';
import Emblem from '../Emblem';

const STAT_ICON_PATHS = [
  // countries (globe)
  'M12 3a9 9 0 100 18 9 9 0 000-18zM3 12h18M12 3c2.5 2.5 2.5 15.5 0 18M12 3c-2.5 2.5-2.5 15.5 0 18',
  // priories & houses (house)
  'M4 11l8-6 8 6M6 10v9h12v-9M10 19v-5h4v5',
  // mass centres (chapel/cross)
  'M12 3v4M10 5h4M5 21V9l7-3 7 3v12M9 21v-5h6v5',
  // priests (collar/figure)
  'M12 3a3.5 3.5 0 100 7 3.5 3.5 0 000-7zM5 21v-1a7 7 0 0114 0v1M12 10v6M10 13h4',
  // seminaries (temple/columns)
  'M4 9l8-5 8 5M5 9v8M10 9v8M14 9v8M19 9v8M3 21h18',
];

function StatIcon({ index, className = '' }: { index: number; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d={STAT_ICON_PATHS[index % STAT_ICON_PATHS.length]} />
    </svg>
  );
}

export default function Hero({ dict }: { dict: Dictionary }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const yPortrait = useTransform(scrollYProgress, [0, 1], ['0%', '-12%']);
  const opacity = useTransform(scrollYProgress, [0, 0.85], [1, 0]);

  return (
    <section ref={ref} id="home" className="grain relative min-h-screen overflow-hidden bg-graphite">
      {/* Deliberately soft, dark atmospheric backdrop — blur hides source resolution */}
      <div className="absolute inset-0 -z-10">
        <div className="h-full w-full scale-110 opacity-30 blur-[6px]">
          <ArchivalImage
            src="/images/lefebvre-hero.jpg"
            alt=""
            seed={7}
            priority
            grayscale
            sizes="100vw"
            className="h-full w-full"
            position="center 25%"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-graphite/80 via-graphite/70 to-graphite" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_40%,transparent_0%,rgba(10,10,10,0.65)_100%)]" />
        <Emblem className="pointer-events-none absolute -left-24 bottom-[-4rem] h-[42rem] w-auto opacity-[0.045]" />
      </div>

      <div className="relative z-10 mx-auto grid min-h-screen max-w-7xl grid-cols-1 items-center gap-12 px-6 pt-32 pb-20 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
        {/* Text column */}
        <motion.div style={{ opacity }}>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="kicker mb-6"
          >
            {dict.hero.kicker}
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="display-title text-5xl font-semibold leading-[1.03] text-ivory sm:text-6xl lg:text-7xl"
          >
            {dict.hero.title}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.6 }}
            className="body-serif mt-6 max-w-xl text-xl italic text-ivory/75 sm:text-2xl"
          >
            {dict.hero.subtitle}
          </motion.p>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.2, delay: 0.75 }}
            className="display-title mt-4 text-sm uppercase tracking-[0.3em] text-gold"
          >
            {dict.hero.motto}
          </motion.p>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.9 }}
            className="mt-10 flex flex-col gap-4 sm:flex-row"
          >
            <a
              href="#biography"
              className="group inline-flex items-center justify-center gap-3 bg-cardinal px-8 py-4 display-title text-xs uppercase tracking-[0.2em] text-ivory transition-colors hover:bg-wine"
            >
              {dict.hero.ctaPrimary}
              <span className="transition-transform group-hover:translate-x-1">→</span>
            </a>
            <a
              href="#mission"
              className="inline-flex items-center justify-center gap-3 border border-ivory/25 px-8 py-4 display-title text-xs uppercase tracking-[0.2em] text-ivory/85 transition-colors hover:border-ivory hover:bg-ivory/5"
            >
              {dict.hero.ctaSecondary}
            </a>
          </motion.div>
        </motion.div>

        {/* Portrait column — framed, sharp, never cropped */}
        <motion.div
          style={{ y: yPortrait, opacity }}
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.4, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="relative mx-auto w-full max-w-sm"
        >
          <div className="relative border border-gold/30 bg-graphite/40 p-3 shadow-relic">
            <ArchivalImage
              src="/images/lefebvre-hero.jpg"
              alt={dict.hero.title}
              seed={7}
              priority
              fit="cover"
              position="center top"
              grayscale
              sizes="(max-width: 1024px) 90vw, 40vw"
              className="aspect-[3/4] w-full"
            />
            <span className="pointer-events-none absolute inset-3 ring-1 ring-inset ring-ivory/10" />
          </div>
          <p className="mt-3 text-center text-[0.62rem] uppercase tracking-[0.25em] text-ivory/40">
            {dict.hero.kicker}
          </p>
        </motion.div>
      </div>

      {/* Statistics band */}
      <motion.div
        style={{ opacity }}
        className="relative z-10 mx-auto -mt-6 max-w-7xl px-6 pb-20"
      >
        <div className="grid grid-cols-2 gap-px border border-ivory/10 bg-ivory/10 sm:grid-cols-3 lg:grid-cols-5">
          {dict.hero.stats.map((stat, i) => (
            <div
              key={stat.label}
              className="group relative bg-graphite/80 px-5 py-7 text-center backdrop-blur-sm transition-colors duration-500 hover:bg-wine/20"
            >
              <span className="absolute inset-x-0 top-0 h-px scale-x-0 bg-gold transition-transform duration-500 group-hover:scale-x-100" />
              <StatIcon index={i} className="mx-auto mb-3 h-6 w-6 text-gold/70 transition-colors duration-500 group-hover:text-gold" />
              <p className="display-title text-3xl font-semibold text-cardinal transition-transform duration-500 group-hover:scale-110 sm:text-4xl">
                <AnimatedCounter value={stat.value} suffix={stat.suffix} />
              </p>
              <p className="mt-2 text-[0.62rem] uppercase tracking-[0.15em] text-ivory/55">{stat.label}</p>
            </div>
          ))}
        </div>
      </motion.div>

      <motion.div
        style={{ opacity }}
        className="pointer-events-none absolute inset-x-0 bottom-6 z-10 flex flex-col items-center gap-2 text-ivory/45"
      >
        <span className="text-[0.6rem] uppercase tracking-[0.3em]">{dict.hero.scroll}</span>
        <motion.span animate={{ y: [0, 8, 0] }} transition={{ repeat: Infinity, duration: 2 }} className="text-lg">
          ↓
        </motion.span>
      </motion.div>
    </section>
  );
}
