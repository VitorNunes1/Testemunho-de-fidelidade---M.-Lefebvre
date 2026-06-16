import Image from 'next/image';

/**
 * Official coat of arms of the FSSPX: the two interlocking Hearts (the Sacred
 * Heart of Jesus and the Immaculate Heart of Mary) surmounted by a royal crown
 * bearing the Cross. Rendered from the supplied artwork at /images/fsspx.png.
 */
export default function Emblem({
  className = '',
  title = 'Fraternité Sacerdotale Saint-Pie X',
  priority = false,
}: {
  className?: string;
  title?: string;
  priority?: boolean;
}) {
  return (
    <Image
      src="/images/fsspx.png"
      alt={title}
      width={151}
      height={200}
      priority={priority}
      className={`w-auto object-contain ${className}`}
    />
  );
}
