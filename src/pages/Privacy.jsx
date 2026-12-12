import { Helmet } from 'react-helmet-async';
import styles from './LegalPages.module.css';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import TopBar from '../components/TopBar';
import Breadcrumbs from '../components/Breadcrumbs';

const Privacy = () => {
  return (
    <>
      <Helmet>
        <title>Polityka Prywatności | BroSystems</title>
        <meta name="robots" content="noindex, nofollow" />
        <link rel="canonical" href="https://brosystems.pl/polityka-prywatnosci" />
      </Helmet>
      <TopBar />
      <Navbar />
      <main className={styles.legalMain}>
        <div className={`container ${styles.container}`}>
          <Breadcrumbs paths={[{ name: 'Strona Główna', url: '/' }, { name: 'Polityka Prywatności', url: '/polityka-prywatnosci' }]} />
          <div className={styles.header}>
            <h1 className="heading-lg">Polityka Prywatności</h1>
            <p className={styles.lastUpdated}>Ostatnia aktualizacja: 12 grudnia 2026 r.</p>
          </div>

          <div className={styles.content}>
            <section className={styles.section}>
              <h2>1. Informacje ogólne i podział ról (RODO)</h2>
              <p>
                1. Niniejsza Polityka Prywatności określa zasady przetwarzania danych osobowych w związku z korzystaniem ze
                strony internetowej <code>https://brosystems.pl</code>, panelu <code>https://dashboard.brosystems.pl</code> oraz
                usług świadczonych pod marką <strong>BroSystems</strong> zgodnie z Rozporządzeniem (UE) 2016/679 (<strong>RODO</strong>).
              </p>
              <p>2. <strong>Ważne rozróżnienie ról:</strong></p>
              <ul>
                <li>
                  W stosunku do danych <strong>Użytkowników strony <code>brosystems.pl</code> oraz Klientów (właścicieli i zarządców obiektów noclegowych)</strong> —
                  Administratorem danych jest <strong>Usługodawca (BroSystems)</strong>.
                </li>
                <li>
                  W stosunku do danych <strong>Gości dokonujących rezerwacji w obiektach noclegowych</strong> za pośrednictwem silnika
                  rezerwacji BroSystems — <strong>wyłącznym Administratorem danych osobowych jest dany obiekt noclegowy (Klient)</strong>,
                  a BroSystems działa wyłącznie jako podmiot przetwarzający (<em>Procesor</em>) na podstawie umowy powierzenia
                  (art. 28 RODO). Wszelkie zapytania Gości dotyczące ich rezerwacji i danych osobowych powinny być kierowane
                  bezpośrednio do obiektu noclegowego.
                </li>
              </ul>
            </section>

            <section className={styles.section}>
              <h2>2. Administrator Danych Osobowych</h2>
              <p>
                Administratorem danych osobowych Użytkowników i Klientów jest{' '}
                <strong>Krzysztof Żebrowski</strong> prowadzący działalność gospodarczą pod firmą{' '}
                <strong>Krzysztof Żebrowski BROSYSTEMS</strong>, adres:{' '}
                <strong>ul. Eugeniusza Lokajskiego 20/24, 02-793 Warszawa</strong>, NIP:{' '}
                <strong>9512661548</strong>, działający pod marką <strong>BroSystems</strong>.
              </p>
              <p>Kontakt w sprawach ochrony danych osobowych:</p>
              <ul>
                <li>e-mail: <strong>kontakt@brosystems.pl</strong></li>
                <li>telefon: <strong>+48 600 176 361</strong></li>
              </ul>
            </section>

            <section className={styles.section}>
              <h2>3. Cele, zakres i podstawy prawne przetwarzania</h2>
              <p>Dane osobowe przetwarzane są w następujących celach:</p>
              <ul>
                <li>
                  <strong>Zawarcie i realizacja umowy o świadczenie usług cyfrowych, wdrożeniowych, SaaS i hostingowych</strong>{' '}
                  (utworzenie konta, obsługa panelu, konfiguracja stron WWW, silnika rezerwacji, synchronizacji Channel Manager i
                  iCal, wsparcie techniczne) — art. 6 ust. 1 lit. b RODO.
                </li>
                <li>
                  <strong>Rozliczenia, płatności, fakturowanie i obowiązki księgowo-podatkowe</strong> — art. 6 ust. 1 lit. b oraz
                  lit. c RODO.
                </li>
                <li>
                  <strong>Kontakt i obsługa zapytań ofertowych / demonstracyjnych</strong> (e-mail, telefon, WhatsApp, formularze) —
                  prawnie uzasadniony interes Administratora (art. 6 ust. 1 lit. f RODO).
                </li>
                <li>
                  <strong>Bezpieczeństwo infrastruktury, logowanie akceptacji regulaminów, przeciwdziałanie nadużyciom oraz ustalenie, dochodzenie lub obrona przed roszczeniami</strong> —
                  prawnie uzasadniony interes Administratora (art. 6 ust. 1 lit. f RODO).
                </li>
                <li>
                  <strong>Analityka i statystyka ruchu na stronie</strong> — wyłącznie na podstawie dobrowolnej zgody (art. 6 ust. 1 lit. a RODO).
                </li>
              </ul>
            </section>

            <section className={styles.section}>
              <h2>4. Odbiorcy danych i podmioty przetwarzające</h2>
              <p>
                W celu bezpiecznego i niezawodnego świadczenia usług dane mogą być powierzane zaufanym dostawcom zewnętrznym
                (w zakresie niezbędnym do realizacji danej usługi):
              </p>
              <ul>
                <li>
                  <strong>Operatorzy płatności elektronicznych:</strong> Stripe Technology Europe, Limited / Stripe Payments Europe,
                  Ltd., PayPro S.A. (Przelewy24), PayU S.A. — w celu obsługi transakcji elektronicznych i subskrypcji.
                </li>
                <li>
                  <strong>Dostawcy infrastruktury chmurowej, baz danych i hostingu:</strong> Supabase Inc., Vercel Inc., Cloudflare
                  Inc., dostawcy serwerów aplikacji oraz rejestratorzy domen (np. OVH, home.pl, NASK — jeśli Klient korzysta z usług
                  domenowych).
                </li>
                <li>
                  <strong>Dostawcy technologii synchronizacji Channel Manager i portale OTA:</strong> Channex.io oraz zintegrowane
                  przez Klienta portale rezerwacyjne (np. Booking.com, Airbnb, Expedia, AlohaCamp, Slowhop) — w zakresie technicznej
                  wymiany danych o rezerwacjach i dostępności.
                </li>
                <li>
                  <strong>Dostawcy usług poczty transakcyjnej i komunikacji:</strong> Resend oraz dostawcy usług pocztowych.
                </li>
                <li>
                  <strong>Biuro rachunkowe, kancelarie prawne oraz organy publiczne</strong> — wyłącznie w zakresie wymaganym
                  przepisami prawa lub obroną przed roszczeniami.
                </li>
              </ul>
              <p>
                W przypadku przekazywania danych do dostawców spoza Europejskiego Obszaru Gospodarczego (np. USA), odbywa się to
                w oparciu o decyzję Komisji Europejskiej o odpowiednim stopniu ochrony (EU-US Data Privacy Framework) lub standardowe
                klauzule umowne (SCC).
              </p>
            </section>

            <section className={styles.section}>
              <h2>5. Okres przechowywania danych</h2>
              <ul>
                <li>
                  Dane związane z umowami, subskrypcjami i rozliczeniami — przez czas trwania współpracy, a po jej zakończeniu przez
                  okres wymagany przepisami podatkowymi i okres przedawnienia roszczeń (co do zasady do 6 lat).
                </li>
                <li>Logi bezpieczeństwa i akceptacji regulaminów — przez okres przedawnienia potencjalnych roszczeń.</li>
                <li>Dane kontaktowe i ofertowe — do czasu zakończenia korespondencji lub wniesienia skutecznego sprzeciwu.</li>
                <li>Dane przetwarzane na podstawie zgody (np. analityczne pliki cookies) — do czasu cofnięcia zgody.</li>
              </ul>
            </section>

            <section className={styles.section}>
              <h2>6. Prawa osób, których dane dotyczą</h2>
              <p>
                Każdej osobie przysługuje prawo dostępu do swoich danych, ich sprostowania, usunięcia, ograniczenia przetwarzania,
                przenoszenia danych, wniesienia sprzeciwu wobec przetwarzania opartego na art. 6 ust. 1 lit. f RODO, cofnięcia
                zgody w dowolnym momencie oraz wniesienia skargi do Prezesa Urzędu Ochrony Danych Osobowych (PUODO).
              </p>
              <p>
                Realizacja praw wobec danych przetwarzanych przez BroSystems jako Administratora: <strong>kontakt@brosystems.pl</strong>.
              </p>
            </section>

            <section className={styles.section}>
              <h2>7. Pliki Cookies</h2>
              <p>Strona wykorzystuje pliki cookies:</p>
              <ul>
                <li>
                  <strong>Niezbędne (techniczne):</strong> zapewniające prawidłowe działanie serwisu, sesji logowania, bezpieczeństwa
                  i zapisu preferencji cookies (nie wymagają zgody).
                </li>
                <li>
                  <strong>Analityczne i marketingowe:</strong> uruchamiane wyłącznie po wyrażeniu dobrowolnej zgody przez
                  Użytkownika. Preferencje można zmienić w ustawieniach przeglądarki lub banera cookies.
                </li>
              </ul>
            </section>

            <section className={styles.section}>
              <h2>8. Zmiany Polityki Prywatności</h2>
              <p>
                Administrator zastrzega sobie prawo do aktualizacji niniejszej Polityki Prywatności w związku ze zmianami prawnymi
                lub technologicznymi. Aktualna wersja obowiązuje od dnia jej opublikowania pod adresem{' '}
                <code>https://brosystems.pl/polityka-prywatnosci</code>.
              </p>
            </section>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
};

export default Privacy;
