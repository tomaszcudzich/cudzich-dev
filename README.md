# tomaszcudzich.pl

Strona firmowa — systemy, strony i sklepy dla firm. Limanowa, Nowy Sącz, Kraków.

Na żywo: **[tomaszcudzich.pl](https://tomaszcudzich.pl)**

## Stack

Next.js 16 (App Router) · React 19 · TypeScript · Tailwind 4 · Vercel Analytics.
Statycznie, bez bazy i bez zewnętrznych usług w runtime. Wdrożenie na Vercelu z gałęzi `main`.

Własne `sitemap.ts`, `robots.ts` i generowany obraz Open Graph (`opengraph-image.tsx`).

## Uruchomienie lokalne

```bash
npm install
npm run dev
```

## Struktura

| Katalog | Zawartość |
|---|---|
| `app/` | trasy App Routera: strona główna, `projekty/`, polityka prywatności, sitemap, robots, OG |
| `components/` | sekcje strony — Hero, Services, Projects, Process, Pricing, Stack, Faq, Contact |
| `lib/` | `content.ts` — treści i opisy projektów, `site.ts` — dane strony |

Treść siedzi w `lib/content.ts`, a nie w komponentach — zmiana oferty czy opisu projektu
nie wymaga dotykania JSX.
