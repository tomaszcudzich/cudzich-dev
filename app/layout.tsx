import type { Metadata } from 'next';
import { Analytics } from '@vercel/analytics/next';
import { SITE_URL } from '@/lib/site';
import './globals.css';

const title = 'Systemy, strony i sklepy dla firm — Tomasz Cudzich | Limanowa, Nowy Sącz, Kraków';
const description = 'Projektuję i wdrażam systemy dla firm, w których procesy prowadzone są na arkuszach i papierze. Strony firmowe i sklepy. Jedna osoba: projekt, kod, wdrożenie.';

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
