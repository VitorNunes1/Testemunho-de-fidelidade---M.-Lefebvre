'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import type { Dictionary } from '@/i18n/types';
import SectionHeading from '../SectionHeading';
import Reveal from '../Reveal';
import ArchivalImage from '../ArchivalImage';

interface Item {
  id: number;
  category: string;
  tall: boolean;
}

// Each plate mapped to the category that actually matches its subject.
const ITEMS: Item[] = [
  { id: 0, category: 'lefebvre', tall: true },
  { id: 1, category: 'lefebvre', tall: false },
  { id: 2, category: 'ordinations', tall: false },
  { id: 3, category: 'churches', tall: true },
  { id: 4, category: 'events', tall: false },
  { id: 5, category: 'ordinations', tall: false },
  { id: 6, category: 'lefebvre', tall: false },
  { id: 7, category: 'lefebvre', tall: true },
  { id: 8, category: 'lefebvre', tall: false },
  { id: 9, category: 'missions', tall: false },
  { id: 10, category: 'seminaries', tall: true },
  { id: 11, category: 'events', tall: false },
  { id: 12, category: 'events', tall: false },
  { id: 13, category: 'churches', tall: false },
  { id: 14, category: 'events', tall: true },
  { id: 15, category: 'missions', tall: false },
];

export default function Gallery({ dict }: { dict: Dictionary }) {
  const [filter, setFilter] = useState<string>('all');
  const [lightbox, setLightbox] = useState<Item | null>(null);

  const visible = filter === 'all' ? ITEMS : ITEMS.filter((it) => it.category === filter);

  const labelFor = (id: string) => dict.gallery.categories.find((c) => c.id === id)?.label ?? id;

  return (
    <section id="gallery" className="grain relative bg-[#141414] py-28 sm:py-36">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading index="VI" kicker={dict.gallery.kicker} heading={dict.gallery.heading} intro={dict.gallery.intro} />

        <Reveal className="mt-14 flex flex-wrap justify-center gap-2">
          <FilterChip active={filter === 'all'} onClick={() => setFilter('all')}>
            {dict.gallery.all}
          </FilterChip>
          {dict.gallery.categories.map((c) => (
            <FilterChip key={c.id} active={filter === c.id} onClick={() => setFilter(c.id)}>
              {c.label}
            </FilterChip>
          ))}
        </Reveal>

        <motion.div layout className="mt-12 grid auto-rows-[210px] grid-cols-2 gap-3 md:grid-cols-4">
          <AnimatePresence>
            {visible.map((item) => (
              <motion.button
                layout
                key={item.id}
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.92 }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                onClick={() => setLightbox(item)}
                className={`group relative overflow-hidden border border-ivory/10 transition-colors hover:border-cardinal/50 ${
                  item.tall ? 'row-span-2' : ''
                }`}
              >
                <ArchivalImage
                  src={`/images/gallery-${item.id}.jpg`}
                  alt={labelFor(item.category)}
                  seed={item.id + 41}
                  fit="contain"
                  grayscale
                  sizes="(max-width: 768px) 50vw, 25vw"
                  className="h-full w-full"
                />
                <div className="absolute inset-0 z-10 flex items-end bg-gradient-to-t from-graphite/90 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                  <span className="p-4 text-[0.6rem] uppercase tracking-[0.18em] text-ivory/85">
                    {labelFor(item.category)}
                  </span>
                </div>
              </motion.button>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightbox(null)}
            className="fixed inset-0 z-[60] flex items-center justify-center bg-graphite/96 p-6 backdrop-blur-md"
          >
            <button
              onClick={() => setLightbox(null)}
              className="absolute right-6 top-6 border border-ivory/20 p-2 text-ivory/80 transition-colors hover:border-cardinal"
              aria-label="Close"
            >
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
              </svg>
            </button>
            <motion.div
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.92, opacity: 0 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-2xl"
            >
              <ArchivalImage
                src={`/images/gallery-${lightbox.id}.jpg`}
                alt={labelFor(lightbox.category)}
                caption={labelFor(lightbox.category)}
                seed={lightbox.id + 41}
                fit="contain"
                sizes="90vw"
                className="h-[78vh] w-full border border-ivory/15 shadow-relic"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

function FilterChip({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      onClick={onClick}
      className={`border px-4 py-2 text-[0.62rem] uppercase tracking-[0.15em] transition-colors ${
        active
          ? 'border-cardinal bg-cardinal/20 text-ivory'
          : 'border-ivory/15 text-ivory/55 hover:border-ivory/40 hover:text-ivory/80'
      }`}
    >
      {children}
    </button>
  );
}
