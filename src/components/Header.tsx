'use client';

import { useEffect, useState } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';
import { locales, localeMeta, type Locale } from '@/i18n/config';
import type { Dictionary } from '@/i18n/types';
import Emblem from './Emblem';

const sectionIds = [
  'biography',
  'crisis',
  'founding',
  'mission',
  'seminaries',
  'gallery',
  'library',
  'quotes',
  'chronology',
  'legacy',
] as const;

export default function Header({ dict, lang }: { dict: Dictionary; lang: Locale }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  function switchLocale(target: Locale) {
    document.cookie = `NEXT_LOCALE=${target};path=/;max-age=${60 * 60 * 24 * 365}`;
    const rest = pathname.replace(/^\/(fr|en|pt)/, '');
    router.push(`/${target}${rest}`);
    setLangOpen(false);
  }

  const navLinks = sectionIds.map((id) => ({ id, label: dict.nav[id] }));

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-700 ${
        scrolled
          ? 'border-b border-ivory/10 bg-graphite/85 backdrop-blur-md py-3'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6">
        <Link href={`/${lang}`} className="group flex items-center gap-3">
          <Emblem className="h-9 w-auto text-cardinal transition-colors duration-500 group-hover:text-gold" />
          <span className="display-title text-sm uppercase tracking-[0.2em] text-ivory">
            M. Lefebvre
          </span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-x-4 xl:flex">
          {navLinks.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              className="link-underline whitespace-nowrap text-[0.66rem] uppercase tracking-[0.1em] text-ivory/65 transition-colors hover:text-ivory"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          {/* Language switcher */}
          <div className="relative">
            <button
              onClick={() => setLangOpen((v) => !v)}
              className="flex items-center gap-2 border border-ivory/15 px-3 py-2 text-xs uppercase tracking-[0.15em] text-ivory/75 transition-colors hover:border-cardinal/60 hover:text-ivory"
              aria-label={dict.nav.changeLanguage}
            >
              <span>{localeMeta[lang].flag}</span>
              <span className="hidden sm:inline">{lang.toUpperCase()}</span>
              <span className="text-[0.6rem]">▾</span>
            </button>
            <AnimatePresence>
              {langOpen && (
                <motion.ul
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.25 }}
                  className="absolute right-0 mt-2 w-44 border border-ivory/10 bg-graphite/95 backdrop-blur-md shadow-relic"
                >
                  {locales.map((l) => (
                    <li key={l}>
                      <button
                        onClick={() => switchLocale(l)}
                        className={`flex w-full items-center gap-3 px-4 py-3 text-left text-xs uppercase tracking-[0.15em] transition-colors hover:bg-cardinal/15 ${
                          l === lang ? 'text-cardinal' : 'text-ivory/70'
                        }`}
                      >
                        <span>{localeMeta[l].flag}</span>
                        {localeMeta[l].native}
                      </button>
                    </li>
                  ))}
                </motion.ul>
              )}
            </AnimatePresence>
          </div>

          {/* Mobile menu toggle */}
          <button
            onClick={() => setMenuOpen(true)}
            className="xl:hidden border border-ivory/15 p-2 text-ivory/80"
            aria-label="Menu"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M3 6h18M3 12h18M3 18h18" strokeLinecap="round" />
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-graphite/97 backdrop-blur-md xl:hidden"
          >
            <div className="flex items-center justify-between px-6 py-5">
              <span className="display-title text-sm uppercase tracking-[0.2em] text-ivory">Menu</span>
              <button onClick={() => setMenuOpen(false)} className="border border-ivory/15 p-2 text-ivory/80" aria-label="Close">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
                </svg>
              </button>
            </div>
            <nav className="flex flex-col px-6 pt-6">
              {navLinks.map((link, i) => (
                <motion.a
                  key={link.id}
                  href={`#${link.id}`}
                  onClick={() => setMenuOpen(false)}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="serif-title border-b border-ivory/10 py-4 text-2xl text-ivory/80"
                >
                  {link.label}
                </motion.a>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
