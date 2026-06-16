import type { Metadata } from 'next';
import { Cinzel, Cormorant_Garamond, EB_Garamond, Inter } from 'next/font/google';
import './globals.css';

const cinzel = Cinzel({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-cinzel',
  display: 'swap',
});

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-cormorant',
  display: 'swap',
});

const garamond = EB_Garamond({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  style: ['normal', 'italic'],
  variable: '--font-garamond',
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  variable: '--font-inter',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Mgr Marcel Lefebvre — Archive Historique & FSSPX',
  description:
    'Un témoignage de fidélité à la Tradition catholique : la vie de Mgr Marcel Lefebvre et la mission de la Fraternité Sacerdotale Saint-Pie X.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className={`${cinzel.variable} ${cormorant.variable} ${garamond.variable} ${inter.variable}`}>
      <body className="bg-graphite text-ivory antialiased">{children}</body>
    </html>
  );
}
