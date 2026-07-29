export type Lang = 'pl' | 'en';

/**
 * Teksty strony. Struktura wg MARKA.md część 2 (kolejność sekcji).
 * PL = wersja finalna z MARKA. EN = wstępne tłumaczenie (dopracowanie: Etap 6).
 * Miejsca 【...】 czekają na dane od Tomasza.
 */
export const content = {
  pl: {
    meta: {
      title: 'Systemy do ewidencji i operacji dla małych firm — Tomasz Cudzich',
      description:
        'Aplikacje webowe zastępujące Excel i papierową ewidencję. Floty, magazyny, warsztaty, usługi. Dziewięć lat doświadczenia operacyjnego, wdrożenia działające produkcyjnie.',
    },
    nav: {
      problem: 'Problem',
      dlaKogo: 'Dla kogo',
      proces: 'Jak pracuję',
      wdrozenia: 'Wdrożenia',
      oMnie: 'O mnie',
      cennik: 'Cennik',
      kontakt: 'Kontakt',
    },
    hero: {
      eyebrow: 'Systemy dla małych i średnich firm',
      quote: 'Aplikacje webowe zamiast Excela i papierowej ewidencji.',
      subtitle:
        'Buduję systemy dla firm z flotą, magazynem, warsztatem i grafikiem zleceń — tam, gdzie kluczowy proces trzyma się na arkuszu, zeszycie albo pamięci jednej osoby.',
      cta: 'Opowiedz mi o swoim procesie',
      ctaNote: '30 minut rozmowy. Bez slajdów, bez zobowiązań. Odpowiadam tego samego dnia roboczego.',
      ctaSecondary: 'Zobacz wdrożenia',
    },
    problem: {
      eyebrow: 'Brzmi znajomo?',
      title: 'Excel nie jest problemem. Problemem jest to, co się dzieje, kiedy tej jednej osoby nie ma.',
      points: [
        'Plik, który otwiera tylko jedna osoba, bo tylko ona wie, gdzie co jest.',
        'Przegląd, który minął, bo przypomnienie było w czyjejś głowie.',
        'Trzy wersje tego samego arkusza i nikt nie wie, która jest aktualna.',
        'Godziny miesięcznie na zestawienie, które powinno powstawać samo.',
        'Nowy pracownik uczy się procesu pół roku, bo nigdzie nie jest zapisany.',
        'Pytanie „ile tego mamy?", na które nikt nie odpowiada od ręki.',
      ],
      close:
        'Każdy z tych punktów ma swoją cenę. Zwykle nikt jej nie liczy, bo płaci się ją w godzinach, a nie fakturach.',
    },
    dlaKogo: {
      eyebrow: 'Zakres',
      title: 'Branża nie ma znaczenia. Znaczenie ma to, czy proces da się opisać.',
      tiles: [
        { title: 'Floty i transport', desc: 'Pojazdy, kierowcy, przeglądy, paliwo, opony, koszty eksploatacji.' },
        { title: 'Magazyny i produkcja', desc: 'Stany, przyjęcia i wydania, kompletacja, ewidencja partii, inwentaryzacja.' },
        { title: 'Warsztaty i usługi', desc: 'Zlecenia, historia klienta i sprzętu, grafik pracy, rozliczenia.' },
        { title: 'Handel i jednoosobowe firmy', desc: 'Zamówienia, dokumenty, cenniki, proste ewidencje zamiast pięciu arkuszy.' },
      ],
      footer:
        'Nie ma Cię na tej liście? Jeśli robisz coś powtarzalnego w Excelu, to prawdopodobnie da się to zautomatyzować. Napisz i sprawdzimy.',
    },
    proces: {
      eyebrow: 'Proces',
      steps: [
        {
          num: '01',
          title: 'Rozmowa o procesie',
          desc: '30 minut. Nie o technologii, tylko o tym, jak dziś to robicie. Pytam, gdzie się zacina i co zajmuje najwięcej czasu. Wychodzisz z listą tego, co da się zautomatyzować, i widełkami cenowymi — nawet jeśli nie zdecydujesz się na współpracę.',
        },
        {
          num: '02',
          title: 'Działający wycinek w dwa tygodnie',
          desc: 'Nie makieta i nie prezentacja. Klikalna aplikacja z jednym prawdziwym procesem i Waszymi danymi. Zobaczysz, czy to faktycznie działa, zanim zapadnie decyzja o całości.',
        },
        {
          num: '03',
          title: 'Wdrożenie i opieka',
          desc: 'Uruchomienie, przeniesienie danych z arkuszy, szkolenie zespołu, poprawki po pierwszych tygodniach użytkowania. Potem stały kontakt — nie znikam po odbiorze.',
        },
      ],
    },
    wdrozenia: {
      eyebrow: 'Realizacje',
      title: 'Systemy, które działają produkcyjnie i są używane codziennie.',
      note: 'Nazwy klientów podaję na życzenie w rozmowie.',
      labelKlient: 'Klient',
      labelRok: 'Rok',
      labelStatus: 'Status',
      labelSkala: 'Skala',
      labelProblem: 'Problem',
      labelRozwiazanie: 'Co zbudowałem',
      labelRozwiazanieToku: 'Co buduję',
      labelEfekt: 'Efekt',
      labelTech: 'Technologia',
      labelScreens: 'Zrzuty ekranu',
      screensNote: 'Dane na zrzutach są testowe.',
      screensClose: 'Zamknij',
      screensPrev: 'Poprzedni',
      screensNext: 'Następny',
    },
    oMnie: {
      eyebrow: 'Kto za tym stoi',
      paras: [
        'Przez dziewięć lat sprzedawałem części samochodowe.',
        'Wiem, jak wygląda magazyn w piątek po południu. Wiem, dlaczego „zrobimy to na razie w Excelu" zawsze wydaje się szybsze i dlaczego po dwóch latach ten arkusz ma czternaście zakładek. Byłem tą osobą, która pamiętała, gdzie co leży.',
        'Dziś piszę oprogramowanie. To ta sama robota, tylko z drugiej strony biurka: zamiast obchodzić ograniczenia arkusza, buduję narzędzie, które ich nie ma.',
        'Pracuję sam i tak zostanie. Rozmawiasz z osobą, która pisze kod — nie z opiekunem klienta, który przekaże dalej. Jeden numer telefonu, jedna odpowiedzialność, jeden termin.',
        'Korzystam z narzędzi AI. Nie po to, żeby ciąć koszty, tylko żeby dowozić szybciej to, co wcześniej zajmowało miesiące. Za każdą linią kodu, która trafia do Was, odpowiadam ja.',
      ],
    },
    cennik: {
      eyebrow: 'Widełki',
      title: 'Żebyś wiedział, czy rozmawiamy o tej samej skali.',
      intro:
        'Nie sprzedaję gotowca, więc każda wycena jest inna. Ale nie lubię, kiedy trzeba się o cenę dopytywać, więc podaję punkt wyjścia.',
      tiers: [
        { name: 'Narzędzie', desc: 'Jeden proces, jeden formularz, eksport danych.', price: 'od 3 000 zł · 1–2 tygodnie' },
        { name: 'System działowy', desc: 'Kartoteki, historia, uprawnienia, powiadomienia, raporty.', price: 'od 12 000 zł · 4–8 tygodni' },
        { name: 'Rozbudowa i opieka', desc: 'Rozwój istniejącego systemu, wsparcie, poprawki.', price: 'rozliczenie godzinowe lub abonament miesięczny' },
      ],
      footnote: 'Pierwsza rozmowa i wstępna wycena — bezpłatnie.',
    },
    kontakt: {
      title: 'Opowiedz mi o swoim procesie',
      desc: 'Napisz w dwóch zdaniach, co dziś robicie ręcznie. Odezwę się tego samego dnia roboczego i umówimy 30 minut rozmowy.',
      form: {
        imie: 'Imię',
        imiePh: 'Jan Kowalski',
        firma: 'Firma',
        firmaPh: 'Nazwa firmy',
        email: 'E-mail',
        emailPh: 'jan@firma.pl',
        proces: 'Co dziś robicie ręcznie?',
        procesPh: 'Kilka zdań o procesie...',
        send: 'Wyślij wiadomość',
        success: 'Wiadomość wysłana. Odezwę się w ciągu jednego dnia roboczego.',
        error: 'Nie udało się wysłać. Napisz bezpośrednio na kontakt@tomaszcudzich.pl',
      },
      rodo: {
        before:
          'Administratorem danych jest Tomasz Cudzich, Marsów 95, 34-600 Limanowa, NIP 9452256748. Dane z formularza przetwarzam wyłącznie w celu odpowiedzi na zapytanie. Przysługuje Ci prawo dostępu do danych, ich sprostowania i usunięcia. Szczegóły w ',
        linkLabel: 'Polityce prywatności',
        after: '.',
      },
    },
    stopka: {
      role: 'Software Engineer',
      company: 'Tomasz Cudzich',
      nip: 'NIP 9452256748',
      address: 'Marsów 95, 34-600 Limanowa',
      email: 'kontakt@tomaszcudzich.pl',
      phone: '【telefon】',
      github: 'GitHub',
      githubUrl: 'https://github.com/tomaszcudzich',
      linkedin: 'LinkedIn',
      linkedinUrl: 'https://linkedin.com/in/tomaszcudzich',
      privacy: 'Polityka prywatności',
      copy: '© 2026 Tomasz Cudzich',
    },
  },

  en: {
    meta: {
      title: 'Record-keeping and operations systems for small businesses — Tomasz Cudzich',
      description:
        'Web applications that replace Excel and paper record-keeping. Fleets, warehouses, workshops, services. Nine years of operational experience, deployments running in production.',
    },
    nav: {
      problem: 'Problem',
      dlaKogo: 'Who for',
      proces: 'How I work',
      wdrozenia: 'Work',
      oMnie: 'About',
      cennik: 'Pricing',
      kontakt: 'Contact',
    },
    hero: {
      // EN wariant hero do wyboru w Etapie 6 — na razie draft.
      eyebrow: 'Systems for small and mid-sized businesses',
      quote: 'Web apps instead of Excel and paper record-keeping.',
      subtitle:
        'I build systems for firms with a fleet, a warehouse, a workshop and a job schedule — where the key process runs on a spreadsheet, a notebook or one person’s memory.',
      cta: 'Tell me about your process',
      ctaNote: 'A 30-minute call. No slides, no strings. I reply the same business day.',
      ctaSecondary: 'See the work',
    },
    problem: {
      eyebrow: 'Sound familiar?',
      title: 'Excel is not the problem. The problem is what happens when that one person is away.',
      points: [
        'A file only one person opens, because only they know where everything is.',
        'An inspection that lapsed, because the reminder was in someone’s head.',
        'Three versions of the same spreadsheet and nobody knows which is current.',
        'Hours every month on a report that should build itself.',
        'A new hire spends six months learning the process, because it is written down nowhere.',
        'The question “how much of this do we have?” that nobody can answer on the spot.',
      ],
      close:
        'Every one of these has a price. Usually nobody adds it up, because it’s paid in hours, not invoices.',
    },
    dlaKogo: {
      eyebrow: 'Scope',
      title: 'The industry does not matter. What matters is whether the process can be described.',
      tiles: [
        { title: 'Fleets and transport', desc: 'Vehicles, drivers, inspections, fuel, tyres, running costs.' },
        { title: 'Warehouses and production', desc: 'Stock, receipts and issues, picking, batch records, stocktaking.' },
        { title: 'Workshops and services', desc: 'Jobs, client and equipment history, work schedule, billing.' },
        { title: 'Trade and sole traders', desc: 'Orders, documents, price lists, simple records instead of five spreadsheets.' },
      ],
      footer:
        'Not on this list? If you do something repetitive in Excel, it can probably be automated. Get in touch and we’ll take a look.',
    },
    proces: {
      eyebrow: 'Process',
      steps: [
        {
          num: '01',
          title: 'A conversation about the process',
          desc: '30 minutes. Not about technology, but about how you do it today. I ask where it jams and what takes the most time. You leave with a list of what can be automated and a price range — even if you decide not to work with me.',
        },
        {
          num: '02',
          title: 'A working part in two weeks',
          desc: 'Not a mockup and not a presentation. A clickable app with one real process and your data. You’ll see whether it actually works before you commit to the whole thing.',
        },
        {
          num: '03',
          title: 'Deployment and support',
          desc: 'Launch, data migration from spreadsheets, team training, fixes after the first weeks of use. Then ongoing contact — I don’t disappear after handover.',
        },
      ],
    },
    wdrozenia: {
      eyebrow: 'Selected work',
      title: 'Systems that run in production and are used every day.',
      note: 'I share client names on request during a conversation.',
      labelKlient: 'Client',
      labelRok: 'Year',
      labelStatus: 'Status',
      labelSkala: 'Scale',
      labelProblem: 'Problem',
      labelRozwiazanie: 'What I built',
      labelRozwiazanieToku: 'What I’m building',
      labelEfekt: 'Result',
      labelTech: 'Technology',
      labelScreens: 'Screenshots',
      screensNote: 'Screenshots use test data.',
      screensClose: 'Close',
      screensPrev: 'Previous',
      screensNext: 'Next',
    },
    oMnie: {
      eyebrow: 'Who’s behind this',
      paras: [
        'For nine years I sold car parts.',
        'I know what a warehouse looks like on a Friday afternoon. I know why “let’s just do it in Excel for now” always seems faster, and why after two years that spreadsheet has fourteen tabs. I was the person who remembered where everything was.',
        'Today I write software. It’s the same job, just from the other side of the desk: instead of working around a spreadsheet’s limits, I build a tool that doesn’t have them.',
        'I work alone and it stays that way. You talk to the person who writes the code — not an account manager who passes it on. One phone number, one responsibility, one deadline.',
        'I use AI tools. Not to cut costs, but to deliver in less time what used to take months. I stand behind every line of code that reaches you.',
      ],
    },
    cennik: {
      eyebrow: 'Ranges',
      title: 'So you know whether we’re talking about the same scale.',
      intro:
        'I don’t sell an off-the-shelf product, so every quote is different. But I don’t like it when you have to chase a price, so here’s a starting point.',
      tiers: [
        { name: 'Tool', desc: 'One process, one form, data export.', price: 'from PLN 3,000 · 1–2 weeks' },
        { name: 'Departmental system', desc: 'Records, history, permissions, notifications, reports.', price: 'from PLN 12,000 · 4–8 weeks' },
        { name: 'Development and support', desc: 'Extending an existing system, support, fixes.', price: 'hourly or monthly retainer' },
      ],
      footnote: 'The first call and an initial estimate — free.',
    },
    kontakt: {
      title: 'Tell me about your process',
      desc: 'Tell me in two sentences what you do by hand today. I’ll reply the same business day and we’ll set up a 30-minute call.',
      form: {
        imie: 'Name',
        imiePh: 'John Smith',
        firma: 'Company',
        firmaPh: 'Company name',
        email: 'Email',
        emailPh: 'john@company.com',
        proces: 'What do you do by hand today?',
        procesPh: 'A few sentences about the process...',
        send: 'Send message',
        success: 'Message sent. I’ll be in touch within one business day.',
        error: 'Sending failed. Write directly to kontakt@tomaszcudzich.pl',
      },
      rodo: {
        before:
          'The data controller is Tomasz Cudzich, Marsów 95, 34-600 Limanowa, VAT ID 9452256748. I process the data submitted through this form solely to respond to your enquiry. You have the right to access, rectify and erase your data. Details in the ',
        linkLabel: 'Privacy Policy',
        after: '.',
      },
    },
    stopka: {
      role: 'Software Engineer',
      company: 'Tomasz Cudzich',
      nip: 'VAT ID 9452256748',
      address: 'Marsów 95, 34-600 Limanowa',
      email: 'kontakt@tomaszcudzich.pl',
      phone: '【telefon】',
      github: 'GitHub',
      githubUrl: 'https://github.com/tomaszcudzich',
      linkedin: 'LinkedIn',
      linkedinUrl: 'https://linkedin.com/in/tomaszcudzich',
      privacy: 'Privacy Policy',
      copy: '© 2026 Tomasz Cudzich',
    },
  },
} as const;
