import { notFound } from 'next/navigation';
import { isLocale, type Locale } from '@/i18n/config';
import { getDictionary } from '@/i18n/getDictionary';
import ScrollProgress from '@/components/ScrollProgress';
import Hero from '@/components/sections/Hero';
import Biography from '@/components/sections/Biography';
import Crisis from '@/components/sections/Crisis';
import Founding from '@/components/sections/Founding';
import Mission from '@/components/sections/Mission';
import Seminaries from '@/components/sections/Seminaries';
import Gallery from '@/components/sections/Gallery';
import Library from '@/components/sections/Library';
import Quotes from '@/components/sections/Quotes';
import Chronology from '@/components/sections/Chronology';
import Legacy from '@/components/sections/Legacy';
import QuoteBand from '@/components/QuoteBand';

export default async function Home({ params }: { params: { lang: string } }) {
  if (!isLocale(params.lang)) notFound();
  const lang = params.lang as Locale;
  const dict = await getDictionary(lang);

  return (
    <main>
      <ScrollProgress />
      <Hero dict={dict} />
      <Biography dict={dict} />
      <Crisis dict={dict} />
      {dict.wisdom[1] && <QuoteBand quote={dict.wisdom[1]} tone="dark" />}
      <Founding dict={dict} />
      <Mission dict={dict} />
      <Seminaries dict={dict} />
      {dict.wisdom[0] && <QuoteBand quote={dict.wisdom[0]} tone="wine" />}
      <Gallery dict={dict} />
      <Library dict={dict} />
      <Quotes dict={dict} />
      <Chronology dict={dict} />
      {dict.wisdom[3] && <QuoteBand quote={dict.wisdom[3]} tone="dark" />}
      <Legacy dict={dict} />
    </main>
  );
}
