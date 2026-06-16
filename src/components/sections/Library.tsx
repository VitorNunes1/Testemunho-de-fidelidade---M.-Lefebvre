'use client';

import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import type { Dictionary, LibraryDoc } from '@/i18n/types';
import SectionHeading from '../SectionHeading';
import Reveal from '../Reveal';

export default function Library({ dict }: { dict: Dictionary }) {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<string>('all');
  const [selected, setSelected] = useState<LibraryDoc | null>(null);

  const categories = useMemo(
    () => Array.from(new Set(dict.library.docs.map((d) => d.category))),
    [dict.library.docs],
  );

  const filtered = dict.library.docs.filter((doc) => {
    const matchesCat = category === 'all' || doc.category === category;
    const q = query.trim().toLowerCase();
    const matchesQuery =
      !q ||
      doc.title.toLowerCase().includes(q) ||
      doc.summary.toLowerCase().includes(q) ||
      (doc.author?.toLowerCase().includes(q) ?? false) ||
      doc.year.includes(q);
    return matchesCat && matchesQuery;
  });

  return (
    <section id="library" className="parchment grain relative py-28 text-graphite sm:py-36">
      <div className="relative mx-auto max-w-7xl px-6">
        <SectionHeading
          index="VII"
          kicker={dict.library.kicker}
          heading={dict.library.heading}
          intro={dict.library.intro}
          light
        />

        {/* Search */}
        <Reveal className="mx-auto mt-14 max-w-2xl">
          <div className="relative">
            <svg
              className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-stone"
              width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"
            >
              <circle cx="11" cy="11" r="7" />
              <path d="M20 20l-3.5-3.5" strokeLinecap="round" />
            </svg>
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={dict.library.searchPlaceholder}
              className="w-full border border-graphite/20 bg-ivory/70 py-3 pl-11 pr-4 text-sm text-graphite placeholder:text-stone/60 focus:border-cardinal focus:outline-none"
            />
          </div>
        </Reveal>

        {/* Category chips with counts */}
        <Reveal className="mx-auto mt-5 flex max-w-4xl flex-wrap justify-center gap-2">
          <CatChip active={category === 'all'} onClick={() => setCategory('all')}>
            {dict.library.allCategories} · {dict.library.docs.length}
          </CatChip>
          {categories.map((c) => (
            <CatChip key={c} active={category === c} onClick={() => setCategory(c)}>
              {c} · {dict.library.docs.filter((d) => d.category === c).length}
            </CatChip>
          ))}
        </Reveal>

        <p className="mt-6 text-center text-xs uppercase tracking-[0.15em] text-stone/70">
          {filtered.length} {dict.library.resultsLabel}
        </p>

        {/* Results */}
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {filtered.map((doc, i) => (
              <motion.article
                layout
                key={doc.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.5, delay: i * 0.03 }}
                onClick={() => setSelected(doc)}
                className="group flex cursor-pointer gap-5 border border-graphite/15 bg-ivory/60 p-6 shadow-plate transition-colors hover:border-cardinal/50"
              >
                <div className="flex w-12 shrink-0 flex-col items-center justify-center border-r border-graphite/15 pr-4">
                  <svg width="22" height="28" viewBox="0 0 24 28" className="text-cardinal/70">
                    <path d="M4 2h12l4 4v20H4z" fill="none" stroke="currentColor" strokeWidth="1.4" />
                    <path d="M8 11h8M8 16h8M8 21h5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
                  </svg>
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-3">
                    <span className="text-[0.6rem] uppercase tracking-[0.15em] text-cardinal">{doc.category}</span>
                    <span className="text-[0.6rem] text-stone/60">· {doc.year}</span>
                  </div>
                  <h3 className="serif-title mt-2 text-xl text-graphite">{doc.title}</h3>
                  {doc.author && <p className="mt-1 text-xs italic text-stone/80">{doc.author}</p>}
                  <p className="mt-2 text-sm leading-relaxed text-stone">{doc.summary}</p>
                  <span className="link-underline mt-4 inline-block text-[0.65rem] uppercase tracking-[0.18em] text-cardinal">
                    {dict.library.read} →
                  </span>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </div>

        {filtered.length === 0 && (
          <p className="body-serif mt-12 text-center text-lg italic text-stone">{dict.library.empty}</p>
        )}
      </div>

      {/* Detail modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-[60] flex items-center justify-center bg-graphite/80 p-6 backdrop-blur-md"
          >
            <motion.div
              initial={{ opacity: 0, y: 24, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 24, scale: 0.97 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="parchment grain relative max-h-[85vh] w-full max-w-2xl overflow-y-auto border border-cardinal/30 p-8 text-graphite shadow-relic sm:p-12"
            >
              <button
                onClick={() => setSelected(null)}
                className="absolute right-5 top-5 border border-graphite/20 p-2 text-stone transition-colors hover:border-cardinal hover:text-cardinal"
                aria-label={dict.library.close}
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
                </svg>
              </button>

              <div className="flex items-center gap-3">
                <span className="text-[0.62rem] uppercase tracking-[0.2em] text-cardinal">{selected.category}</span>
                <span className="text-[0.62rem] text-stone/60">· {selected.year}</span>
              </div>
              <h3 className="serif-title mt-3 text-3xl leading-tight text-graphite sm:text-4xl">{selected.title}</h3>
              {selected.author && (
                <p className="mt-2 text-sm italic text-stone">
                  {dict.library.authorLabel}: {selected.author}
                </p>
              )}

              <div className="gold-rule my-6 w-16" />

              {selected.excerpt && (
                <blockquote className="body-serif border-l-2 border-cardinal/50 pl-5 text-xl italic leading-relaxed text-graphite/90">
                  {selected.excerpt}
                </blockquote>
              )}

              <p className="mt-6 text-base leading-relaxed text-stone">{selected.summary}</p>

              {selected.source && (
                <p className="mt-8 border-t border-graphite/15 pt-5 text-xs uppercase tracking-[0.15em] text-stone/70">
                  {dict.library.sourceLabel}: {selected.source}
                </p>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

function CatChip({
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
      className={`border px-3.5 py-2 text-[0.62rem] uppercase tracking-[0.12em] transition-colors ${
        active
          ? 'border-cardinal bg-cardinal text-ivory'
          : 'border-graphite/25 text-stone hover:border-cardinal/50 hover:text-graphite'
      }`}
    >
      {children}
    </button>
  );
}
