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
      title: 'Systemy, strony i sklepy dla firm — Tomasz Cudzich | Limanowa, Nowy Sącz, Kraków',
      description: 'Projektuję i wdrażam systemy dla firm, w których procesy prowadzone są na arkuszach i papierze. Strony firmowe i sklepy. Jedna osoba: projekt, kod, wdrożenie.',
    },
    nav: {
      services: 'Usługi',
      work: 'Projekty',
      process: 'Jak pracuję',
      pricing: 'Cennik',
      about: 'O mnie',
      stack: 'Stack',
      contact: 'Kontakt',
    },
    hero: {
      tagline: 'Dla małych i średnich firm',
      title1: 'Systemy, strony i sklepy —',
      title2: 'robię je sam',
      desc: 'Ewidencje, floty, magazyny, zlecenia, rejestracje — wszędzie tam, gdzie proces przestał mieścić się w Excelu, mailach i notatkach. Projektuję i wdrażam aplikacje webowe dla małych i średnich firm, realizuję również strony firmowe i sklepy. Każdy projekt prowadzę osobiście, od zebrania wymagań po wdrożenie produkcyjne.',
      cta1: 'Opisz swój proces',
      cta2: 'Zobacz realizacje',
      live: 'Live na produkcji',
      scroll: 'Przewiń',
    },
    services: {
      tag: '01 — 04',
      title: 'Co robię',
      sub: 'Cztery rodzaje zleceń — od jednej strony po system, na którym stoi codzienna praca firmy.',
      items: [
        {
          num: '01',
          title: 'Systemy i aplikacje na zamówienie',
          desc: 'Kartoteki, ewidencje, floty, magazyny, zlecenia, rejestracje. Aplikacja pod konkretny proces w firmie, dostępna z każdego urządzenia — zamiast arkusza i papieru.',
        },
        {
          num: '02',
          title: 'Strony i sklepy internetowe',
          desc: 'Wizytówka, strona firmowa, sklep. Od jednej strony, która ma dobrze wyglądać i szybko się otwierać, po sprzedaż online z płatnościami i integracjami. Na gotowej platformie albo napisane od podstaw — o wyborze decyduje zakres, nie odwrotnie.',
        },
        {
          num: '03',
          title: 'Narzędzia i automatyzacje',
          desc: 'Konwertery, integracje i pojedyncze narzędzia, które zastępują żmudną, ręczną pracę. Czasem to jeden ekran, który oszczędza godziny miesięcznie.',
        },
        {
          num: '04',
          title: 'Wsparcie i podwykonawstwo',
          desc: 'Dołączam do projektu jako podwykonawca — biorę na siebie konkretny moduł albo całą warstwę. Pracuję w Twoim repozytorium i Twoim standardzie, kod zostaje u Ciebie.',
        },
      ],
    },
    projects: {
      tag: 'Realizacje',
      title: 'Wdrożone i działające',
      sub: 'Cztery projekty o różnej skali — od narzędzia, które robi jedną rzecz, po system obsługujący całe wydarzenie. Twojego przypadku tu nie ma? Sposób pracy pozostaje ten sam.',
      viewProject: 'Zobacz projekt',
      demoBadge: 'Dane zastępcze',
      demoNote: 'Zrzuty ekranu prezentują dane zastępcze — nazwy firm i osób są wygenerowane. Wersja produkcyjna pracuje na danych klienta, których nie publikuję.',
      items: [
        {
          slug: 'magazyn-opon',
          flag: 'Produkcja · 2026',
          name: 'Magazyn Opon',
          desc: 'Przed wdrożeniem komplety opon prowadzone były w arkuszu, terminy przeglądów pilnowane z pamięci, a koszty eksploatacji rozproszone po fakturach. System zbiera to w jednym miejscu: 120 pojazdów, pełna historia każdego kompletu, przypomnienia przed wymianą i bieżący podgląd kosztów. Dostępny również z telefonu, bezpośrednio na hali.',
          longDesc: 'Przed wdrożeniem komplety opon prowadzone były w arkuszu, terminy przeglądów pilnowane z pamięci, a koszty eksploatacji rozproszone po fakturach. Żeby sprawdzić, czy dany komplet jest na stanie, trzeba było iść do magazynu albo pytać kierowców.\n\nSystem zbiera to w jednym miejscu: 120 pojazdów, kartoteki pojazdów, kierowców i kompletów opon, pełna historia każdego kompletu, przypomnienia przed wymianą i bieżący podgląd kosztów eksploatacji. Logowanie z obsługą wielu użytkowników, automatyczne kopie bazy. Dostępny również z telefonu, bezpośrednio na hali.\n\nWcześniej sam nadzorowałem flotę pojazdów — wymagania do tego systemu znałem z własnej pracy.\n\nWdrożony produkcyjnie w 2026 roku. Zrzuty ekranu prezentują dane zastępcze.',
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
          flag: 'W toku · październik 2026',
          name: 'SKYLOS Twisted Trail, system obsługi zawodów',
          desc: 'Kompletna obsługa zawodów sportowych w jednym systemie: biuro zawodów, kontrola weterynaryjna, stake out, sędziowie, wolontariusze, punkt wydawania posiłków i moduł dla kibiców. Siedem grup użytkowników, każda z odrębnym dostępem. Wdrożenie na zawodach Twisted Trail w październiku 2026.',
          longDesc: 'Zawody sportowe obsługiwane są zwykle na arkuszach i papierze: zgłoszenia przyjmowane mailem, kontrola weterynaryjna odhaczana na wydruku, podział stake outu ustalany na miejscu, sędziowie i wolontariusze koordynowani telefonicznie.\n\nSystem obejmuje całe wydarzenie: biuro zawodów, kontrolę weterynaryjną, stake out, sędziów, wolontariuszy, punkt wydawania posiłków oraz moduł dla kibiców. Każda grupa pracuje na własnym dostępie — zawodnik zgłasza się i sprawdza status, weterynarz potwierdza kontrolę z telefonu, wolontariusz otrzymuje grafik, organizator ma podgląd całości.\n\nWdrożenie: zawody Twisted Trail, październik 2026.',
          pills: ['Next.js', 'TypeScript', 'Supabase', 'Vercel'],
          screenshots: [],
          stats: [
            { num: '7', label: 'Grup użytkowników' },
            { num: 'X 2026', label: 'Planowane wdrożenie' },
          ],
        },
        {
          slug: 'konwerter-paliwowy',
          flag: 'Produkcja · 2026',
          name: 'Konwerter kart paliwowych',
          desc: 'Dane z kart flotowych wymagały comiesięcznego, ręcznego przepisywania do arkusza rozliczeniowego — czasochłonnego i podatnego na błędy, które ujawniały się dopiero przy zamknięciu okresu. Narzędzie przetwarza plik źródłowy i zwraca gotowe zestawienie. Działa w całości w przeglądarce, dane nie opuszczają komputera użytkownika.',
          longDesc: 'Dane z kart flotowych wymagały comiesięcznego, ręcznego przepisywania do arkusza rozliczeniowego — czasochłonnego i podatnego na błędy, które ujawniały się dopiero przy zamknięciu okresu.\n\nNarzędzie wczytuje pliki Orlen i TransAkt i generuje gotowe zestawienia w dwóch docelowych formatach. Automatycznie oznacza duplikaty i błędne odczyty licznika, zanim trafią do rozliczenia. Działa w całości w przeglądarce, dane nie opuszczają komputera użytkownika.',
          pills: ['HTML', 'JavaScript', 'SheetJS', 'JSZip'],
          screenshots: [],
          stats: [
            { num: '1h+', label: 'Oszczędność tygodniowo' },
            { num: 'Codziennie', label: 'W użyciu' },
          ],
        },
        {
          slug: 'dane-floty',
          flag: 'Produkcja · 2026',
          name: 'System danych floty (PWA)',
          desc: 'Dane techniczne pojazdów przechowywane były w segregatorze i w pamięci kierownika — kierowca w trasie musiał telefonować, żeby je zweryfikować. Aplikacja udostępnia komplet informacji o 120 pojazdach bezpośrednio w telefonie, również poza zasięgiem sieci.',
          longDesc: 'Dane techniczne pojazdów przechowywane były w segregatorze i w pamięci kierownika. Kierowca w trasie albo mechanik w warsztacie musieli telefonować do biura, żeby zweryfikować podstawową informację o aucie.\n\nAplikacja udostępnia komplet informacji o 120 pojazdach bezpośrednio w telefonie, również poza zasięgiem sieci — dane są cache’owane lokalnie na urządzeniu. Własna warstwa logowania.',
          pills: ['Next.js', 'TypeScript', 'Neon Postgres', 'PWA / IndexedDB', 'Vercel'],
          screenshots: [],
          stats: [
            { num: '120', label: 'Pojazdów' },
            { num: 'Offline', label: 'Działa bez zasięgu' },
          ],
        },
      ],
    },
    about: {
      tag: 'O mnie',
      title1: 'Doświadczenie operacyjne,',
      title2: 'nie tylko techniczne',
      paras: [
        'Zanim zacząłem tworzyć oprogramowanie, przez ponad siedem lat pracowałem w sprzedaży i administracji — w firmach z branży motoryzacyjnej i energetycznej. Nadzorowałem flotę pojazdów, prowadziłem ewidencję kosztów i fakturowanie.',
        'Proces, który chcesz uporządkować, prawdopodobnie kiedyś prowadziłem ręcznie: w arkuszu, na papierze, w Comarch Optima albo w systemie CRM, który nie był do tego przeznaczony. Wiem, w których miejscach takie rozwiązania zawodzą i dlaczego pracownicy omijają system, który im przeszkadza.',
        'Twojej branży nie znam i nie będę tego udawał. Rozpoznaję natomiast moment, w którym pada zdanie: „to robimy ręcznie, bo tak było zawsze".',
        'Pierwszą działającą wersję przedstawiam w ciągu kilku tygodni, nie kwartałów. Pracuję nad jednym projektem jednocześnie i nie przekazuję go dalej — wszystko, co trafia na produkcję, przechodzi przez moje ręce.',
      ],
      facts: [
        { key: 'LinkedIn', value: '/in/tomaszcudzich', href: 'https://linkedin.com/in/tomaszcudzich' },
        { key: 'GitHub',   value: '@tomaszcudzich',      href: 'https://github.com/tomaszcudzich' },
      ],
    },
    process: {
      tag: 'Jak pracuję',
      title: 'Cztery kroki, bez niespodzianek',
      sub: 'Ten sam przebieg niezależnie od tego, czy powstaje strona, sklep, czy system dla całej firmy. Zmienia się skala, nie sposób pracy.',
      steps: [
        {
          num: '01',
          title: 'Rozmowa o tym, jak jest dziś',
          desc: 'Pokazujesz mi, jak wygląda to teraz — arkusz, zeszyt, obecna strona, cokolwiek jest w użyciu. Pytam, dopóki nie zrozumiem. Wychodzę z listą tego, co ma się dziać, i widełkami kosztu przed rozpoczęciem prac.',
        },
        {
          num: '02',
          title: 'Wersja do obejrzenia',
          desc: 'Zamiast opisów w dokumencie dostajesz działającą wersję w przeglądarce, na własnych, realnych przypadkach. Poprawki na tym etapie są tanie — po wdrożeniu przestają być.',
        },
        {
          num: '03',
          title: 'Wdrożenie',
          desc: 'Uruchomienie na produkcji, przeniesienie danych, konta dla pracowników, kopie zapasowe od pierwszego dnia. Krótkie przejście przez aplikację z osobami, które będą z niej korzystać.',
        },
        {
          num: '04',
          title: 'Przekazanie i opieka',
          desc: 'Kod, baza danych i dostępy pozostają Twoją własnością. Repozytorium przenoszę na wskazane konto, hasła i konfigurację przekazuję na piśmie. Rozwiązanie opiera się na powszechnie stosowanych technologiach, dzięki czemu działa niezależnie ode mnie, a jego przejęcie przez innego programistę nie wymaga dodatkowej pracy. Pozostaję do dyspozycji przy rozwoju i poprawkach, ale nie jestem warunkiem działania systemu.',
        },
      ],
    },
    pricing: {
      tag: 'Cennik',
      title: 'Żeby było wiadomo, czy rozmawiamy o tej samej skali',
      sub: 'Nie sprzedaję gotowego produktu, więc każda wycena jest inna. Nie lubię jednak, kiedy o cenę trzeba dopytywać — poniżej punkt wyjścia i to, co za nim stoi.',
      groups: [
        {
          label: 'Projekty',
          items: [
            {
              name: 'Narzędzie i automatyzacja',
              price: 'od 3 000 zł',
              scope: 'Jeden proces: wczytanie pliku, przeliczenie, eksport gotowego zestawienia. Działa w przeglądarce, realizacja w dniach, nie tygodniach.',
            },
            {
              name: 'Strona firmowa',
              price: 'od 4 000 zł',
              scope: 'Do pięciu podstron, teksty na podstawie rozmowy, formularz kontaktowy, klauzula RODO, wdrożenie razem z domeną i certyfikatem.',
            },
            {
              name: 'Sklep internetowy',
              price: 'wycena po rozmowie',
              scope: 'Zakres bywa zbyt różny, żeby podać uczciwe „od" — sklep na gotowej platformie i sklep pisany od podstaw to dwa różne przedsięwzięcia. Widełki przedstawiam na pierwszej rozmowie, przed rozpoczęciem prac.',
            },
            {
              name: 'System dla firmy',
              price: 'od 15 000 zł',
              scope: 'Kartoteki, historia zmian, konta z uprawnieniami, raporty, automatyczne kopie bazy, wdrożenie produkcyjne i przejście przez aplikację z zespołem, który będzie z niej korzystać.',
            },
          ],
        },
        {
          label: 'Współpraca stała',
          items: [
            {
              name: 'Podwykonawstwo',
              price: '170–200 zł / h',
              scope: 'Rozliczenie godzinowe, praca w Twoim repozytorium i Twoim standardzie. Dla firm i innych wykonawców.',
            },
            {
              name: 'Opieka po wdrożeniu',
              price: 'od 400 zł / mc',
              scope: 'Monitoring, kopie zapasowe, aktualizacje i drobne poprawki w ramach godziny miesięcznie. Opcjonalna — system ma działać także bez niej.',
            },
          ],
        },
      ],
      note: 'Kwoty są netto i stanowią punkt wyjścia, nie widełki „do". Na koszt wpływa liczba procesów, integracje z tym, co już u Ciebie działa, oraz to, czy dane trzeba przenieść ze starego rozwiązania. Pierwsza rozmowa i wstępna wycena są bezpłatne i niezobowiązujące.',
    },
    faq: {
      tag: 'Pytania',
      title: 'Trzy rzeczy, o które pytają najczęściej',
      items: [
        {
          q: 'Ile trwa realizacja?',
          a: 'Narzędzie — kilka dni. Strona firmowa — od dwóch do czterech tygodni. System dla firmy — od trzech tygodni, zależnie od liczby procesów. Termin przedstawiam razem z wyceną, przed rozpoczęciem prac.',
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
      title1: 'Opisz,',
      title2: 'jak wygląda to dzisiaj',
      desc: 'Nie musisz wiedzieć, jakiego rozwiązania szukasz ani jak je nazwać. Wystarczy kilka zdań o tym, które czynności wykonywane są dziś ręcznie. Odpowiadam w ciągu 24 godzin w dni robocze. Pierwsza rozmowa i wstępna wycena są bezpłatne i niezobowiązujące.',
      links: [
        { key: 'Telefon',  value: '664 962 979',              href: 'tel:+48664962979' },
        { key: 'Email',    value: 'kontakt@tomaszcudzich.pl', href: 'mailto:kontakt@tomaszcudzich.pl' },
        { key: 'LinkedIn', value: '/in/tomaszcudzich',        href: 'https://linkedin.com/in/tomaszcudzich' },
      ],
      form: {
        name:    'Imię i nazwisko',
        namePh:  'Jan Kowalski',
        email:   'Email',
        emailPh: 'jan@firma.pl',
        msg:     'Wiadomość',
        msgPh:   'Kilka zdań o tym, co dziś robisz ręcznie...',
        send:    'Wyślij wiadomość',
        success: 'Dziękuję — odezwę się wkrótce',
        error:   'Coś poszło nie tak — spróbuj ponownie.',
      },
      rodo: {
        before: 'Administratorem danych jest Tomasz Cudzich, Marsów 95, 34-600 Limanowa, NIP 9452256748. Dane z formularza przetwarzam wyłącznie w celu odpowiedzi na zapytanie. Przysługuje Ci prawo dostępu do danych, ich sprostowania i usunięcia. Szczegóły w ',
        linkLabel: 'Polityce prywatności',
        after: '.',
      },
    },
    footer: {
      copy: '© 2026 Tomasz Cudzich',
      loc: 'Software Engineer',
      company: 'Tomasz Cudzich',
      legal: 'NIP 9452256748 · Marsów 95, 34-600 Limanowa',
      phone: '664 962 979',
      phoneHref: 'tel:+48664962979',
      privacy: 'Polityka prywatności',
    },
  },

  en: {
    meta: {
      title: 'Systems, websites and stores for business — Tomasz Cudzich',
      description: 'I design and deploy systems for companies whose processes still run on spreadsheets and paper. Company websites and online stores. One person: design, code, deployment.',
    },
    nav: {
      services: 'Services',
      work: 'Work',
      process: 'How I work',
      pricing: 'Pricing',
      about: 'About',
      stack: 'Stack',
      contact: 'Contact',
    },
    hero: {
      tagline: 'For small and mid-sized businesses',
      title1: 'Systems for companies that',
      title2: 'have outgrown the spreadsheet',
      desc: 'Records, fleets, warehouses, job orders, sign-ups — wherever a process no longer fits in Excel, email and handwritten notes. I design and deploy web applications for small and mid-sized businesses, and I also build company websites and online stores. I run every project personally, from gathering requirements to the production launch.',
      cta1: 'Describe your process',
      cta2: 'Selected work',
      live: 'Live in production',
      scroll: 'Scroll',
    },
    services: {
      tag: '01 — 04',
      title: 'What I do',
      sub: 'Four kinds of work — from a single page to the system a company’s daily operations run on.',
      items: [
        {
          num: '01',
          title: 'Custom systems and applications',
          desc: 'Records, registries, fleets, warehouses, job orders, sign-ups. An application built around your specific process, available from any device — instead of spreadsheets and paper.',
        },
        {
          num: '02',
          title: 'Websites and online stores',
          desc: 'A one-pager, a company site, a store. From a single page that has to look good and load fast, to selling online with payments and integrations. On an existing platform or written from scratch — the scope decides, not the other way round.',
        },
        {
          num: '03',
          title: 'Tools and automation',
          desc: 'Converters, integrations and single-purpose tools that replace tedious manual work. Sometimes it’s one screen that saves hours every month.',
        },
        {
          num: '04',
          title: 'Engineering support',
          desc: 'I join your project as a subcontractor — taking on a specific module or an entire layer. I work in your repository and your conventions; the code stays with you.',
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
          desc: 'Before the rollout, tyre sets were tracked in a spreadsheet, inspection dates were kept in someone’s head, and running costs were scattered across invoices. The system brings it together: 120 vehicles, the full history of every set, reminders before a change and a live view of costs. Available from a phone as well, right on the shop floor.',
          longDesc: 'Before the rollout, tyre sets were tracked in a spreadsheet, inspection dates were kept in someone’s head, and running costs were scattered across invoices. Checking whether a set was in stock meant walking to the warehouse or asking the drivers.\n\nThe system brings it together: 120 vehicles, records of vehicles, drivers and tyre sets, the full history of every set, reminders before a change and a live view of running costs. Multi-user login, automatic database backups. Available from a phone as well, right on the shop floor.\n\nI used to run a vehicle fleet myself — I knew the requirements for this system from my own work.\n\nDeployed to production in 2026. The screenshots show placeholder data.',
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
          flag: 'In progress · October 2026',
          name: 'SKYLOS Twisted Trail, event management system',
          desc: 'Complete management of a sports event in one system: race office, veterinary check, stake out, judges, volunteers, catering point and a module for spectators. Seven user groups, each with its own access. Going live at the Twisted Trail event in October 2026.',
          longDesc: 'Sports events are usually run on spreadsheets and paper: entries taken by email, veterinary checks ticked off on a printout, stake out assigned on site, judges and volunteers coordinated by phone.\n\nThe system covers the whole event: race office, veterinary check, stake out, judges, volunteers, catering point and a module for spectators. Each group works with its own access — a competitor signs up and checks their status, the vet confirms a check from a phone, a volunteer receives their schedule, the organiser sees the whole picture.\n\nGoing live at the Twisted Trail event, October 2026.',
          pills: ['Next.js', 'TypeScript', 'Supabase', 'Vercel'],
          screenshots: [],
          stats: [
            { num: '7', label: 'User groups' },
            { num: 'Oct 2026', label: 'Planned launch' },
          ],
        },
        {
          slug: 'konwerter-paliwowy',
          flag: 'Production · 2026',
          name: 'Fuel-card converter',
          desc: 'Fuel-card data had to be retyped into a billing spreadsheet every month — slow work, prone to errors that only surfaced when the period was closed. The tool processes the source file and returns a finished report. It runs entirely in the browser; the data never leaves the user’s computer.',
          longDesc: 'Fuel-card data had to be retyped into a billing spreadsheet every month — slow work, prone to errors that only surfaced when the accounting period was closed.\n\nThe tool reads the Orlen and TransAkt files and generates finished reports in two target formats. It automatically flags duplicates and faulty odometer readings before they reach billing. It runs entirely in the browser; the data never leaves the user’s computer.',
          pills: ['HTML', 'JavaScript', 'SheetJS', 'JSZip'],
          screenshots: [],
          stats: [
            { num: '1h+', label: 'Saved per week' },
            { num: 'Daily', label: 'In use' },
          ],
        },
        {
          slug: 'dane-floty',
          flag: 'Production · 2026',
          name: 'Fleet data system (PWA)',
          desc: 'Technical data for the vehicles lived in a ring binder and in the manager’s memory — a driver on the road had to call in to verify it. The application makes the full details of 120 vehicles available straight from a phone, including out of network coverage.',
          longDesc: 'Technical data for the vehicles lived in a ring binder and in the manager’s memory. A driver on the road, or a mechanic in the workshop, had to call the office to verify a basic detail about a vehicle.\n\nThe application makes the full details of 120 vehicles available straight from a phone, including out of network coverage — the data is cached locally on the device. A custom authentication layer.',
          pills: ['Next.js', 'TypeScript', 'Neon Postgres', 'PWA / IndexedDB', 'Vercel'],
          screenshots: [],
          stats: [
            { num: '120', label: 'Vehicles' },
            { num: 'Offline', label: 'Works without signal' },
          ],
        },
      ],
    },
    about: {
      tag: 'About',
      title1: 'Operational experience,',
      title2: 'not only technical',
      paras: [
        'Before I started building software, I spent more than seven years in sales and administration — in companies from the automotive and energy sectors. I supervised a vehicle fleet, kept cost records and handled invoicing.',
        'The process you want to put in order is probably one I once ran by hand: in a spreadsheet, on paper, in Comarch Optima or in a CRM that was never meant for it. I know where those arrangements break down, and why staff work around a system that gets in their way.',
        'I don’t know your industry and I won’t pretend otherwise. What I do recognise is the moment someone says: “we do this by hand, because that’s how it has always been done”.',
        'I present the first working version within weeks, not quarters. I work on one project at a time and I don’t hand it off — everything that reaches production passes through my hands.',
      ],
      facts: [
        { key: 'LinkedIn', value: '/in/tomaszcudzich', href: 'https://linkedin.com/in/tomaszcudzich' },
        { key: 'GitHub',   value: '@tomaszcudzich',      href: 'https://github.com/tomaszcudzich' },
      ],
    },
    process: {
      tag: 'How I work',
      title: 'Four steps, no surprises',
      sub: 'The same sequence whether we build a website, a store or a system for the whole company. The scale changes, the way of working doesn’t.',
      steps: [
        {
          num: '01',
          title: 'A conversation about how it works today',
          desc: 'You show me how it is done now — the spreadsheet, the notebook, the current site, whatever is in use. I keep asking until I understand it. I come back with a list of what has to happen and a price range, before any work starts.',
        },
        {
          num: '02',
          title: 'A version you can look at',
          desc: 'Instead of descriptions in a document, you get a working version in the browser, running on your own real cases. Changes are cheap at this stage — after launch they stop being cheap.',
        },
        {
          num: '03',
          title: 'Deployment',
          desc: 'Going live, migrating the data, accounts for your staff, backups from day one. A short walkthrough with the people who will actually use it.',
        },
        {
          num: '04',
          title: 'Handover and care',
          desc: 'The code, the database and the access remain your property. I transfer the repository to the account you specify, and hand over passwords and configuration in writing. The solution is built on widely used technology, so it runs independently of me and another developer can take it over without extra work. I remain available for further work and fixes, but I am not a condition for the system to run.',
        },
      ],
    },
    pricing: {
      tag: 'Pricing',
      title: 'So you know whether we’re talking about the same scale',
      sub: 'I don’t sell an off-the-shelf product, so every quote is different. But I don’t like it when you have to ask for a price — here is the starting point and what stands behind it.',
      groups: [
        {
          label: 'Projects',
          items: [
            {
              name: 'Tool and automation',
              price: 'from 3,000 PLN',
              scope: 'One process: read the file, process it, export a finished report. Runs in the browser, delivered in days rather than weeks.',
            },
            {
              name: 'Company website',
              price: 'from 4,000 PLN',
              scope: 'Up to five pages, copy based on our conversation, contact form, GDPR notice, deployment together with the domain and certificate.',
            },
            {
              name: 'Online store',
              price: 'quoted after a call',
              scope: 'The scope varies too much for an honest “from” — a store on an existing platform and one written from scratch are two different undertakings. You get a range on the first call, before any work starts.',
            },
            {
              name: 'System for a company',
              price: 'from 15,000 PLN',
              scope: 'Records, change history, accounts with permissions, reports, automatic database backups, production deployment and a walkthrough with your team.',
            },
          ],
        },
        {
          label: 'Ongoing work',
          items: [
            {
              name: 'Engineering support',
              price: '170–200 PLN / h',
              scope: 'Billed hourly, working in your repository and your conventions. For companies and for other contractors.',
            },
            {
              name: 'Post-launch care',
              price: 'from 400 PLN / mo',
              scope: 'Monitoring, backups, updates and small fixes within one hour per month. Optional — the system has to run without it too.',
            },
          ],
        },
      ],
      note: 'Amounts are net and are a starting point, not a cap. The cost depends on the number of processes, integrations with what you already run, and whether data has to be migrated from an older solution. The first conversation and an initial estimate are free, with no obligation.',
    },
    faq: {
      tag: 'Questions',
      title: 'The three things people ask most often',
      items: [
        {
          q: 'How long does it take?',
          a: 'A tool — a few days. A company website — two to four weeks. A system for a company — from three weeks, depending on the number of processes. You get the timeline together with the quote, before any work starts.',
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
      title2: 'how it works today',
      desc: 'You don’t need to know what solution you are looking for, or what to call it. A few sentences about which tasks are still done by hand are enough. I reply within 24 hours on business days. The first conversation and an initial estimate are free, with no obligation.',
      links: [
        { key: 'Phone',    value: '+48 664 962 979',          href: 'tel:+48664962979' },
        { key: 'Email',    value: 'kontakt@tomaszcudzich.pl', href: 'mailto:kontakt@tomaszcudzich.pl' },
        { key: 'LinkedIn', value: '/in/tomaszcudzich',        href: 'https://linkedin.com/in/tomaszcudzich' },
      ],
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
      copy: '© 2026 Tomasz Cudzich',
      loc: 'Software Engineer',
      company: 'Tomasz Cudzich',
      legal: 'VAT ID 9452256748 · Marsów 95, 34-600 Limanowa',
      phone: '+48 664 962 979',
      phoneHref: 'tel:+48664962979',
      privacy: 'Privacy Policy',
    },
  },
} as const;
