/**
 * Manuscript-style ornamental divider: a central fleuron flanked by tapering
 * rules, in the manner of antique liturgical books.
 */
export default function Fleuron({
  className = '',
  tone = 'cardinal',
}: {
  className?: string;
  tone?: 'cardinal' | 'gold' | 'ivory';
}) {
  const color =
    tone === 'gold' ? 'text-gold' : tone === 'ivory' ? 'text-ivory/50' : 'text-cardinal';

  return (
    <div className={`flex items-center justify-center gap-4 ${color} ${className}`}>
      <span className="h-px w-16 max-w-[18vw] bg-gradient-to-r from-transparent to-current sm:w-24" />
      <svg width="46" height="18" viewBox="0 0 46 18" fill="currentColor" aria-hidden>
        <path d="M23 0c1.6 3.2 3.4 4.8 6.4 5.8-2.4.5-4.2 1.8-5 4 .9-1 2.2-1.6 3.8-1.6 2.6 0 4.6 1.9 4.6 4.4 0 2.7-2.1 4.4-4.7 4.4-2.2 0-3.9-1.2-4.8-3.1-.9 1.9-2.6 3.1-4.8 3.1-2.6 0-4.7-1.7-4.7-4.4 0-2.5 2-4.4 4.6-4.4 1.6 0 2.9.6 3.8 1.6-.8-2.2-2.6-3.5-5-4 3-1 4.8-2.6 6.4-5.8Z" />
        <circle cx="3" cy="9" r="2" />
        <circle cx="43" cy="9" r="2" />
      </svg>
      <span className="h-px w-16 max-w-[18vw] bg-gradient-to-l from-transparent to-current sm:w-24" />
    </div>
  );
}
