'use client';

import type { Dictionary } from '@/i18n/types';
import SectionHeading from '../SectionHeading';
import Reveal from '../Reveal';
import ArchivalImage from '../ArchivalImage';

export default function Founding({ dict }: { dict: Dictionary }) {
  return (
    <section id="founding" className="relative bg-graphite py-28 sm:py-36">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading
          index="III"
          kicker={dict.founding.kicker}
          heading={dict.founding.heading}
          intro={dict.founding.intro}
        />

        <div className="mt-20 grid items-center gap-14 lg:grid-cols-2">
          <Reveal>
            <ArchivalImage
              src="/images/founding-econe.jpg"
              alt="Écône"
              seed={21}
              fit="contain"
              sizes="(max-width: 1024px) 90vw, 45vw"
              className="aspect-[4/5] w-full border border-ivory/10 shadow-relic"
            />
          </Reveal>

          <div className="space-y-6">
            {dict.founding.paragraphs.map((p, i) => (
              <Reveal key={i} delay={i * 0.1}>
                <p
                  className={`body-serif text-lg leading-relaxed text-ivory/70 ${
                    i === 0 ? 'drop-cap' : ''
                  }`}
                >
                  {p}
                </p>
              </Reveal>
            ))}
          </div>
        </div>

        {/* Pillars */}
        <div className="mt-24 grid gap-px border border-ivory/10 bg-ivory/10 sm:grid-cols-2 lg:grid-cols-4">
          {dict.founding.pillars.map((pillar, i) => (
            <Reveal key={pillar.title} delay={i * 0.08}>
              <div className="group h-full bg-graphite px-8 py-10 transition-colors hover:bg-wine/15">
                <span className="display-title text-xs uppercase tracking-[0.25em] text-cardinal">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <h3 className="serif-title mt-4 text-2xl text-ivory">{pillar.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-ivory/55">{pillar.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
