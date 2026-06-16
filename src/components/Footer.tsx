import type { Dictionary } from '@/i18n/types';
import type { Locale } from '@/i18n/config';
import Emblem from './Emblem';
import Fleuron from './Fleuron';

type SectionId =
  | 'biography' | 'crisis' | 'founding' | 'chronology'
  | 'mission' | 'seminaries' | 'gallery' | 'library'
  | 'quotes' | 'legacy';

export default function Footer({ dict, lang }: { dict: Dictionary; lang: Locale }) {
  void lang;
  const columns: { title: string; links: SectionId[] }[] = [
    { title: dict.footer.columns[0]?.title ?? '', links: ['biography', 'crisis', 'founding', 'chronology'] },
    { title: dict.footer.columns[1]?.title ?? '', links: ['mission', 'seminaries', 'gallery', 'library'] },
    { title: dict.footer.columns[2]?.title ?? '', links: ['quotes', 'legacy'] },
  ];
  return (
    <footer className="grain relative border-t border-cardinal/20 bg-graphite pt-20">
      <div className="mx-auto max-w-7xl px-6">
        {/* Crest + motto */}
        <div className="flex flex-col items-center text-center">
          <Emblem className="h-20 w-auto text-cardinal" />
          <p className="display-title mt-6 text-2xl tracking-[0.12em] text-gold sm:text-3xl">
            {dict.footer.motto}
          </p>
          <p className="body-serif mt-3 max-w-xl text-sm italic text-ivory/55">
            {dict.footer.mottoTranslation}
          </p>
          <Fleuron className="mt-8" tone="cardinal" />
        </div>

        {/* Columns */}
        <div className="mt-16 grid gap-12 md:grid-cols-[1.6fr_repeat(3,1fr)]">
          <div>
            <span className="display-title text-sm uppercase tracking-[0.2em] text-ivory">
              M. Lefebvre · Archivum
            </span>
            <p className="body-serif mt-4 max-w-sm text-sm leading-relaxed text-ivory/50">
              {dict.footer.about}
            </p>
          </div>
          {columns.map((col) => (
            <div key={col.title}>
              <h4 className="kicker mb-5">{col.title}</h4>
              <ul className="space-y-3">
                {col.links.map((id) => (
                  <li key={id}>
                    <a
                      href={`#${id}`}
                      className="link-underline text-sm text-ivory/55 transition-colors hover:text-ivory"
                    >
                      {dict.nav[id]}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-ivory/10 py-8 text-xs text-ivory/40 sm:flex-row">
          <p>
            © {new Date().getFullYear()} · {dict.footer.rights}
          </p>
          <p className="max-w-md text-center sm:text-right">{dict.footer.disclaimer}</p>
        </div>
      </div>
    </footer>
  );
}
