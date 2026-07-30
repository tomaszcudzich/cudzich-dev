import type { Metadata } from 'next';
import { Analytics } from '@vercel/analytics/next';
import { SITE_URL } from '@/lib/site';
import './globals.css';

const title = 'Strony, sklepy i aplikacje webowe — Tomasz Cudzich';
const description = 'Strony firmowe, sklepy internetowe i systemy na zamówienie dla małych i średnich firm. Jedna osoba: projekt, kod, wdrożenie. Rozmawiasz bezpośrednio z autorem.';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title,
  description,
  alternates: { canonical: '/' },
  openGraph: {
    title,
    description,
    url: SITE_URL,
    siteName: 'Tomasz Cudzich',
    locale: 'pl_PL',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pl">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;1,300;1,400;1,500&family=DM+Mono:wght@300;400;500&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        {children}
        {/* Statystyki odwiedzin bez plików cookies — patrz /polityka-prywatnosci */}
        <Analytics />
      </body>
    </html>
  );
}
