import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Polityka prywatności — VL Code',
  description: 'Zasady przetwarzania danych osobowych w serwisie vlcode.pl.',
  alternates: { canonical: '/polityka-prywatnosci' },
};

export default function Page() {
  return (
    <main className="legal">
      <div className="wrap legal__inner">
        <Link className="legal__back" href="/">← Strona główna</Link>

        <h1 className="legal__title">Polityka prywatności</h1>
        <p className="legal__meta">Ostatnia aktualizacja: 10 grudnia 2026</p>

        {/*
          Dokument jest szkieletem przygotowanym jako punkt wyjścia — przed
          publikacją zalecany przegląd przez prawnika / specjalistę RODO.
          2026-07-30: dopisana analityka bezciasteczkowa (Vercel Web Analytics)
          oraz informacja o przekazywaniu źródła wejścia razem z formularzem.
          2026-12-08: marka VL Code, hosting i statystyki przeniesione z Vercel do Cloudflare.
          2026-12-10: kontakt przez Messengera (zwykły link m.me, bez skryptów Meta na stronie).
        */}

        <section className="legal__section">
          <h2>1. Administrator danych</h2>
          <p>
            Administratorem Twoich danych osobowych jest Tomasz Cudzich,
            jednoosobowa działalność gospodarcza działająca pod marką VL Code, adres: Marsów 95, 34-600 Limanowa,
            NIP 9452256748, REGON 522089148.
          </p>
          <p>
            Kontakt w sprawach dotyczących danych osobowych:{' '}
            <a href="mailto:kontakt@vlcode.pl">kontakt@vlcode.pl</a>.
          </p>
        </section>

        <section className="legal__section">
          <h2>2. Jakie dane zbieram i w jakim celu</h2>
          <p>
            Zbieram wyłącznie dane, które przekazujesz przez formularz kontaktowy:
            imię, nazwę firmy, adres e-mail oraz treść wiadomości. Jeśli piszesz przez
            Messengera, otrzymuję też nazwę Twojego profilu na Facebooku. Przetwarzam je w jednym
            celu — żeby odpowiedzieć na Twoje zapytanie i, w razie podjęcia współpracy,
            przygotować ofertę.
          </p>
          <p>
            Razem z wiadomością z formularza otrzymuję informację o źródle wejścia na stronę
            — czyli parametry kampanii z linku (jeśli link je zawierał) albo domenę, z której
            do mnie trafiłeś. Służy to wyłącznie do oceny, które działania informacyjne
            mają sens.
          </p>
          <p>
            Niezależnie od formularza zbierane są zbiorcze statystyki odwiedzin — opisane
            w punkcie 7.
          </p>
          <p>Nie profiluję użytkowników i nie podejmuję wobec nich decyzji w sposób zautomatyzowany.</p>
        </section>

        <section className="legal__section">
          <h2>3. Podstawa prawna</h2>
          <p>
            Art. 6 ust. 1 lit. b RODO — podjęcie działań na Twoje żądanie przed zawarciem
            umowy, oraz art. 6 ust. 1 lit. f RODO — prawnie uzasadniony interes
            administratora polegający na prowadzeniu korespondencji biznesowej.
          </p>
        </section>

        <section className="legal__section">
          <h2>4. Jak długo przechowuję dane</h2>
          <p>
            Korespondencję przechowuję przez 24 miesiące od ostatniego
            kontaktu, a następnie usuwam. Jeśli dojdzie do zawarcia umowy, dane
            rozliczeniowe przechowuję przez okres wymagany przepisami podatkowymi.
          </p>
        </section>

        <section className="legal__section">
          <h2>5. Komu powierzam dane</h2>
          <p>Do obsługi strony i formularza korzystam z usług podmiotów zewnętrznych:</p>
          <ul>
            <li>
              <strong>Formspree</strong> — obsługa formularza kontaktowego. Wiadomość
              wysłana formularzem przechodzi przez serwery tego dostawcy.
            </li>
            <li>
              <strong>Cloudflare</strong> — hosting strony oraz statystyki odwiedzin
              (Cloudflare Web Analytics). Dostawca przetwarza techniczne logi dostępowe
              (m.in. adres IP, typ przeglądarki) oraz zbiorcze dane o ruchu.
            </li>
            <li>
              <strong>Apple (iCloud Mail)</strong> — obsługa poczty. Korespondencja
              kierowana na adres kontakt@vlcode.pl przechodzi przez serwery
              poczty iCloud.
            </li>
            <li>
              <strong>Meta (Messenger)</strong> — jeśli napiszesz przez Messengera,
              wiadomość przetwarza Meta Platforms Ireland na własnych zasadach. Strona
              nie ładuje skryptów ani ciasteczek Meta; przycisk to zwykły link.
            </li>
            <li>
              <strong>Comarch</strong> — oprogramowanie do wystawiania faktur.
              Jeśli dojdzie do współpracy, dane niezbędne do rozliczenia trafiają
              do systemu fakturowego.
            </li>
          </ul>
          <p>
            Część z tych podmiotów może przetwarzać dane poza Europejskim Obszarem
            Gospodarczym, w oparciu o standardowe klauzule umowne zatwierdzone przez
            Komisję Europejską.
          </p>
        </section>

        <section className="legal__section">
          <h2>6. Twoje prawa</h2>
          <p>
            Masz prawo dostępu do swoich danych, ich sprostowania, usunięcia, ograniczenia
            przetwarzania, przenoszenia oraz wniesienia sprzeciwu wobec przetwarzania.
            Aby skorzystać z tych praw, napisz na{' '}
            <a href="mailto:kontakt@vlcode.pl">kontakt@vlcode.pl</a>.
          </p>
          <p>
            Przysługuje Ci również prawo wniesienia skargi do Prezesa Urzędu Ochrony Danych
            Osobowych (ul. Stawki 2, 00-193 Warszawa).
          </p>
        </section>

        <section className="legal__section">
          <h2>7. Pliki cookies i statystyki odwiedzin</h2>
          <p>
            Serwis <strong>nie zapisuje na Twoim urządzeniu plików cookies</strong> — ani
            własnych, ani analitycznych, ani marketingowych. W pamięci przeglądarki
            (localStorage) zapisywany jest wyłącznie Twój wybór języka, co jest niezbędne
            do działania strony.
          </p>
          <p>
            Do zliczania odwiedzin korzystam z <strong>Cloudflare Web Analytics</strong> — narzędzia
            działającego bez plików cookies i bez identyfikowania poszczególnych osób. Zbierane
            są dane zbiorcze: liczba wyświetleń, adres odwiedzanej podstrony, kraj, rodzaj
            urządzenia i źródło wejścia. Nie tworzę profili, nie łączę tych danych z Twoją
            osobą i nie śledzę Cię na innych stronach.
          </p>
          <p>
            Podstawą prawną jest art. 6 ust. 1 lit. f RODO — prawnie uzasadniony interes
            polegający na prowadzeniu statystyki odwiedzin i utrzymaniu serwisu. Ponieważ
            narzędzie nie zapisuje żadnych informacji na Twoim urządzeniu, jego działanie
            nie wymaga Twojej zgody ani banera cookies. Wobec tego przetwarzania możesz
            wnieść sprzeciw, pisząc na adres podany w punkcie 1.
          </p>
        </section>

        <section className="legal__section">
          <h2>8. Zmiany polityki</h2>
          <p>
            W razie zmiany zakresu przetwarzania danych zaktualizuję tę stronę i zmienię
            datę podaną na górze dokumentu.
          </p>
        </section>
      </div>
    </main>
  );
}
