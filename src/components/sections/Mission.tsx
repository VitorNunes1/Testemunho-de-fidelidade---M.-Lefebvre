'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import type { Dictionary } from '@/i18n/types';
import SectionHeading from '../SectionHeading';
import Reveal from '../Reveal';

// Stylised, recognisable continent silhouettes on a 1000×520 viewBox.
const CONTINENT_PATHS: Record<string, string> = {
  'north-america':
    'M70 70 L210 55 L250 95 L235 150 L260 175 L225 200 L195 250 L165 235 L175 190 L140 175 L150 130 L95 120 Z',
  'south-america':
    'M250 290 L300 280 L325 330 L310 400 L280 460 L255 430 L260 370 L235 340 Z',
  europe:
    'M470 80 L545 70 L560 105 L535 120 L555 145 L515 150 L500 125 L470 130 Z',
  africa:
    'M480 175 L575 165 L600 215 L585 285 L545 345 L505 320 L495 255 L470 215 Z',
  asia:
    'M580 70 L820 60 L880 110 L850 170 L780 195 L690 175 L640 200 L615 150 L575 130 Z',
  oceania:
    'M790 330 L880 320 L905 360 L865 395 L805 380 Z',
};

// Approximate label / marker anchors.
const ANCHORS: Record<string, { x: number; y: number }> = {
  'north-america': { x: 165, y: 150 },
  'south-america': { x: 282, y: 370 },
  europe: { x: 515, y: 108 },
  africa: { x: 535, y: 255 },
  asia: { x: 730, y: 130 },
  oceania: { x: 850, y: 358 },
};

export default function Mission({ dict }: { dict: Dictionary }) {
  const [active, setActive] = useState(dict.mission.continents[0].id);
  const current = dict.mission.continents.find((c) => c.id === active)!;

  return (
    <section id="mission" className="grain relative bg-[#141414] py-28 sm:py-36">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading
          index="IV"
          kicker={dict.mission.kicker}
          heading={dict.mission.heading}
          intro={dict.mission.intro}
        />

        <div className="mt-20 grid gap-10 lg:grid-cols-[1.7fr_1fr]">
          {/* Map */}
          <Reveal className="relative">
            <div className="relative overflow-hidden border border-ivory/10 bg-graphite/60 p-4">
              {/* Faint graticule */}
              <svg viewBox="0 0 1000 520" className="w-full" role="img" aria-label="Carte du monde">
                <defs>
                  <pattern id="dots" width="14" height="14" patternUnits="userSpaceOnUse">
                    <circle cx="1.5" cy="1.5" r="1" fill="rgba(229,229,229,0.06)" />
                  </pattern>
                </defs>
                <rect width="1000" height="520" fill="url(#dots)" />

                {dict.mission.continents.map((c) => {
                  const isActive = c.id === active;
                  return (
                    <g key={c.id} onClick={() => setActive(c.id)} className="cursor-pointer">
                      <motion.path
                        d={CONTINENT_PATHS[c.id]}
                        initial={false}
                        animate={{
                          fill: isActive ? 'rgba(139,30,30,0.85)' : 'rgba(229,229,229,0.10)',
                          stroke: isActive ? '#8B1E1E' : 'rgba(229,229,229,0.25)',
                        }}
                        transition={{ duration: 0.5 }}
                        strokeWidth={1.2}
                        className="transition-colors"
                        onMouseEnter={() => setActive(c.id)}
                      />
                      {/* Marker */}
                      <motion.circle
                        cx={ANCHORS[c.id].x}
                        cy={ANCHORS[c.id].y}
                        r={isActive ? 7 : 4}
                        fill={isActive ? '#F8F6F2' : '#8B1E1E'}
                        animate={{ scale: isActive ? [1, 1.4, 1] : 1 }}
                        transition={{ duration: 1.6, repeat: isActive ? Infinity : 0 }}
                      />
                      <text
                        x={ANCHORS[c.id].x}
                        y={ANCHORS[c.id].y - 14}
                        textAnchor="middle"
                        className="pointer-events-none select-none"
                        fill={isActive ? '#F8F6F2' : 'rgba(229,229,229,0.55)'}
                        style={{ fontSize: 13, fontFamily: 'var(--font-cinzel), serif', letterSpacing: '0.1em' }}
                      >
                        {c.name}
                      </text>
                    </g>
                  );
                })}
              </svg>
              <p className="mt-2 text-center text-[0.62rem] uppercase tracking-[0.25em] text-ivory/35">
                {dict.mission.hint}
              </p>
            </div>
          </Reveal>

          {/* Detail panel */}
          <div className="relative min-h-[20rem] border border-cardinal/20 bg-graphite/60 p-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.45 }}
              >
                <p className="kicker mb-3">{dict.mission.kicker}</p>
                <h3 className="serif-title text-4xl text-ivory">{current.name}</h3>
                <div className="gold-rule my-5 w-16" />
                <p className="body-serif text-base leading-relaxed text-ivory/65">{current.blurb}</p>

                <div
                  className={`mt-8 grid gap-px border border-ivory/10 bg-ivory/10 ${
                    current.stats.length === 2 ? 'grid-cols-2' : 'grid-cols-3'
                  }`}
                >
                  {current.stats.map((s) => (
                    <div key={s.label} className="bg-graphite px-3 py-5 text-center">
                      <p className="display-title text-2xl font-semibold text-cardinal">{s.value}</p>
                      <p className="mt-1 text-[0.55rem] uppercase tracking-[0.12em] text-ivory/50">
                        {s.label}
                      </p>
                    </div>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Continent selector chips */}
            <div className="mt-8 flex flex-wrap gap-2">
              {dict.mission.continents.map((c) => (
                <button
                  key={c.id}
                  onClick={() => setActive(c.id)}
                  className={`border px-3 py-1.5 text-[0.6rem] uppercase tracking-[0.12em] transition-colors ${
                    c.id === active
                      ? 'border-cardinal bg-cardinal/20 text-ivory'
                      : 'border-ivory/15 text-ivory/55 hover:border-ivory/40'
                  }`}
                >
                  {c.name}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
