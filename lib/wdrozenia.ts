import { Lang } from './content';

/**
 * Dane wdrożeń — jedno źródło prawdy dla sekcji Wdrożenia.
 * Dodanie kolejnego wdrożenia albo dopisanie nazwy klienta to zmiana DANYCH,
 * nie przebudowa komponentu. Wszystkie opisy klientów anonimowe wg MARKA 2.6:
 * `typ firmy` + `branża` + `skala`.
 */

type TT = { pl: string; en: string };

export type Wdrozenie = {
  /** klucz stabilny (nie renderowany jako nazwa klienta) */
  id: string;
  /** pasek specyfikacji — anonimowy typ klienta */
  klient: TT;
  rok: string;
  status: TT;
  skala?: TT;
  problem: TT;
  /** dla wdrożeń w toku traktowane jako „co buduję" */
  rozwiazanie: TT;
  /** efekt — pusty dla wdrożeń w toku */
  efekt?: TT;
  technologia: string[];
  /** true = wdrożenie w toku (nagłówek „Co buduję", brak efektu) */
  wToku?: boolean;
  /** zrzuty ekranu — dane na zrzutach są TESTOWE (firma testowa, generyczni kierowcy) */
  screenshots?: { src: string; alt: TT }[];
  /** wewnętrzne — do potwierdzenia przez Tomasza; nie renderowane */
  doPotwierdzenia?: boolean;
};

