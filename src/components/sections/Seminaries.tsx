'use client';

import { motion } from 'framer-motion';
import type { Dictionary } from '@/i18n/types';
import SectionHeading from '../SectionHeading';
import Reveal from '../Reveal';
import ArchivalImage from '../ArchivalImage';

export default function Seminaries({ dict }: { dict: Dictionary }) {
  return (
    <section id="seminaries" className="relative bg-graphite py-28 sm:py-36">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading
          index="V"
          kicker={dict.seminaries.kicker}
          heading={dict.seminaries.heading}
          intro={dict.seminaries.intro}
        />

        <div className="mt-20 grid gap-8 md:grid-cols-2">
          {dict.seminaries.cards.map((card, i) => (
            <Reveal key={card.name} delay={i * 0.1}>
              <motion.article
                whileHover={{ y: -8 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                className="group relative h-full overflow-hidden border border-ivory/10 bg-[#161616] shadow-plate"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <ArchivalImage
                    src={`/images/seminary-${i + 1}.jpg`}
                    alt={card.name}
                    seed={i + 31}
                    fit="contain"
                    grayscale
                    sizes="(max-width: 768px) 90vw, 45vw"
                    className="h-full w-full"
                  />
                  <span className="absolute right-4 top-4 z-10 border border-ivory/25 bg-graphite/80 px-3 py-1 text-[0.6rem] uppercase tracking-[0.18em] text-ivory/80 backdrop-blur-sm">
                    {dict.seminaries.foundedLabel} {card.founded}
                  </span>
                </div>

                <div className="p-8">
                  <p className="kicker mb-2">{card.place}</p>
                  <h3 className="serif-title text-3xl text-ivory">{card.name}</h3>
                  <div className="gold-rule my-5 w-12" />
                  <p className="body-serif text-base leading-relaxed text-ivory/65">{card.history}</p>

                  <ul className="mt-6 flex flex-wrap gap-2">
                    {card.facts.map((fact) => (
                      <li
                        key={fact}
                        className="border border-cardinal/30 bg-cardinal/10 px-3 py-1 text-[0.6rem] uppercase tracking-[0.12em] text-ivory/70"
                      >
                        {fact}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
