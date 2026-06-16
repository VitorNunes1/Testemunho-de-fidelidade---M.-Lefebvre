import Reveal from './Reveal';
import Fleuron from './Fleuron';

const NBSP = String.fromCharCode(160);

// Glue a leading one-letter article (A, O, E, À…) to the next word with a
// non-breaking space so it never wraps alone onto the line above the title.
function tidyHeading(s: string) {
  return s.replace(/^(\p{L})\s+/u, `$1${NBSP}`);
}

export default function SectionHeading({
  kicker,
  heading,
  intro,
  light = false,
  align = 'center',
  index,
}: {
  kicker: string;
  heading: string;
  intro?: string;
  light?: boolean;
  align?: 'center' | 'left';
  /** Roman-numeral chapter index, e.g. "IV". */
  index?: string;
}) {
  const isCenter = align === 'center';
  return (
    <Reveal className={isCenter ? 'mx-auto max-w-3xl text-center' : 'max-w-2xl'}>
      {index && (
        <div className={`mb-5 flex items-center gap-3 ${isCenter ? 'justify-center' : ''}`}>
          <span className={`h-px w-8 ${light ? 'bg-cardinal/40' : 'bg-gold/40'}`} />
          <span className={`display-title text-xs tracking-[0.35em] ${light ? 'text-cardinal' : 'text-gold'}`}>
            {index}
          </span>
          <span className={`h-px w-8 ${light ? 'bg-cardinal/40' : 'bg-gold/40'}`} />
        </div>
      )}
      <p className="kicker mb-5">{kicker}</p>
      <h2
        className={`serif-title text-balance text-4xl font-medium leading-[1.05] sm:text-5xl md:text-6xl ${
          light ? 'text-graphite' : 'text-ivory'
        }`}
      >
        {tidyHeading(heading)}
      </h2>
      <Fleuron className={`my-7 ${isCenter ? '' : '!justify-start'}`} tone={light ? 'cardinal' : 'gold'} />
      {intro && (
        <p
          className={`body-serif text-lg leading-relaxed ${
            light ? 'text-stone' : 'text-ivory/65'
          }`}
        >
          {intro}
        </p>
      )}
    </Reveal>
  );
}