export const wdrozenia: Wdrozenie[] = [
  {
    id: 'magazyn-opon',
    klient: { pl: 'zakład produkcyjny, branża spożywcza', en: 'manufacturing plant, food industry' },
    rok: '2026',
    status: { pl: 'produkcja', en: 'production' },
    skala: { pl: '120 pojazdów', en: '120 vehicles' },
    problem: {
      pl: 'Żeby sprawdzić, czy dany komplet opon jest na stanie, trzeba było iść do magazynu i zobaczyć. A gdy akurat go tam nie było, pozostawało pytać kierowców albo polegać na pamięci — kto go ostatnio zdjął i gdzie leży. Ewidencja istniała wyłącznie w głowach ludzi.',
      en: 'To check whether a given set of tyres was in stock, someone had to walk to the warehouse and look. And when it was not there, the only options were to ask the drivers or rely on memory — who took it off last and where it now sits. The records existed only in people’s heads.',
    },
    rozwiazanie: {
      pl: 'Aplikacja webowa z kartotekami pojazdów, kierowców i kompletów opon. Pełna historia wymian sezonowych, katalog opon, logowanie z obsługą wielu użytkowników, automatyczne kopie bazy jako zabezpieczenie.',
      en: 'A web application with records of vehicles, drivers and tyre sets. Full history of seasonal changes, a tyre catalogue, multi-user login, and automatic database snapshots as a safeguard.',
    },
    efekt: {
      pl: 'Działa produkcyjnie i jest używana codziennie przez warsztat samochodowy. Stan opon całej floty widać od ręki — bez chodzenia do magazynu i bez pytania kogokolwiek.',
      en: 'Running in production and used daily by the vehicle workshop. The tyre status of the entire fleet is visible instantly — no trip to the warehouse, no asking anyone.',
    },
    technologia: ['Next.js', 'TypeScript', 'Prisma', 'PostgreSQL', 'NextAuth', 'Vercel'],
    screenshots: [
      { src: '/projekty/magazyn-opon/01_dashboard.png', alt: { pl: 'Panel główny — przegląd stanu floty i magazynu opon', en: 'Dashboard — fleet and tyre-stock overview' } },
      { src: '/projekty/magazyn-opon/02_pojazdy.png', alt: { pl: 'Lista pojazdów floty z przypisanymi oponami', en: 'Fleet vehicle list with assigned tyres' } },
      { src: '/projekty/magazyn-opon/03_komplety_opon.png', alt: { pl: 'Ewidencja kompletów opon', en: 'Tyre-set records' } },
      { src: '/projekty/magazyn-opon/04_kierowcy.png', alt: { pl: 'Kartoteka kierowców', en: 'Driver records' } },
    ],
  },
  {
    id: 'dane-floty',
    klient: { pl: 'zakład produkcyjny, branża spożywcza', en: 'manufacturing plant, food industry' },
    rok: '2026',
    status: { pl: 'produkcja', en: 'production' },
    skala: { pl: '120 pojazdów', en: '120 vehicles' },
    problem: {
      pl: 'Dane techniczne 120 pojazdów nie były nigdzie zapisane w dostępnej formie — funkcjonowały z pamięci. W warsztacie albo w trasie nie było jak szybko sprawdzić, co dotyczy konkretnego auta.',
      en: 'The technical data of 120 vehicles was not written down anywhere accessible — it lived in memory. In the workshop or on the road, there was no quick way to check the details of a specific vehicle.',
    },
    rozwiazanie: {
      pl: 'Aplikacja PWA działająca również bez zasięgu — komplet danych technicznych floty dostępny z telefonu. Własna warstwa logowania, dane cache’owane lokalnie na urządzeniu.',
      en: 'A PWA that works offline too — the full technical data of the fleet available from a phone. A custom auth layer, with data cached locally on the device.',
    },
    efekt: {
      pl: 'Używana codziennie. Dane o każdym pojeździe są zawsze pod ręką — bez dzwonienia do biura i bez wracania po dokumenty.',
      en: 'Used daily. Details for every vehicle are always at hand — no calling the office, no going back for paperwork.',
    },
    technologia: ['Next.js', 'TypeScript', 'Neon Postgres', 'PWA / IndexedDB', 'Vercel'],
  },
  {
    id: 'konwerter-paliwowy',
    klient: { pl: 'zakład produkcyjny, branża spożywcza', en: 'manufacturing plant, food industry' },
    rok: '2026',
    status: { pl: 'produkcja', en: 'production' },
    problem: {
      pl: 'Dane o tankowaniach z kart flotowych przychodziły w formatach, których nie dało się wprost wczytać do systemu rozliczeń. Zestawienia powstawały przez ręczne przepisywanie — czasochłonnie i z ryzykiem błędu.',
      en: 'Fuel-card refuelling data arrived in formats that could not be loaded straight into the billing system. Reports were produced by manual re-typing — slow and error-prone.',
    },
    rozwiazanie: {
      pl: 'Narzędzie wczytujące pliki Orlen i TransAkt i generujące gotowe arkusze w dwóch docelowych formatach. Automatycznie oznacza duplikaty i błędne odczyty licznika. Działa w całości w przeglądarce — dane nie opuszczają komputera.',
      en: 'A tool that reads the Orlen and TransAkt files and generates ready-made spreadsheets in two target formats. It automatically flags duplicates and faulty odometer readings. Runs entirely in the browser — the data never leaves the computer.',
    },
    efekt: {
      pl: 'Używane codziennie. Klient odzyskał ponad godzinę pracy tygodniowo — konwersja, która wymagała ręcznego przepisywania, to dziś kilka kliknięć.',
      en: 'Used daily. The client got back over an hour of work per week — a conversion that used to mean manual re-typing is now a few clicks.',
    },
    technologia: ['HTML', 'JavaScript', 'SheetJS', 'JSZip'],
  },
  {
    id: 'wdrozenie-04',
    klient: { pl: 'organizator zawodów sportowych', en: 'sports event organiser' },
    rok: '2026',
    status: { pl: 'wdrożenie sierpień 2026', en: 'launch August 2026' },
    wToku: true,
    doPotwierdzenia: true,
    problem: {
      pl: 'Rejestracja zawodników prowadzona mailem i w arkuszu. Organizator ręcznie zbiera zgłoszenia, weryfikuje ich kompletność i układa listy startowe.',
      en: 'Competitor registration handled over email and in a spreadsheet. The organiser collects entries by hand, checks them for completeness and builds the start lists.',
    },
    rozwiazanie: {
      pl: 'Publiczny formularz zgłoszeniowy i panel organizatora: weryfikacja zgłoszeń, zarządzanie kategoriami, generowanie list startowych, eksport danych.',
      en: 'A public entry form and an organiser panel: entry verification, category management, start-list generation and data export.',
    },
    technologia: ['Next.js', 'TypeScript', 'Supabase', 'Vercel'],
  },
];

/** Pomocnik: wybór języka z pola dwujęzycznego. */
export const t = (field: TT, lang: Lang): string => field[lang];
