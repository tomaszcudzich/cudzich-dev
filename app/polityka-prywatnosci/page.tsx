import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Polityka prywatności — Tomasz Cudzich',
  description: 'Zasady przetwarzania danych osobowych w serwisie tomaszcudzich.pl.',
  alternates: { canonical: '/polityka-prywatnosci' },
};

export default function Page() {
  return (
    <main className="legal">
      <div className="wrap legal__inner">
        <Link className="legal__back" href="/">← Strona główna</Link>

        <h1 className="legal__title">Polityka prywatności</h1>
        <p className="legal__meta">Ostatnia aktualizacja: 29 lipca 2026</p>

        {/*
          Placeholdery wypełnione. Dokument jest szkieletem przygotowanym jako
          punkt wyjścia — przed publikacją zalecany przegląd przez prawnika /
          specjalistę RODO, zwłaszcza przy dodaniu nowych usług lub analityki.
        */}

        <section className="legal__section">
          <h2>1. Administrator danych</h2>
          <p>
            Administratorem Twoich danych osobowych jest Tomasz Cudzich,
            jednoosobowa działalność gospodarcza, adres: Marsów 95, 34-600 Limanowa,
            NIP 9452256748, REGON 522089148.
          </p>
          <p>
            Kontakt w sprawach dotyczących danych osobowych:{' '}
            <a href="mailto:kontakt@tomaszcudzich.pl">kontakt@tomaszcudzich.pl</a>.
          </p>
        </section>

        <section className="legal__section">
          <h2>2. Jakie dane zbieram i w jakim celu</h2>
          <p>
            Zbieram wyłącznie dane, które sam przekazujesz przez formularz kontaktowy:
            imię, nazwę firmy, adres e-mail oraz treść wiadomości. Przetwarzam je w jednym
            celu — żeby odpowiedzieć na Twoje zapytanie i, jeśli zdecydujesz się na
            współpracę, przygotować ofertę.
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
              <strong>Vercel</strong> — hosting strony. Dostawca przetwarza techniczne logi
              dostępowe (m.in. adres IP, typ przeglądarki).
            </li>
            <li>
              <strong>Apple (iCloud Mail)</strong> — obsługa poczty. Korespondencja
              kierowana na adres kontakt@tomaszcudzich.pl przechodzi przez serwery
              poczty iCloud.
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
            <a href="mailto:kontakt@tomaszcudzich.pl">kontakt@tomaszcudzich.pl</a>.
          </p>
          <p>
            Przysługuje Ci również prawo wniesienia skargi do Prezesa Urzędu Ochrony Danych
            Osobowych (ul. Stawki 2, 00-193 Warszawa).
          </p>
        </section>

        <section className="legal__section">
          <h2>7. Pliki cookies</h2>
          <p>
            Serwis nie korzysta z narzędzi analitycznych ani z cookies marketingowych
            i nie śledzi użytkowników. Zapisuje wyłącznie Twój wybór języka w pamięci
            przeglądarki (localStorage), co jest niezbędne do działania strony.
          </p>
          <p>
            Jeśli w przyszłości dodane zostaną narzędzia analityczne, ta sekcja
            zostanie zaktualizowana, a w razie potrzeby pojawi się baner zgody.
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
