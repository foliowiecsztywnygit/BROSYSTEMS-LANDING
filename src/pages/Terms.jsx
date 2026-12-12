import { Helmet } from 'react-helmet-async';
import styles from './LegalPages.module.css';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import TopBar from '../components/TopBar';
import Breadcrumbs from '../components/Breadcrumbs';

const Terms = () => {
  return (
    <>
      <Helmet>
        <title>Regulamin Świadczenia Usług | BroSystems</title>
        <meta name="robots" content="noindex, nofollow" />
        <link rel="canonical" href="https://brosystems.pl/regulamin" />
      </Helmet>
      <TopBar />
      <Navbar />
      <main className={styles.legalMain}>
        <div className={`container ${styles.container}`}>
          <Breadcrumbs paths={[{ name: 'Strona Główna', url: '/' }, { name: 'Regulamin', url: '/regulamin' }]} />
          <div className={styles.header}>
            <h1 className="heading-lg">Regulamin Świadczenia Usług</h1>
            <p className={styles.lastUpdated}>Ostatnia aktualizacja: 12 grudnia 2026 r.</p>
          </div>

          <div className={styles.content}>
            <section className={styles.section}>
              <h2>§ 1. Postanowienia ogólne i dane Usługodawcy</h2>
              <p>
                1. Niniejszy Regulamin określa zasady świadczenia usług cyfrowych, programistycznych, wdrożeniowych,
                hostingowych oraz udostępniania oprogramowania w modelu SaaS przez{' '}
                <strong>Krzysztofa Żebrowskiego</strong> prowadzącego działalność gospodarczą pod firmą{' '}
                <strong>Krzysztof Żebrowski BROSYSTEMS</strong>, adres siedziby i doręczeń:{' '}
                <strong>ul. Eugeniusza Lokajskiego 20/24, 02-793 Warszawa</strong>, NIP:{' '}
                <strong>9512661548</strong>, działającego pod marką <strong>BroSystems</strong> (zwanego dalej
                „Usługodawcą”).
              </p>
              <p>2. Kontakt z Usługodawcą odbywa się:</p>
              <ul>
                <li>drogą elektroniczną: <strong>kontakt@brosystems.pl</strong>,</li>
                <li>telefonicznie: <strong>+48 600 176 361</strong> (w dni robocze od poniedziałku do piątku, z wyłączeniem dni ustawowo wolnych od pracy).</li>
              </ul>
              <p>
                3. Regulamin udostępniany jest nieodpłatnie pod adresem <code>https://brosystems.pl/regulamin</code> w formie
                umożliwiającej jego pobranie, utrwalenie i wydrukowanie.
              </p>
              <p>
                4. Akceptacja Regulaminu (w tym poprzez zaznaczenie odpowiedniego pola w panelu, opłacenie zamówienia lub
                rozpoczęcie korzystania z Usług) jest warunkiem zawarcia Umowy i korzystania z Systemu.
              </p>
            </section>

            <section className={styles.section}>
              <h2>§ 2. Definicje</h2>
              <p>1. <strong>Klient</strong> – podmiot korzystający z Usług Usługodawcy w związku z wynajmem lub zarządzaniem obiektem noclegowym:</p>
              <ul>
                <li>przedsiębiorca (osoba fizyczna prowadząca działalność gospodarczą, osoba prawna lub jednostka organizacyjna nieposiadająca osobowości prawnej), lub</li>
                <li>osoba fizyczna prowadząca najem prywatny bądź działalność nierejestrowaną.</li>
              </ul>
              <p>2. <strong>System / Usługi</strong> – rozwiązania informatyczne świadczone przez Usługodawcę na rzecz Klienta, obejmujące w zależności od wybranego pakietu:</p>
              <ul>
                <li>oprogramowanie w modelu SaaS: silnik rezerwacji bezpośrednich (booking engine), panel zarządzania obiektem (kalendarz, cenniki, rezerwacje, karta meldunkowa online, automatyzacja powiadomień e-mail);</li>
                <li>moduł synchronizacji kanałów sprzedaży (Channel Manager) działający w oparciu o zewnętrznych dostawców API (w szczególności <strong>Channex</strong>) oraz protokół <strong>iCal</strong>;</li>
                <li>projektowanie, wdrożenie oraz utrzymanie (hosting) stron internetowych obiektów noclegowych i obsługę techniczną domen internetowych.</li>
              </ul>
              <p>
                3. <strong>Gość</strong> – osoba trzecia dokonująca rezerwacji lub zapytania o pobyt w obiekcie noclegowym
                Klienta za pośrednictwem Systemu lub portali zewnętrznych (OTA).
              </p>
              <p>
                4. <strong>Portale OTA</strong> – zewnętrzne serwisy rezerwacyjne i ogłoszeniowe niezależne od Usługodawcy
                (w szczególności Booking.com, Airbnb, Expedia, AlohaCamp, Slowhop, Nocowanie.pl i inne).
              </p>
              <p>
                5. <strong>Dostawcy Zewnętrzni</strong> – podmioty trzecie, których infrastruktura, API lub usługi współpracują
                z Systemem lub umożliwiają jego działanie, w tym w szczególności: rejestratorzy domen i operatorzy DNS
                (np. home.pl, OVH, Cloudflare, NASK, EURid), dostawcy hostingu i baz danych (np. Supabase, Vercel, Render/Railway,
                Cloudflare), pośrednicy Channel Managera (np. Channex), operatorzy płatności (Stripe, Przelewy24, PayU),
                operatorzy poczty transakcyjnej (np. Resend) oraz Portale OTA.
              </p>
              <p>
                6. <strong>Umowa / Zamówienie</strong> – umowa o świadczenie Usług zawarta między Usługodawcą a Klientem
                w formie elektronicznej, dokumentowej lub poprzez opłacenie oferty/subskrypcji.
              </p>
            </section>

            <section className={styles.section}>
              <h2>§ 3. Status Klienta (B2B, najem prywatny i działalność nierejestrowana)</h2>
              <p>
                1. <strong>Przedsiębiorcy (B2B):</strong> Klient będący przedsiębiorcą oświadcza, że korzysta z Usług
                w bezpośrednim związku z prowadzoną działalnością gospodarczą lub zawodową, a Umowa ma dla niego{' '}
                <strong>charakter zawodowy</strong> w rozumieniu art. 385⁵ Kodeksu cywilnego (wynikający w szczególności
                z przedmiotu działalności obejmującego wynajem obiektów noclegowych, nieruchomości lub turystykę).
                W stosunkach między przedsiębiorcami <strong>wyłącza się w całości odpowiedzialność Usługodawcy z tytułu rękojmi (art. 558 § 1 Kodeksu cywilnego)</strong>.
              </p>
              <p>2. <strong>Osoby fizyczne (najem prywatny / działalność nierejestrowana):</strong></p>
              <ul>
                <li>Usługodawca nie weryfikuje statusu prawnego ani podatkowego Klienta.</li>
                <li>
                  Klient korzystający z Usług jako osoba fizyczna (w tym w ramach najmu prywatnego lub działalności
                  nierejestrowanej) ponosi <strong>wyłączną i pełną odpowiedzialność</strong> za zgodność swojej działalności
                  z obowiązującym prawem, w szczególności za:
                  <ol type="a" className={styles.subList}>
                    <li>samodzielne monitorowanie i przestrzeganie ustawowych limitów przychodu dla działalności nierejestrowanej oraz terminową rejestrację działalności gospodarczej w razie ich przekroczenia;</li>
                    <li>prawidłowe rozliczanie podatków (PIT, ryczałt, VAT, opłata miejscowa/uzdrowiskowa), wystawianie rachunków/faktur oraz ewentualny obowiązek stosowania kasy fiskalnej;</li>
                    <li>posiadanie wymaganych zgłoszeń i wpisów do ewidencji obiektów noclegowych prowadzonej przez właściwy organ (wójta/burmistrza/prezydenta miasta) oraz spełnienie wymogów sanitarnych i przeciwpożarowych.</li>
                  </ol>
                </li>
                <li>
                  Usługodawca nie świadczy usług doradztwa podatkowego, księgowego ani prawnego. Wszelkie podsumowania,
                  wyliczenia stawek lub podatków w Systemie mają charakter wyłącznie pomocniczo-techniczny i muszą zostać
                  każdorazowo zweryfikowane przez Klienta lub jego księgowość.
                </li>
              </ul>
              <p>
                3. <strong>Odstąpienie od umowy w przypadku ewentualnego statusu konsumenta:</strong> Jeżeli w konkretnym
                przypadku bezwzględnie obowiązujące przepisy przyznają Klientowi uprawnienia konsumenckie, Klient zlecając
                rozpoczęcie wdrożenia, konfiguracji lub udostępnienia dostępu do Systemu przed upływem 14 dni od zawarcia Umowy,
                wyraża wyraźną zgodę na rozpoczęcie świadczenia usług/dostarczania treści cyfrowych przed upływem terminu do
                odstąpienia od umowy oraz przyjmuje do wiadomości, że z chwilą pełnego wykonania usługi wdrożeniowej lub
                rozpoczęcia dostarczania usług cyfrowych <strong>traci prawo do odstąpienia od Umowy</strong> (art. 38 ust. 1 pkt 1 oraz pkt 13 ustawy o prawach konsumenta).
              </p>
            </section>

            <section className={styles.section}>
              <h2>§ 4. Zakres Usług i zasada „AS IS / AS AVAILABLE”</h2>
              <p>1. Usługodawca świadczy Usługi jako <strong>umowę starannego działania</strong>, a nie umowę rezultatu.</p>
              <p>
                2. System, strona internetowa, silnik rezerwacji oraz moduły synchronizacji udostępniane są w modelu{' '}
                <strong>„tak jak są” (<em>as is</em>) oraz „w miarę dostępności” (<em>as available</em>)</strong>.
              </p>
              <p>3. Usługodawca <strong>nie gwarantuje</strong>:</p>
              <ul>
                <li>100% ciągłości (uptime) działania Systemu ani stron internetowych;</li>
                <li>całkowitej eliminacji zjawiska podwójnych rezerwacji (<em>overbookingu</em>);</li>
                <li>określonego czasu propagacji zmian cen, restrykcji lub dostępności na Portalach OTA ani osiągnięcia przez Klienta określonego poziomu przychodów, konwersji czy pozycji w wyszukiwarkach (SEO).</li>
              </ul>
              <p>
                4. Klient przyjmuje do wiadomości, że synchronizacja z Portalami OTA — zarówno przez połączenia API
                (np. Channex), jak i w szczególności przez kalendarze <strong>iCal</strong> — ze względów technicznych podlega
                cyklicznym interwałom, kolejkowaniu, pamięci podręcznej (<em>cache</em>) oraz ograniczeniom nakładanym przez
                Portale OTA, co może powodować opóźnienia niezależne od Usługodawcy.
              </p>
            </section>

            <section className={styles.section}>
              <h2>§ 5. Wdrożenie i obowiązki weryfikacyjne Klienta</h2>
              <p>
                1. Zawarcie Umowy następuje z chwilą akceptacji oferty przez Klienta oraz uregulowania płatności wdrożeniowej
                lub aktywacji subskrypcji.
              </p>
              <p>
                2. Klient jest zobowiązany do przekazania kompletnych, prawdziwych i legalnych materiałów do konfiguracji
                (opisy, zdjęcia, cenniki, regulamin własny obiektu, politykę prywatności, stawki VAT i opłat lokalnych).
                Klient oświadcza, że posiada pełne prawa autorskie lub licencje do przekazywanych materiałów i zwalnia Usługodawcę
                z jakiejkolwiek odpowiedzialności wobec osób trzecich z tego tytułu.
              </p>
              <p>
                3. <strong>Obowiązek kontroli po stronie Klienta:</strong> Bezpośrednio po wdrożeniu, uruchomieniu sprzedaży
                oraz po każdej modyfikacji cennika, dostępności, mapowania pokoi lub połączenia z Portalem OTA,{' '}
                <strong>Klient ma obowiązek samodzielnie zweryfikować poprawność wyświetlanych cen, dostępności, zablokowanych terminów, minimalnej długości pobytu oraz podatków</strong>{' '}
                zarówno na własnej stronie WWW, jak i w Extranetach Portali OTA.
              </p>
              <p>
                4. Klient zobowiązany jest do bieżącego monitorowania napływających rezerwacji (w panelu BroSystems, poczcie e-mail
                oraz bezpośrednio w Extranetach Portali OTA), utrzymywania aktualnych danych dostępowych i rozliczeniowych u
                operatorów płatności oraz niezwłocznego zgłaszania zauważonych rozbieżności.
              </p>
              <p>
                5. Klient ponosi wyłączną odpowiedzialność za posiadanie na swojej stronie internetowej oraz w silniku rezerwacji
                własnego, zgodnego z prawem regulaminu pobytu i polityki prywatności dla Gości. Domyślne szablony tekstowe w silniku
                rezerwacji mają wyłącznie charakter poglądowy.
              </p>
            </section>

            <section className={styles.section}>
              <h2>§ 6. Hosting, domeny internetowe i Dostawcy Zewnętrzni</h2>
              <p>
                1. <strong>Wyłączenie odpowiedzialności za Dostawców Zewnętrznych:</strong> Usługodawca nie ponosi jakiejkolwiek
                odpowiedzialności za awarie, przerwy w działaniu, zawieszenia, blokady, utratę danych, opóźnienia, błędne działanie
                lub zmiany warunków po stronie Dostawców Zewnętrznych, w szczególności:
              </p>
              <ul>
                <li>
                  <strong>rejestratorów domen internetowych, rejestrów domen (m.in. NASK, EURid, ICANN) oraz dostawców DNS</strong>{' '}
                  (np. home.pl, OVH, Cloudflare) — <strong>w tym za blokady lub zawieszenia domen wynikające z procedur weryfikacyjnych (KYC/WHOIS), administracyjnych, bezpieczeństwa, bilingowych, reklamacyjnych lub sporów z rejestratorem</strong>;
                </li>
                <li>dostawców hostingu, serwerów, chmury obliczeniowej, baz danych i poczty e-mail;</li>
                <li>zewnętrznych pośredników Channel Managera (w tym Channex), Portali OTA (Booking.com, Airbnb, Expedia, AlohaCamp, Slowhop i in.) oraz zmian w ich API, regulaminach lub algorytmach widoczności;</li>
                <li>operatorów płatności elektronicznych (Stripe, Przelewy24, PayU) i banków.</li>
              </ul>
              <p>2. <strong>Zasady dotyczące domen internetowych:</strong></p>
              <ul>
                <li>
                  Rekomendowanym przez Usługodawcę standardem jest rejestracja i utrzymywanie domeny internetowej na{' '}
                  <strong>własnym koncie Klienta</strong> u wybranego rejestratora (Klient udostępnia Usługodawcy wyłącznie
                  dostęp techniczny do konfiguracji strefy DNS).
                </li>
                <li>
                  Jeżeli na życzenie Klienta domena jest rejestrowana lub utrzymywana w ramach konta/infrastruktury Usługodawcy,
                  odbywa się to w zakresie relacji z rejestratorem na ryzyko Klienta. Klient zobowiązuje się dostarczać na żądanie
                  Usługodawcy lub rejestratora wszelkie wymagane dane, oświadczenia i dokumenty weryfikacyjne niezwłocznie,{' '}
                  <strong>nie później niż w ciągu 24 godzin</strong> od otrzymania prośby.
                </li>
                <li>
                  W przypadku zablokowania, zawieszenia lub sporu dotyczącego domeny u zewnętrznego rejestratora, obowiązek
                  Usługodawcy ogranicza się wyłącznie do podjęcia racjonalnych działań techniczno-organizacyjnych zmierzających
                  do wyjaśnienia sytuacji, przywrócenia działania lub udostępnienia Klientowi kodu <code>AuthInfo</code> / kopii
                  plików strony w celu przeniesienia domeny do innego rejestratora — <strong>z całkowitym wyłączeniem odpowiedzialności odszkodowawczej Usługodawcy za okres niedostępności domeny lub poczty</strong>.
                </li>
              </ul>
              <p>
                3. <strong>Kopie zapasowe:</strong> Klient zobowiązany jest do przechowywania we własnym zakresie kopii kluczowych
                materiałów (zdjęć, tekstów, zestawień rezerwacji i dokumentów księgowych).
              </p>
            </section>

            <section className={styles.section}>
              <h2>§ 7. Płatności, opłata manipulacyjna (Stripe Connect), subskrypcje i zawieszenie Usług</h2>
              <p>
                1. Rozliczenia z tytułu wdrożeń, hostingu oraz planów abonamentowych (subskrypcji) realizowane są zgodnie z ofertą
                lub cennikiem, za pośrednictwem operatora płatności (np. Stripe) lub przelewem na rachunek wskazany na dokumencie
                księgowym.
              </p>
              <p>
                2. Subskrypcja odnawia się automatycznie zgodnie z wybranym cyklem (miesięcznym lub rocznym), o ile Klient nie
                zrezygnuje z niej przed rozpoczęciem kolejnego okresu rozliczeniowego. Opłaty za rozpoczęty okres rozliczeniowy
                oraz wykonane prace wdrożeniowe nie podlegają zwrotowi.
              </p>
              <p>3. <strong>Opłata manipulacyjna 1% w modelu Stripe Connect:</strong></p>
              <ul>
                <li>
                  W przypadku korzystania przez Klienta z płatności online w silniku rezerwacji w modelu <strong>Stripe Connect</strong>,
                  Usługodawca pobiera automatyczną opłatę manipulacyjną (technologiczną) za obsługę i przetworzenie płatności w
                  wysokości <strong>1% wartości brutto każdej zrealizowanej płatności online</strong> (o ile indywidualna oferta
                  lub umowa z Klientem nie stanowi inaczej).
                </li>
                <li>
                  Opłata manipulacyjna pobierana jest automatycznie w momencie dokonania płatności przez infrastrukturę operatora
                  Stripe (<em>application fee</em>) bezpośrednio z kwoty transakcji przed jej rozliczeniem na rachunek Klienta i jest{' '}
                  <strong>niezależna od własnych opłat i prowizji operatora Stripe</strong> pobieranych przez Stripe zgodnie z jego
                  aktualnym cennikiem.
                </li>
                <li>
                  Opłata manipulacyjna 1% dotyczy wyłącznie płatności online obsługiwanych przez Stripe Connect i nie jest naliczana
                  od płatności na miejscu, tradycyjnych przelewów bezpośrednio na rachunek bankowy Klienta ani rozliczeń dokonywanych
                  przez Portale OTA.
                </li>
                <li>
                  Opłata manipulacyjna stanowi wynagrodzenie za techniczne udostępnienie i przetworzenie płatności w Systemie i{' '}
                  <strong>nie podlega zwrotowi</strong> w razie późniejszego anulowania rezerwacji przez Gościa lub Klienta,
                  częściowego lub całkowitego zwrotu środków Gościowi (<em>refund</em>) ani obciążenia zwrotnego (<em>chargeback</em>).
                </li>
                <li>
                  Środki z płatności Gości trafiają bezpośrednio na połączone konto Stripe Klienta — Usługodawca nie jest instytucją
                  płatniczą ani nie przechowuje środków Gości. Korzystanie z modułu wymaga akceptacji przez Klienta warunków{' '}
                  <strong>Stripe Connected Account Agreement</strong>, przejścia weryfikacji KYC/AML po stronie Stripe oraz
                  samodzielnego rozliczania podatkowego pełnej kwoty przychodu brutto przez Klienta.
                </li>
              </ul>
              <p>
                4. <strong>Prawo do natychmiastowego zawieszenia Usług:</strong> Usługodawca ma prawo bez wcześniejszego wezwania
                i <strong>bez prawa Klienta do jakiegokolwiek odszkodowania</strong> czasowo wstrzymać lub zawiesić działanie
                Systemu, synchronizacji OTA, hostingu lub domeny w przypadku:
              </p>
              <ul>
                <li>opóźnienia w płatności przekraczającego 7 dni lub nieudanej płatności cyklicznej;</li>
                <li>wykrycia błędu technicznego, nieprawidłowego mapowania lub ryzyka generowania błędnych rezerwacji/cen (działanie prewencyjne w interesie bezpieczeństwa);</li>
                <li>naruszenia Regulaminu, podejrzenia nadużyć, ataku DDoS/bezpieczeństwa lub żądania uprawnionego organu, rejestratora domen albo Portalu OTA;</li>
                <li>planowanych lub awaryjnych prac serwisowych i aktualizacyjnych.</li>
              </ul>
            </section>

            <section className={styles.section}>
              <h2>§ 8. Wyłączenie i ograniczenie odpowiedzialności</h2>
              <p>
                1. <strong>Brak roli strony umowy z Gościem:</strong> Usługodawca dostarcza wyłącznie narzędzia informatyczne.{' '}
                <strong>Usługodawca nie jest stroną umów o usługi noclegowe</strong> zawieranych pomiędzy Klientem a Gośćmi, nie jest
                pośrednikiem turystycznym, organizatorem turystyki ani instytucją płatniczą. Wyłączną stroną wobec Gościa — w tym w
                zakresie realizacji pobytu, anulacji, zwrotów zaliczek, reklamacji i rozliczeń — jest Klient.
              </p>
              <p>
                2. <strong>Szczegółowe wyłączenia odpowiedzialności:</strong> W najszerszym zakresie dopuszczalnym przez prawo
                Usługodawca nie ponosi żadnej odpowiedzialności za:
              </p>
              <ul>
                <li>
                  <strong>podwójne rezerwacje (<em>overbooking</em>)</strong>, ich skutki finansowe, koszty relokacji Gości do
                  innych obiektów, rekompensaty dla Gości ani kary/prowizje nakładane przez Portale OTA (np. Booking.com, Airbnb);
                </li>
                <li>
                  <strong>anulowane, nieopłacone, porzucone, błędne lub fałszywe rezerwacje</strong> oraz obciążenia zwrotne
                  (<em>chargeback</em>), spory płatnicze, opóźnienia w wypłatach lub blokady konta przez Stripe, Przelewy24, PayU lub banki;
                </li>
                <li>
                  <strong>błędne ceny, stawki sezonowe, rabaty, opłaty dodatkowe, podatki (VAT, opłata miejscowa), minimalną długość pobytu, otwarte lub zamknięte terminy</strong>{' '}
                  oraz utratę widoczności oferty na Portalach OTA;
                </li>
                <li>
                  działania lub zaniechania Klienta, jego personelu lub osób trzecich posiadających dostęp do panelu BroSystems lub
                  Extranetów OTA (w tym ręczne nadpisanie ustawień w Extranecie OTA);
                </li>
                <li>
                  przerwy w dostępie do stron internetowych, poczty lub domen wynikające z działań Dostawców Zewnętrznych (w tym
                  rejestratorów domen i hostingu), ataków hakerskich, siły wyższej lub prac serwisowych;
                </li>
                <li>utratę danych, spadek ruchu, utratę pozycji w Google/OTA oraz szkody wizerunkowe.</li>
              </ul>
              <p>
                3. <strong>Wyłączenie utraconych korzyści i szkód pośrednich:</strong> W relacjach z Klientami (B2B){' '}
                <strong>wyłącza się w całości odpowiedzialność Usługodawcy za utracone korzyści (<em>lucrum cessans</em>)</strong>,
                utracone przychody z niedoszłych rezerwacji, utratę renomy oraz wszelkie szkody pośrednie i następcze — niezależnie
                od podstawy prawnej roszczenia (kontraktowej, deliktowej czy innej).
              </p>
              <p>
                4. <strong>Limit kwotowy odpowiedzialności (<em>Liability Cap</em>):</strong> Z zastrzeżeniem bezwzględnie
                obowiązujących przepisów prawa (art. 473 § 2 Kodeksu cywilnego — szkoda wyrządzona z winy umyślnej),{' '}
                <strong>całkowita, łączna odpowiedzialność odszkodowawcza Usługodawcy</strong> z wszelkich tytułów w całym okresie
                obowiązywania Umowy ograniczona jest wyłącznie do udokumentowanej szkody rzeczywistej (<em>damnum emergens</em>) i{' '}
                <strong>nie może przekroczyć kwoty netto wynagrodzenia abonamentowego faktycznie zapłaconego przez Klienta Usługodawcy w ciągu ostatniego 1 (jednego) miesiąca</strong>{' '}
                poprzedzającego zdarzenie będące źródłem roszczenia (a w przypadku braku abonamentu — maksymalnie kwoty odpowiadającej{' '}
                <strong>10% ostatniej opłaty wdrożeniowej netto</strong>).
              </p>
              <p>
                5. Postanowienia niniejszego paragrafu stanowią istotny element kalkulacji wynagrodzenia Usługodawcy — ceny Usług
                zostały skalkulowane przy założeniu powyższego podziału ryzyka.
              </p>
            </section>

            <section className={styles.section}>
              <h2>§ 9. Prawa autorskie i licencja</h2>
              <p>
                1. Wszelkie prawa własności intelektualnej do oprogramowania BroSystems (silnika rezerwacji, panelu Channel Manager,
                backendu, API oraz gotowych modułów i szablonów) należą wyłącznie do Usługodawcy. W ramach abonamentu Klient
                otrzymuje niewyłączną, nieprzenoszalną licencję na korzystanie z Systemu wyłącznie na potrzeby własnego obiektu
                noclegowego przez czas trwania subskrypcji.
              </p>
              <p>
                2. Z chwilą pełnej zapłaty za indywidualny etap wdrożenia strony internetowej, Klient uzyskuje bezterminową,
                niewyłączną licencję na korzystanie z wdrożonej szaty graficznej i dedykowanych plików strony na potrzeby swojego
                obiektu (z wyłączeniem kodu samego silnika SaaS BroSystems).
              </p>
              <p>
                3. Materiały dostarczone przez Klienta pozostają jego własnością. Usługodawca ma prawo zaprezentować realizację
                w swoim portfolio, chyba że strony pisemnie ustalą inaczej.
              </p>
            </section>

            <section className={styles.section}>
              <h2>§ 10. Wsparcie techniczne i reklamacje</h2>
              <p>1. Zgłoszenia techniczne i formalne reklamacje należy kierować na adres <strong>kontakt@brosystems.pl</strong>.</p>
              <p>
                2. Wsparcie techniczne świadczone jest w miarę dostępności Usługodawcy w dni robocze (poniedziałek–piątek,
                z wyłączeniem dni ustawowo wolnych od pracy). Usługodawca nie gwarantuje wsparcia w trybie 24/7 ani gwarantowanego
                czasu naprawy (SLA), o ile strony nie zawarły odrębnej płatnej umowy SLA.
              </p>
              <p>
                3. Reklamacja powinna zawierać dane Klienta, dokładny opis nieprawidłowości, datę jej wystąpienia oraz zrzuty
                ekranu/dowody. Usługodawca rozpatruje formalne reklamacje w terminie <strong>14 dni roboczych</strong> od dnia
                otrzymania kompletnego zgłoszenia.
              </p>
              <p>4. Zgłoszenie reklamacji nie wstrzymuje obowiązku terminowego regulowania opłat za Usługi.</p>
            </section>

            <section className={styles.section}>
              <h2>§ 11. Postanowienia końcowe</h2>
              <p>
                1. Usługodawca zastrzega sobie prawo do zmiany niniejszego Regulaminu z ważnych przyczyn (w szczególności zmian
                prawa, zmian technologicznych, zmian w ofercie lub u Dostawców Zewnętrznych). Zmieniony Regulamin publikowany jest
                na stronie <code>brosystems.pl/regulamin</code> i wchodzi w życie w terminie 14 dni od publikacji lub powiadomienia
                Klienta drogą elektroniczną. Brak sprzeciwu (wypowiedzenia Umowy) lub dalsze korzystanie z Usług po tym terminie
                oznacza akceptację nowej treści Regulaminu.
              </p>
              <p>
                2. W sprawach nieuregulowanych zastosowanie ma prawo polskie. Wszelkie spory z Klientami niebędącymi konsumentami
                będą rozstrzygane przez <strong>sąd powszechny właściwy miejscowo dla siedziby Usługodawcy</strong>.
              </p>
              <p>
                3. Jeżeli którekolwiek postanowienie Regulaminu okaże się nieważne lub bezskuteczne, pozostałe postanowienia
                pozostają w mocy, a nieważne postanowienie zastępuje się najbliższym prawnie dopuszczalnym zapisem oddającym
                pierwotny cel gospodarczy stron.
              </p>
            </section>

            <section className={styles.section}>
              <h2>Załącznik nr 1 — Zasady powierzenia przetwarzania danych osobowych (DPA / art. 28 RODO)</h2>
              <p>
                1. <strong>Role stron:</strong> W zakresie danych osobowych Gości przetwarzanych w Systemie (m.in. imię, nazwisko,
                e-mail, telefon, dane rezerwacji, dane do faktury, dane z karty meldunkowej), <strong>Administratorem danych osobowych jest wyłącznie Klient</strong>,
                natomiast <strong>Usługodawca działa wyłącznie jako Podmiot Przetwarzający (Procesor)</strong> w rozumieniu art. 28 RODO.
              </p>
              <p>
                2. <strong>Przedmiot, czas trwania i cel:</strong> Klient powierza Usługodawcy przetwarzanie danych osobowych Gości
                wyłącznie w celu i zakresie niezbędnym do technicznego świadczenia Usług (obsługa rezerwacji, kalendarza,
                synchronizacji z Portalami OTA, wysyłki powiadomień transakcyjnych i utrzymania hostingu) na czas obowiązywania Umowy.
              </p>
              <p>
                3. <strong>Ogólna zgoda na podpowierzenie (podprocesorzy):</strong> Klient wyraża ogólną zgodę na korzystanie przez
                Usługodawcę z podprocesorów zapewniających infrastrukturę techniczną Systemu, w szczególności:
              </p>
              <ul>
                <li><strong>Supabase</strong> (baza danych i uwierzytelnianie),</li>
                <li><strong>Channex</strong> (bramka synchronizacji API Channel Manager),</li>
                <li><strong>Stripe / Przelewy24 / PayU</strong> (operatorzy płatności — w zakresie wskazanym przez Klienta),</li>
                <li><strong>Resend / dostawcy SMTP</strong> (wysyłka powiadomień e-mail),</li>
                <li><strong>Vercel / Cloudflare / Render / dostawcy hostingu i domen</strong> (utrzymanie aplikacji, stron WWW i DNS).</li>
              </ul>
              <p>
                4. <strong>Bezpieczeństwo i obowiązki:</strong> Usługodawca wdraża odpowiednie środki techniczne i organizacyjne
                (m.in. szyfrowanie transmisji SSL/TLS, kontrolę dostępu) oraz wspiera Klienta w realizacji praw Gości w zakresie
                możliwości technicznych Systemu. Usługodawca nie ponosi odpowiedzialności za brak podstawy prawnej przetwarzania
                danych po stronie Klienta, brak własnej polityki prywatności Klienta ani za treść danych wprowadzanych przez Klienta
                do Systemu (w tym w notatkach wewnętrznych).
              </p>
              <p>
                5. <strong>Usunięcie danych po zakończeniu Umowy:</strong> Po zakończeniu Umowy Usługodawca usuwa lub anonimizuje
                powierzone dane osobowe Gości w terminie do 60 dni od wygaśnięcia dostępu (chyba że przepisy prawa wymagają ich
                dłuższego przechowywania lub Klient wcześniej wyeksportuje dane we własnym zakresie).
              </p>
            </section>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
};

export default Terms;
