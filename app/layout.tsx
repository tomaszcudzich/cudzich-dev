import type { Metadata } from 'next';
import { content } from '@/lib/content';
import { SITE_URL } from '@/lib/site';
import './globals.css';

const { title, description } = content.pl.meta;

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
    // TODO: 【GRAFIKA OG 1200×630】 — po dodaniu pliku do /public odkomentuj:
    // images: [{ url: '/og.png', width: 1200, height: 630, alt: 'Tomasz Cudzich — systemy dla małych i średnich firm' }],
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
        {/* Archivo (display) · IBM Plex Sans (body) · IBM Plex Mono (utility).
            latin-ext dochodzi automatycznie przez unicode-range (polskie diakrytyki). */}
        <link
          href="https://fonts.googleapis.com/css2?family=Archivo:wght@400;500;600;700&family=IBM+Plex+Mono:wght@400;500&family=IBM+Plex+Sans:wght@400;500&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
