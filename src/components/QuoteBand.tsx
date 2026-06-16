'use client';

import { motion } from 'framer-motion';
import type { WisdomQuote } from '@/i18n/types';
import Fleuron from './Fleuron';

/**
 * A full-width contemplative interlude placed between major sections:
 * a single quotation from a saint, pope or magisterial document.
 */
export default function QuoteBand({
  quote,
  tone = 'dark',
}: {
  quote: WisdomQuote;
  tone?: 'dark' | 'wine';
}) {
  const dark = tone === 'dark';
  return (
    <section
      className={`grain relative overflow-hidden ${dark ? 'bg-[#101010]' : 'bg-wine/95'} py-24 sm:py-28`}
    >
      {/* Oversized opening glyph */}
      <span
        aria-hidden
        className={`pointer-events-none absolute left-1/2 top-2 -translate-x-1/2 select-none text-[18rem] leading-none ${
          dark ? 'text-cardinal/10' : 'text-ivory/10'
        }`}
        style={{ fontFamily: 'var(--font-cormorant), serif' }}
      >
        “
      </span>

      <div className="relative mx-auto max-w-4xl px-6 text-center">
        <motion.blockquote
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="serif-title text-balance text-3xl font-light leading-snug text-ivory sm:text-4xl md:text-[2.7rem]"
        >
          {quote.text}
        </motion.blockquote>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.3 }}
        >
          <Fleuron className="my-8" tone={dark ? 'gold' : 'ivory'} />
          <p className="display-title text-sm uppercase tracking-[0.22em] text-gold">
            {quote.author}
          </p>
          <p className="mt-2 text-[0.7rem] uppercase tracking-[0.18em] text-ivory/45">
            {quote.source}
          </p>
        </motion.div>
      </div>
    </section>
  );
}
