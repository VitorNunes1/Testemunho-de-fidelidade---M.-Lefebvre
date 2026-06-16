'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { locales, localeMeta, type Locale } from '@/i18n/config';
import ArchivalImage from './ArchivalImage';
import Emblem from './Emblem';
import Fleuron from './Fleuron';

const headings = ['Choisissez votre langue', 'Select your language', 'Escolha seu idioma'];

export default function LanguageSplash() {
  const router = useRouter();

  // Returning visitors are forwarded to their saved language (this replaces the
  // browser-detection middleware, which is incompatible with static export).
  useEffect(() => {
    const match = document.cookie.match(/(?:^|;\s*)NEXT_LOCALE=(fr|en|pt)/);
    if (match) router.replace(`/${match[1]}`);
  }, [router]);

  function choose(locale: Locale) {
    document.cookie = `NEXT_LOCALE=${locale};path=/;max-age=${60 * 60 * 24 * 365}`;
    router.push(`/${locale}`);
  }

  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-graphite px-6">
      {/* Atmospheric background — softened on purpose so resolution never shows */}
      <div className="grain absolute inset-0">
        <div className="h-full w-full scale-110 opacity-25 blur-[7px]">
          <ArchivalImage
            src="/images/lefebvre-portrait.jpg"
            alt=""
            seed={3}
            priority
            grayscale
            sizes="100vw"
            position="center 20%"
            className="h-full w-full"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-graphite/75 via-graphite/85 to-graphite" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,rgba(10,10,10,0.8)_100%)]" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 28 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 w-full max-w-2xl text-center"
      >
        <p className="kicker mb-6">Archivum · Archive · Arquivo</p>

        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.6, ease: [0.16, 1, 0.3, 1] }}
        >
          <Emblem className="mx-auto mb-7 h-24 w-auto text-cardinal drop-shadow-[0_4px_18px_rgba(139,30,30,0.45)]" />
        </motion.div>

        <h1 className="display-title mb-3 text-3xl font-semibold text-ivory sm:text-4xl">
          Mgr Marcel Lefebvre
        </h1>
        <p className="body-serif mb-10 text-lg italic text-gold">
          Tradidi quod et accepi
        </p>

        <Fleuron className="mb-8" tone="gold" />

        <div className="mb-10 space-y-1">
          {headings.map((h, i) => (
            <p
              key={h}
              className="serif-title text-sm tracking-wide text-ivory/55"
              style={{ opacity: 1 - i * 0.12 }}
            >
              {h}
            </p>
          ))}
        </div>

        <div className="flex flex-col items-stretch justify-center gap-3 sm:flex-row">
          {locales.map((locale, i) => (
            <motion.button
              key={locale}
              onClick={() => choose(locale)}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 + i * 0.15, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ y: -3 }}
              className="group flex flex-1 items-center justify-center gap-3 border border-ivory/15 bg-ivory/[0.03] px-7 py-4 backdrop-blur-sm transition-colors duration-500 hover:border-cardinal/70 hover:bg-cardinal/10"
            >
              <span className="text-xl">{localeMeta[locale].flag}</span>
              <span className="display-title text-sm uppercase tracking-[0.22em] text-ivory/85 transition-colors group-hover:text-ivory">
                {localeMeta[locale].native}
              </span>
            </motion.button>
          ))}
        </div>

        <p className="mt-10 text-xs tracking-wide text-ivory/35">
          Le français est la langue institutionnelle de cette archive.
        </p>
      </motion.div>
    </main>
  );
}
