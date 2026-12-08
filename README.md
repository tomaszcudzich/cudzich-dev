# vlcode.pl

Strona firmowa VL Code — aplikacje dla firm. Limanowa, Nowy Sącz, Kraków.

Na żywo: **[vlcode.pl](https://vlcode.pl)** (stary adres tomaszcudzich.pl przekierowuje tutaj)

## Stack

Next.js 16 (App Router) · React 19 · TypeScript · Tailwind 4.
Eksport statyczny (`output: 'export'`, folder `out/`), bez bazy i bez zewnętrznych usług w runtime.
Hosting: Cloudflare Workers (static assets, `wrangler.jsonc`). Przekierowania w `public/_redirects`,
nagłówki w `public/_headers`. Statystyki: Cloudflare Web Analytics (bez cookies).

Własne `sitemap.ts`, `robots.ts` i generowany obraz Open Graph (`opengraph-image.tsx`).

## Uruchomienie lokalne

```bash
npm install
npm run dev
```

## Wdrożenie

```bash
npm run preview   # build + lokalny serwer Cloudflare (localhost:8787)
npm run deploy    # build + wysyłka na Cloudflare
```

## Struktura

| Katalog | Zawartość |
|---|---|
| `app/` | trasy App Routera: strona główna, `projekty/`, polityka prywatności, sitemap, robots, OG |
| `components/` | sekcje strony — Hero, Services, Projects, Process, Pricing, Stack, Faq, Contact; `VlLogo.tsx` — logo jako SVG |
| `lib/` | `content.ts` — treści i opisy projektów, `site.ts` — dane strony |

Treść siedzi w `lib/content.ts`, a nie w komponentach — zmiana oferty czy opisu projektu
nie wymaga dotykania JSX.
