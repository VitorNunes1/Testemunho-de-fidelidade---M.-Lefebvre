'use client';

import type { Dictionary } from '@/i18n/types';
import SectionHeading from '../SectionHeading';
import Reveal from '../Reveal';
import AnimatedCounter from '../AnimatedCounter';

export default function Legacy({ dict }: { dict: Dictionary }) {
  return (
    <section id="legacy" className="grain relative overflow-hidden bg-wine/95 py-28 sm:py-36">
      <div
        aria-hidden
        className="absolute inset-0 bg-[radial-gradient(circle_at_50%_-10%,rgba(248,246,242,0.12),transparent_60%)]"
      />
      <div className="relative mx-auto max-w-7xl px-6">
        <SectionHeading index="X" kicker={dict.legacy.kicker} heading={dict.legacy.heading} intro={dict.legacy.intro} />

        <div className="mt-20 grid gap-px border border-ivory/15 bg-ivory/15 sm:grid-cols-2 lg:grid-cols-4">
          {dict.legacy.metrics.map((metric, i) => (
            <Reveal key={metric.label} delay={i * 0.1}>
              <div className="bg-wine px-8 py-12 text-center">
                <p className="display-title text-5xl font-semibold text-ivory sm:text-6xl">
                  <AnimatedCounter value={metric.value} suffix={metric.suffix} />
                </p>
                <div className="ornament my-5 text-ivory/40">
                  <span className="text-[0.6rem]">✦</span>
                </div>
                <p className="text-[0.65rem] uppercase tracking-[0.18em] text-ivory/70">
                  {metric.label}
                </p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal className="mx-auto mt-20 max-w-3xl text-center">
          <p className="body-serif text-2xl italic leading-relaxed text-ivory sm:text-3xl">
            {dict.legacy.closing}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
