import { MESSENGER } from '@/lib/site';

export type Lang = 'pl' | 'en';

/**
 * Wersja polska jest pisana konsekwentnie w formie „Ty", powściągliwie:
 * pełne zdania, bez luzu i slangu, z minimalną liczbą bezpośrednich zwrotów
 * (tam gdzie się da — bezosobowo). NIE mieszać z „Państwo" ani z „Wy" —
 * mieszanie form jest gorsze w odbiorze niż którakolwiek z nich osobno.
 */
export const content = {
  pl: {
    meta: {
      title: 'Aplikacje dla firm — VL Code',
      description: 'Excel, zeszyt, pamięć jednej osoby — zamieniam to w aplikację dla całej firmy. Ewidencje, floty, magazyny. Bezpłatna wycena.',
    },
    nav: {
      role: 'Aplikacje dla firm',
      services: 'Usługi',
      work: 'Realizacje',
      process: 'Jak pracuję',
      about: 'O mnie',
      cta: 'Napisz',
      call: 'Zadzwoń',
    },
    hero: {
      tagline: 'Ewidencje · floty · magazyny',
      title1: 'Excel, zeszyt, pamięć jednej osoby —',
      title2: 'zamieniam to w\u00A0aplikację dla całej firmy',
      desc: 'Ewidencje, floty, magazyny, zlecenia, rejestracje. Moje systemy działają codziennie w firmie ze 120 pojazdami. Dwudniowe zawody sportowe ze 131 zgłoszeniami prowadzone były w mojej aplikacji — uczestnicy ocenili ją średnio na 9,5\u00A0na\u00A010.',
      cta1: 'Opisz, co robisz ręcznie',
      cta2: 'Zobacz realizacje',
      note: 'Bezpłatna rozmowa i wstępna wycena. Odpowiadam w ciągu 24 godzin w dni robocze.',
      callLabel: 'Albo zadzwoń:',
      live: 'Live na produkcji',
      scroll: 'Przewiń',
      panelAlt: 'Panel systemu Magazyn Opon: stany kompletów, flota i ostatnio dodane pojazdy',
      phoneAlt: 'Aplikacja floty na telefonie: lista pojazdów z wyszukiwarką',
    },
    services: {
      tag: '01 — 04',
      title: 'Co robię',
      sub: 'Cztery rodzaje zleceń, które przyjmuję.',
      items: [
        {
          num: '01',
          title: 'Systemy i aplikacje na zamówienie',
          desc: 'Kartoteki, ewidencje, floty, magazyny, zlecenia, rejestracje. Aplikacja pod konkretny proces, dostępna z każdego urządzenia.',
        },
        {
          num: '02',
          title: 'Strony i sklepy internetowe',
          desc: 'Wizytówka, strona firmowa, sklep ze sprzedażą online. Na gotowej platformie albo napisane od podstaw — decyduje zakres.',
        },
        {
          num: '03',
          title: 'Narzędzia i automatyzacje',
          desc: 'Konwertery, integracje, pojedyncze narzędzia. Zastępują czynności wykonywane dziś ręcznie.',
        },
        {
          num: '04',
          title: 'Wsparcie i podwykonawstwo',
          desc: 'Konkretny moduł albo cała warstwa w cudzym projekcie. Praca w Twoim repozytorium i Twoim standardzie.',
        },
      ],
    },
    projects: {
      tag: 'Realizacje',
      title: 'Wdrożone i działające',
      sub: 'Trzy z tych systemów zamówiła ta sama firma — po pierwszym wdrożeniu wróciła po kolejne. Czwarty obsłużył dwudniowe zawody sportowe, od zgłoszeń po wyniki.',
      viewProject: 'Zobacz projekt',
      demoBadge: 'Dane zastępcze',
      demoNote: 'Zrzuty ekranu prezentują dane zastępcze — nazwy firm i osób są wygenerowane. Wersja produkcyjna pracuje na danych klienta, których nie publikuję.',
      items: [
        {
          slug: 'magazyn-opon',
          flag: 'Produkcja · 2026',
          name: 'Magazyn Opon',
          result: '120 pojazdów · używany codziennie przez warsztat',
          desc: 'Przed wdrożeniem komplety opon prowadzone były w arkuszu, a żeby sprawdzić, co jest na stanie, trzeba było iść do magazynu albo pytać kierowców. System zbiera to w jednym miejscu: 120 pojazdów, przy każdym komplecie miejsce, w którym leży, stan bieżnika i powiadomienie, gdy trzeba go wymienić. Dostępny również z telefonu, bezpośrednio na hali.',
          longDesc: 'Przed wdrożeniem komplety opon prowadzone były w arkuszu. Żeby sprawdzić, czy dany komplet jest na stanie, trzeba było iść do magazynu albo pytać kierowców.\n\nSystem zbiera to w jednym miejscu: 120 pojazdów, kartoteki pojazdów, kierowców i kompletów opon. Przy każdym komplecie widać sezon, miejsce — magazyn, auto albo kierowca — i stan bieżnika, a komplety do wymiany pojawiają się w powiadomieniach. Eksport do rozliczeń, logowanie, automatyczna kopia bazy co noc. Dostępny również z telefonu, bezpośrednio na hali.\n\nWcześniej sam nadzorowałem flotę pojazdów — wymagania do tego systemu znałem z własnej pracy.\n\nDla tej samej firmy zbudowałem też konwerter kart paliwowych i system danych floty.\n\nWdrożony produkcyjnie w 2026 roku. Zrzuty ekranu prezentują dane zastępcze.',
          pills: ['Next.js', 'TypeScript', 'Prisma', 'PostgreSQL', 'NextAuth', 'Vercel'],
          screenshots: [
            '/projekty/magazyn-opon/01_dashboard.png',
            '/projekty/magazyn-opon/02_pojazdy.png',
            '/projekty/magazyn-opon/03_komplety_opon.png',
            '/projekty/magazyn-opon/04_kierowcy.png',
          ],
          stats: [
            { num: '120', label: 'Pojazdów w systemie' },
            { num: 'Codziennie', label: 'Używany przez warsztat' },
          ],
        },
        {
          slug: 'system-obslugi-zawodow',
          flag: 'Produkcja · październik 2026',
          name: 'SKYLOS Twisted Trail, system obsługi zawodów',
          result: '131 zgłoszeń · 40 wolontariuszy · ocena uczestników 9,5/10',
          desc: 'Dwudniowe zawody psich zaprzęgów obsłużone w jednym systemie: zgłoszenia, biuro zawodów, kontrola weterynaryjna, stake out, sędziowie, wolontariusze, wydawanie posiłków i wyniki. Czternaście ról, każda z odrębnym dostępem. W ankiecie po zawodach uczestnicy ocenili aplikację średnio na 9,5\u00A0na\u00A010.',
          longDesc: 'Zawody sportowe obsługiwane są zwykle na arkuszach i papierze: zgłoszenia przyjmowane mailem, kontrola weterynaryjna odhaczana na wydruku, podział stake outu ustalany na miejscu, sędziowie i wolontariusze koordynowani telefonicznie.\n\nSystem objął całe wydarzenie: zgłoszenia, biuro zawodów, kontrolę weterynaryjną, stake out, sędziów, wolontariuszy, punkt wydawania posiłków, wyniki oraz moduł dla kibiców. Każda grupa pracowała na własnym dostępie — zawodnik zgłaszał się i sprawdzał status, weterynarz potwierdzał kontrolę z telefonu, wolontariusz dostawał grafik i powiadomienia, organizator miał podgląd całości.\n\nZawody Twisted Trail, 3–4 października 2026: 131 zgłoszeń, 275 psów, 40 wolontariuszy, wyniki z obu dni wpisywane na bieżąco. W ankiecie po zawodach uczestnicy ocenili aplikację średnio na 9,5\u00A0na\u00A010.',
          pills: ['Next.js', 'TypeScript', 'Supabase', 'Vercel'],
          screenshots: [
            '/projekty/system-obslugi-zawodow/01-na-zywo.png',
            '/projekty/system-obslugi-zawodow/02-zawodnik.png',
            '/projekty/system-obslugi-zawodow/03-biuro-weterynarz.png',
            '/projekty/system-obslugi-zawodow/04-sedziowie-wolontariusze.png',
            '/projekty/system-obslugi-zawodow/05-mapy-analiza.png',
          ],
          stats: [
            { num: '131', label: 'Zgłoszeń' },
            { num: '275', label: 'Psów w systemie' },
            { num: '9,5/10', label: 'Ocena aplikacji w ankiecie' },
          ],
        },
        {
          slug: 'konwerter-paliwowy',
          flag: 'Produkcja · 2026',
          name: 'Konwerter kart paliwowych',
          result: 'Ponad godzina pracy mniej w każdym tygodniu',
          desc: 'Dane z kart flotowych wymagały comiesięcznego, ręcznego przepisywania do arkusza rozliczeniowego — czasochłonnego i podatnego na błędy, które ujawniały się dopiero przy zamknięciu okresu. Narzędzie przetwarza plik źródłowy i zwraca gotowe zestawienie. Działa w całości w przeglądarce, dane nie opuszczają komputera użytkownika.',
          longDesc: 'Dane z kart flotowych wymagały comiesięcznego, ręcznego przepisywania do arkusza rozliczeniowego — czasochłonnego i podatnego na błędy, które ujawniały się dopiero przy zamknięciu okresu.\n\nNarzędzie wczytuje pliki Orlen i TransAkt i generuje gotowe zestawienia w dwóch docelowych formatach. Automatycznie oznacza duplikaty i błędne odczyty licznika, zanim trafią do rozliczenia. Działa w całości w przeglądarce, dane nie opuszczają komputera użytkownika.\n\nZbudowane dla tej samej firmy co Magazyn Opon i system danych floty.',
          pills: ['HTML', 'JavaScript', 'SheetJS', 'JSZip'],
          screenshots: [
            '/projekty/konwerter-paliwowy/01-konwerter.png',
            '/projekty/konwerter-paliwowy/02-wczytany-plik.png',
            '/projekty/konwerter-paliwowy/03-rejestracje.png',
          ],
          stats: [
            { num: '1h+', label: 'Oszczędność tygodniowo' },
            { num: 'Codziennie', label: 'W użyciu' },
          ],
        },
        {
          slug: 'dane-floty',
          flag: 'Produkcja · 2026',
          name: 'System danych floty (PWA)',
          result: 'Dane 120 pojazdów w telefonie, także bez zasięgu',
          desc: 'Dane techniczne pojazdów przechowywane były w segregatorze i w pamięci kierownika — przy zamawianiu części albo u mechanika trzeba było dzwonić do biura. Aplikacja daje zarządcy floty komplet informacji o 120 pojazdach w telefonie, również poza zasięgiem sieci.',
          longDesc: 'Dane techniczne pojazdów przechowywane były w segregatorze i w pamięci kierownika. Przy zamawianiu części albo u mechanika trzeba było dzwonić do biura albo wracać po dowód rejestracyjny.\n\nAplikacja daje zarządcy floty komplet informacji o 120 pojazdach w telefonie, również poza zasięgiem sieci — dane są zapisane na urządzeniu, a usterki zgłoszone bez zasięgu wysyłają się po powrocie sieci. Import danych z arkusza, własna warstwa logowania, nocna kopia danych.\n\nKolejne narzędzie dla firmy, która wcześniej zamówiła Magazyn Opon i konwerter kart paliwowych.',
          pills: ['Next.js', 'TypeScript', 'Neon Postgres', 'PWA / IndexedDB', 'Cloudflare'],
          screenshots: [
            '/projekty/dane-floty/01-flota.png',
            '/projekty/dane-floty/02-karta-pojazdu.png',
          ],
          stats: [
            { num: '120', label: 'Pojazdów' },
            { num: 'Offline', label: 'Działa bez zasięgu' },
          ],
        },
      ],
    },
    about: {
      tag: 'O mnie',
      title1: 'Siedem lat w firmach,',
      title2: 'zanim zacząłem pisać kod',
      paras: [
        'Ponad siedem lat w sprzedaży i administracji — motoryzacja i energetyka. Nadzór nad flotą pojazdów, ewidencja kosztów, fakturowanie.',
        'Procesy, które dziś przenoszę do aplikacji, wcześniej prowadziłem ręcznie: w arkuszu, na papierze, w Comarch Optima i w CRM-ie, który nie był do tego przeznaczony.',
        'Twojej branży nie znam i nie będę tego udawał. Znam moment, w którym pada zdanie: „to robimy ręcznie, bo tak było zawsze".',
        'Nie czekasz do końca projektu — pierwszą działającą wersję testujesz na swoich danych, a kolejne moduły dochodzą w trakcie.',
      ],
      facts: [
        { key: 'GitHub',   value: '@tomaszcudzich',      href: 'https://github.com/tomaszcudzich' },
      ],
    },
    process: {
      tag: 'Jak pracuję',
      title: 'Cztery kroki, bez niespodzianek',
      sub: 'Ten sam przebieg przy stronie i przy systemie. Zmienia się skala.',
      steps: [
        {
          num: '01',
          title: 'Rozmowa o tym, jak jest dziś',
          desc: 'Pokazujesz, jak wygląda to teraz — arkusz, zeszyt, obecna strona. Wychodzę z listą wymagań i widełkami kosztu, przed rozpoczęciem prac.',
        },
        {
          num: '02',
          title: 'Wersja do obejrzenia',
          desc: 'Działający prototyp w przeglądarce, na Twoich danych — zamiast dokumentu do zatwierdzenia. Poprawki na tym etapie są tanie.',
        },
        {
          num: '03',
          title: 'Wdrożenie',
          desc: 'Uruchomienie na produkcji, przeniesienie danych, konta dla pracowników, kopie zapasowe. Przejście przez aplikację z zespołem.',
        },
        {
          num: '04',
          title: 'Przekazanie i opieka',
          desc: 'Kod, baza i dostępy są Twoje. Repozytorium przenoszę na wskazane konto, hasła i konfigurację przekazuję na piśmie. Powszechnie stosowane technologie — przejęcie przez innego programistę nie wymaga dodatkowej pracy.',
        },
      ],
    },
    faq: {
      tag: 'Pytania',
      title: 'Cztery rzeczy, o które pytają najczęściej',
      items: [
        {
          q: 'Ile to kosztuje?',
          a: 'Zależy od zakresu, dlatego każdą wycenę przygotowuję indywidualnie — bezpłatnie i bez zobowiązań. Wystarczy krótki opis tego, co dziś robisz ręcznie; odpowiadam w ciągu 24 godzin w dni robocze.',
        },
        {
          q: 'Ile trwa realizacja?',
          a: 'Zależy od zakresu. Proste narzędzie bywa gotowe w kilka dni, a większy system powstaje etapami: pierwsze działające ekrany widzisz szybko, kolejne moduły dochodzą w trakcie. Dokładny termin podaję razem z wyceną, przed rozpoczęciem prac.',
        },
        {
          q: 'Czy dane z obecnego rozwiązania zostaną przeniesione?',
          a: 'Tak, migracja danych jest częścią wdrożenia. Arkusze, istniejąca baza lub eksport z poprzedniego systemu — weryfikuję je na próbce przed rozpoczęciem prac.',
        },
        {
          q: 'Co w sytuacji, gdy zakres zmieni się w trakcie?',
          a: 'Pierwsza wersja powstaje w formie działającego prototypu, nie dokumentu. Zmiany na tym etapie wymagają rozmowy, a nie przebudowy.',
        },
      ],
    },
    stack: {
      title: 'Narzędzia, którym ufam',
      label: 'Stack technologiczny',
      items: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Supabase', 'PostgreSQL', 'Prisma', 'Vercel'],
    },
    contact: {
      title1: 'Napisz,',
      title2: 'czego potrzebujesz',
      desc: 'Nie musisz wiedzieć, jak to się nazywa. Wystarczy opis tego, co dziś robi się ręcznie. Odpowiadam w ciągu 24 godzin w dni robocze. Pierwsza rozmowa i wstępna wycena — bezpłatnie.',
      links: [
        { key: 'Telefon',  value: '664 962 979',              href: 'tel:+48664962979' },
        { key: 'Email',    value: 'kontakt@vlcode.pl', href: 'mailto:kontakt@vlcode.pl' },
        { key: 'Messenger', value: 'Napisz na Messengerze', href: MESSENGER.href },
      ],
      messengerLabel: 'Napisz na Messengerze',
      form: {
        name:    'Imię i nazwisko',
        namePh:  'Jan Kowalski',
        email:   'Email',
        emailPh: 'jan@firma.pl',
        msg:     'Wiadomość',
        msgPh:   'Kilka zdań o tym, co dziś robisz ręcznie...',
        send:    'Wyślij wiadomość',
        success: 'Dziękuję — odezwę się wkrótce',
        error:   'Nie udało się wysłać — zadzwoń: 664 962 979 albo napisz: kontakt@vlcode.pl.',
      },
      rodo: {
        before: 'Administratorem danych jest Tomasz Cudzich, Marsów 95, 34-600 Limanowa, NIP 9452256748. Dane z formularza przetwarzam wyłącznie w celu odpowiedzi na zapytanie. Przysługuje Ci prawo dostępu do danych, ich sprostowania i usunięcia. Szczegóły w ',
        linkLabel: 'Polityce prywatności',
        after: '.',
      },
    },
    footer: {
      copy: '© 2026 VL Code',
      loc: 'Aplikacje dla firm',
      company: 'Tomasz Cudzich',
      legal: 'Tomasz Cudzich · NIP 9452256748 · Marsów 95, 34\u2011600 Limanowa',
      phone: '664 962 979',
      phoneHref: 'tel:+48664962979',
      privacy: 'Polityka prywatności',
    },
  },

  en: {
    meta: {
      title: 'Systems, websites and stores for business — VL Code',
      description: 'Systems, websites and online stores written from scratch, around one specific process. Records, fleets, warehouses, job orders, sign-ups.',
    },
    nav: {
      role: 'Software for business',
      services: 'Services',
      work: 'Work',
      process: 'How I work',
      about: 'About',
      cta: 'Write',
      call: 'Call',
    },
    hero: {
      tagline: 'Records · fleets · warehouses',
      title1: 'Custom software',
      title2: 'for business',
      desc: 'Systems, websites and online stores. Written from scratch, around a specific process — not assembled from a template. Most often: records, fleets, warehouses, job orders and sign-ups.',
      cta1: 'Tell me what you need',
      cta2: 'Selected work',
      note: 'The first conversation and an initial estimate are free. I reply within 24 hours on business days.',
      callLabel: 'Or call:',
      live: 'Live in production',
      scroll: 'Scroll',
      panelAlt: 'Tyre Warehouse dashboard: tyre set stock, fleet and recently added vehicles',
      phoneAlt: 'Fleet app on a phone: vehicle list with search',
    },
    services: {
      tag: '01 — 04',
      title: 'What I do',
      sub: 'The four kinds of work I take on.',
      items: [
        {
          num: '01',
          title: 'Custom systems and applications',
          desc: 'Records, registries, fleets, warehouses, job orders, sign-ups. An application built around one specific process, available from any device.',
        },
        {
          num: '02',
          title: 'Websites and online stores',
          desc: 'A one-pager, a company site, a store with online sales. On an existing platform or written from scratch — the scope decides.',
        },
        {
          num: '03',
          title: 'Tools and automation',
          desc: 'Converters, integrations, single-purpose tools. They replace work still done by hand.',
        },
        {
          num: '04',
          title: 'Engineering support',
          desc: 'A specific module or an entire layer inside someone else’s project. Working in your repository and your conventions.',
        },
      ],
    },
    projects: {
      tag: 'Selected work',
      title: 'Deployed and running',
      sub: 'Four projects at different scales — from a tool that does one thing to a system running an entire event. Your case not listed? The way I work stays the same.',
      viewProject: 'View project',
      demoBadge: 'Placeholder data',
      demoNote: 'The screenshots show placeholder data — company and person names are generated. The production version runs on client data, which I don’t publish.',
      items: [
        {
          slug: 'magazyn-opon',
          flag: 'Production · 2026',
          name: 'Magazyn Opon',
          result: '120 vehicles · used daily by the workshop',
          desc: 'Before the rollout, tyre sets were tracked in a spreadsheet, and checking what was in stock meant walking to the warehouse or asking the drivers. The system brings it together: 120 vehicles, and for every set where it is, the tread condition and an alert when it needs replacing. Available from a phone as well, right on the shop floor.',
          longDesc: 'Before the rollout, tyre sets were tracked in a spreadsheet. Checking whether a set was in stock meant walking to the warehouse or asking the drivers.\n\nThe system brings it together: 120 vehicles, records of vehicles, drivers and tyre sets. Every set shows its season, location — warehouse, vehicle or driver — and tread condition, and sets due for replacement appear in the notifications. CSV export for billing, login, automatic nightly database backup. Available from a phone as well, right on the shop floor.\n\nI used to run a vehicle fleet myself — I knew the requirements for this system from my own work.\n\nDeployed to production in 2026. The screenshots show placeholder data.',
          pills: ['Next.js', 'TypeScript', 'Prisma', 'PostgreSQL', 'NextAuth', 'Vercel'],
          screenshots: [
            '/projekty/magazyn-opon/01_dashboard.png',
            '/projekty/magazyn-opon/02_pojazdy.png',
            '/projekty/magazyn-opon/03_komplety_opon.png',
            '/projekty/magazyn-opon/04_kierowcy.png',
          ],
          stats: [
            { num: '120', label: 'Vehicles in system' },
            { num: 'Daily', label: 'Used by the workshop' },
          ],
        },
        {
          slug: 'system-obslugi-zawodow',
          flag: 'Production · October 2026',
          name: 'SKYLOS Twisted Trail, event management system',
          result: '131 entries · 40 volunteers · rated 9.5/10 by participants',
          desc: 'A two-day sled dog race run in one system: entries, race office, veterinary check, stake out, judges, volunteers, catering and results. Fourteen roles, each with its own access. In the post-event survey participants rated the app 9.5 out of 10 on average.',
          longDesc: 'Sports events are usually run on spreadsheets and paper: entries taken by email, veterinary checks ticked off on a printout, stake out assigned on site, judges and volunteers coordinated by phone.\n\nThe system covers the whole event: race office, veterinary check, stake out, judges, volunteers, catering point and a module for spectators. Each group works with its own access — a competitor signs up and checks their status, the vet confirms a check from a phone, a volunteer receives their schedule, the organiser sees the whole picture.\n\nGoing live at the Twisted Trail event, October 2026.',
          pills: ['Next.js', 'TypeScript', 'Supabase', 'Vercel'],
          screenshots: [
            '/projekty/system-obslugi-zawodow/01-na-zywo.png',
            '/projekty/system-obslugi-zawodow/02-zawodnik.png',
            '/projekty/system-obslugi-zawodow/03-biuro-weterynarz.png',
            '/projekty/system-obslugi-zawodow/04-sedziowie-wolontariusze.png',
            '/projekty/system-obslugi-zawodow/05-mapy-analiza.png',
          ],
          stats: [
            { num: '131', label: 'Entries' },
            { num: '275', label: 'Dogs in the system' },
            { num: '9.5/10', label: 'App rating in the survey' },
          ],
        },
        {
          slug: 'konwerter-paliwowy',
          flag: 'Production · 2026',
          name: 'Fuel-card converter',
          result: 'More than an hour of work saved every week',
          desc:'Fuel-card data had to be retyped into a billing spreadsheet every month — slow work, prone to errors that only surfaced when the period was closed. The tool processes the source file and returns a finished report. It runs entirely in the browser; the data never leaves the user’s computer.',
          longDesc: 'Fuel-card data had to be retyped into a billing spreadsheet every month — slow work, prone to errors that only surfaced when the accounting period was closed.\n\nThe tool reads the Orlen and TransAkt files and generates finished reports in two target formats. It automatically flags duplicates and faulty odometer readings before they reach billing. It runs entirely in the browser; the data never leaves the user’s computer.',
          pills: ['HTML', 'JavaScript', 'SheetJS', 'JSZip'],
          screenshots: [
            '/projekty/konwerter-paliwowy/01-konwerter.png',
            '/projekty/konwerter-paliwowy/02-wczytany-plik.png',
            '/projekty/konwerter-paliwowy/03-rejestracje.png',
          ],
          stats: [
            { num: '1h+', label: 'Saved per week' },
            { num: 'Daily', label: 'In use' },
          ],
        },
        {
          slug: 'dane-floty',
          flag: 'Production · 2026',
          name: 'Fleet data system (PWA)',
          result: 'Data on 120 vehicles on a phone, even without signal',
          desc:'Technical data for the vehicles lived in a ring binder and in the manager’s memory — ordering parts or talking to a mechanic meant calling the office. The application gives the fleet manager the full details of 120 vehicles on a phone, including out of network coverage.',
          longDesc: 'Technical data for the vehicles lived in a ring binder and in the manager’s memory. Ordering parts or talking to a mechanic meant calling the office or going back for the registration certificate.\n\nThe application gives the fleet manager the full details of 120 vehicles on a phone, including out of network coverage — the data is stored on the device, and faults reported without signal are sent once the connection is back. Spreadsheet import, a custom authentication layer, nightly data backup.',
          pills: ['Next.js', 'TypeScript', 'Neon Postgres', 'PWA / IndexedDB', 'Cloudflare'],
          screenshots: [
            '/projekty/dane-floty/01-flota.png',
            '/projekty/dane-floty/02-karta-pojazdu.png',
          ],
          stats: [
            { num: '120', label: 'Vehicles' },
            { num: 'Offline', label: 'Works without signal' },
          ],
        },
      ],
    },
    about: {
      tag: 'About',
      title1: 'Seven years in business,',
      title2: 'before I started writing code',
      paras: [
        'More than seven years in sales and administration — automotive and energy. Fleet supervision, cost records, invoicing.',
        'The processes I now move into applications, I used to run by hand: in a spreadsheet, on paper, in Comarch Optima and in a CRM that was never meant for it.',
        'I don’t know your industry and I won’t pretend otherwise. I do know the moment someone says: “we do this by hand, because that’s how it has always been done”.',
        'You don’t wait for the end of the project — you test the first working version on your own data, and further modules arrive along the way.',
      ],
      facts: [
        { key: 'GitHub',   value: '@tomaszcudzich',      href: 'https://github.com/tomaszcudzich' },
      ],
    },
    process: {
      tag: 'How I work',
      title: 'Four steps, no surprises',
      sub: 'The same sequence for a website and for a system. Only the scale changes.',
      steps: [
        {
          num: '01',
          title: 'A conversation about how it works today',
          desc: 'You show me how it is done now — the spreadsheet, the notebook, the current site. I come back with a list of requirements and a price range, before any work starts.',
        },
        {
          num: '02',
          title: 'A version you can look at',
          desc: 'A working prototype in the browser, on your own data — instead of a document to sign off. Changes are cheap at this stage.',
        },
        {
          num: '03',
          title: 'Deployment',
          desc: 'Going live, migrating the data, accounts for your staff, backups. A walkthrough with the team.',
        },
        {
          num: '04',
          title: 'Handover and care',
          desc: 'The code, the database and the access are yours. I transfer the repository to the account you specify and hand over passwords and configuration in writing. Widely used technology — another developer can take it over without extra work.',
        },
      ],
    },
    faq: {
      tag: 'Questions',
      title: 'The four things people ask most often',
      items: [
        {
          q: 'How much does it cost?',
          a: 'It depends on the scope, so every quote is prepared individually — free and with no obligation. A short description of what you do by hand today is enough; I reply within 24 hours on business days.',
        },
        {
          q: 'How long does it take?',
          a: 'It depends on the scope. A simple tool can be ready in a few days, while a larger system is built in stages: you see the first working screens quickly, and further modules arrive along the way. You get the exact timeline together with the quote, before any work starts.',
        },
        {
          q: 'Will the data from our current solution be migrated?',
          a: 'Yes, data migration is part of the rollout. Spreadsheets, an existing database or an export from the previous system — I verify them on a sample before the work begins.',
        },
        {
          q: 'What happens if the scope changes along the way?',
          a: 'The first version is a working prototype, not a document. Changes at that stage take a conversation, not a rebuild.',
        },
      ],
    },
    stack: {
      title: 'Tools I trust',
      label: 'Technology stack',
      items: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Supabase', 'PostgreSQL', 'Prisma', 'Vercel'],
    },
    contact: {
      title1: 'Tell me',
      title2: 'what you need',
      desc: 'You don’t need to know what it is called. A description of what is still done by hand is enough. I reply within 24 hours on business days. The first conversation and an initial estimate — free of charge.',
      links: [
        { key: 'Phone',    value: '+48 664 962 979',          href: 'tel:+48664962979' },
        { key: 'Email',    value: 'kontakt@vlcode.pl', href: 'mailto:kontakt@vlcode.pl' },
        { key: 'Messenger', value: 'Message me on Messenger', href: MESSENGER.href },
      ],
      messengerLabel: 'Message me on Messenger',
      form: {
        name:    'Full name',
        namePh:  'John Smith',
        email:   'Email',
        emailPh: 'john@company.com',
        msg:     'Message',
        msgPh:   'A few lines about what you still do by hand...',
        send:    'Send message',
        success: 'Thank you — I\'ll be in touch soon',
        error:   'Something went wrong — please try again.',
      },
      rodo: {
        before: 'The data controller is Tomasz Cudzich, Marsów 95, 34-600 Limanowa, VAT ID 9452256748. I process the data submitted through this form solely to respond to your enquiry. You have the right to access, rectify and erase your data. Details in the ',
        linkLabel: 'Privacy Policy',
        after: '.',
      },
    },
    footer: {
      copy: '© 2026 VL Code',
      loc: 'Software for business',
      company: 'Tomasz Cudzich',
      legal: 'Tomasz Cudzich · VAT ID 9452256748 · Marsów 95, 34-600 Limanowa',
      phone: '+48 664 962 979',
      phoneHref: 'tel:+48664962979',
      privacy: 'Privacy Policy',
    },
  },
} as const;
