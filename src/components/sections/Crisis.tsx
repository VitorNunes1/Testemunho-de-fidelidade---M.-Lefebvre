'use client';

import { motion } from 'framer-motion';
import type { Dictionary } from '@/i18n/types';
import SectionHeading from '../SectionHeading';
import Reveal from '../Reveal';
import Fleuron from '../Fleuron';

export default function Crisis({ dict }: { dict: Dictionary }) {
  return (
    <section id="crisis" className="parchment grain relative py-28 text-graphite sm:py-36">
      <div className="relative mx-auto max-w-7xl px-6">
        <SectionHeading
          index="II"
          kicker={dict.crisis.kicker}
          heading={dict.crisis.heading}
          intro={dict.crisis.intro}
          light
        />

        <div className="mt-20 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {dict.crisis.cards.map((card, i) => (
            <Reveal key={card.title} delay={i * 0.08}>
              <motion.article
                whileHover={{ y: -6 }}
                transition={{ duration: 0.4 }}
                className="group relative h-full border border-graphite/15 bg-ivory/60 p-8 shadow-plate"
              >
                <span className="display-title block text-5xl font-light text-cardinal/30">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <h3 className="serif-title mt-4 text-2xl text-graphite">{card.title}</h3>
                <div className="gold-rule my-5 w-12" />
                <p className="text-sm leading-relaxed text-stone">{card.text}</p>
              </motion.article>
            </Reveal>
          ))}
        </div>

        <Reveal className="mx-auto mt-20 max-w-3xl text-center">
          <Fleuron className="mb-6" tone="cardinal" />
          <p className="body-serif text-2xl italic leading-relaxed text-graphite/90 sm:text-3xl">
            {dict.crisis.closing}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
