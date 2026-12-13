import { Check, Sparkles } from 'lucide-react';
import SectionSubtitle from './ui/SectionSubtitle';
import GooeyButton from './ui/GooeyButton';
import styles from './Pricing.module.css';

const plans = [
  {
    id: 'start-ical',
    badge: 'Oferta na start · do 5 pokoi / domków',
    name: 'Pakiet Start iCal',
    price: '130 zł / msc',
    priceNote: 'Stały abonament · 0% prowizji od rezerwacji*',
    description:
      'Idealny start dla mniejszych obiektów, które chcą zbierać rezerwacje bezpośrednie ze strony i mieć jeden kalendarz bez przepisywania.',
    featured: true,
    ctaLabel: 'Wybieram pakiet Start iCal',
    features: [
      'Formularz rezerwacji bezpośrednich do wpięcia na Twoją stronę (0% prowizji portali*)',
      'Dwukierunkowa synchronizacja kalendarza iCal (Booking.com, Airbnb, Nocowanie.pl, Slowhop, AlohaCamp)',
      'Płatności online (BLIK / Karta / Przelewy24), tradycyjny przelew lub płatność na miejscu',
      'Czytelny terminarz na komputerze i aplikacji w telefonie (PWA)',
      'Karta meldunkowa online (PL / EN) z automatycznym kodem do drzwi i Wi-Fi',
      'Automatyczne potwierdzenia e-mail dla gościa i powiadomienia dla gospodarza',
    ],
  },
  {
    id: 'full-api',
    badge: 'Dla obiektów powyżej 5 pokoi i pełnej automatyzacji',
    name: 'Pełny System + Channel Manager API',
    price: 'Wycena indywidualna',
    priceNote: 'Dopasowana do liczby pokoi i wybranych kanałów sprzedaży',
    description:
      'Dla pensjonatów, willi i większych kompleksów domków wymagających synchronizacji cen, dostępności i wiadomości w czasie rzeczywistym.',
    featured: false,
    ctaLabel: 'Poproś o wycenę systemu',
    features: [
      'Wszystko z pakietu Start iCal bez limitu 5 pokoi',
      'Synchronizacja API cen, restrykcji i dostępności z Booking.com, Airbnb, Nocowanie.pl, Expedia i 20+ portalami',
      'Inteligentne ceny (sezonowe, weekendowe, od liczby osób, automatyczne podwyżki przy wysokim obłożeniu)',
      'Usługi na godziny (balia, sauna, rowery), kody rabatowe i skrzynka wiadomości z portali',
      'Osobne konta dla recepcji i ekipy sprzątającej + import obecnych rezerwacji przed startem',
      'Obsługa wielu obiektów w jednym panelu oraz opcjonalny tryb turnusowy',
    ],
  },
  {
    id: 'website-bundle',
    badge: 'Kompleksowe wdrożenie pod klucz',
    name: 'Strona WWW + System BroSystems',
    price: 'Wycena indywidualna',
    priceNote: 'Nowa strona + pełna konfiguracja systemu przez nasz zespół',
    description:
      'Dla obiektów bez strony lub ze starą stroną, która nie sprzedaje na telefonach. Wdrażamy kompletny ekosystem nastawiony na rezerwacje bezpośrednie.',
    featured: false,
    ctaLabel: 'Porozmawiajmy o wdrożeniu',
    features: [
      'Nowoczesna, szybka strona WWW zaprojektowana pod telefony i wyszukiwarkę Google',
      'Wersje wielojęzyczne i wieloobiektowe (np. jak Młynówka — pieniny-sardynia.pl)',
      'Wbudowany system rezerwacji BroSystems, płatności online oraz synchronizacja portali',
      'Hosting, certyfikat SSL, podpięcie domeny i szkolenie z obsługi dla zespołu',
      'Bieżące wsparcie techniczne zespołu BroSystems w dni robocze (pon–pt)',
    ],
  },
];

const onboardingSteps = [
  {
    num: '01',
    title: 'Krótka rozmowa i wycena',
    desc: 'Rozmawiamy o liczbie pokoi/domków, portalach, z których korzystasz i dobieramy najkorzystniejszy wariant (iCal od 130 zł/msc lub wycena indywidualna).',
  },
  {
    num: '02',
    title: 'Konfigurujemy wszystko za Ciebie',
    desc: 'Wprowadzamy pokoje, cenniki, zdjęcia i przenosimy Twoje obecne rezerwacje, żeby żaden termin nie zginął przy przesiadce.',
  },
  {
    num: '03',
    title: 'Szkolenie i spokojny start',
    desc: 'Pokazujemy krok po kroku obsługę terminarza na komputerze i telefonie. Sprawdzamy razem ceny i połączenia z portalami przed uruchomieniem.',
  },
  {
    num: '04',
    title: 'Opieka i rozwój sprzedaży',
    desc: 'System przyjmuje rezerwacje 24/7, a w razie pytań lub zmian w ofercie masz bezpośredni kontakt z zespołem BroSystems (pon–pt).',
  },
];

const Pricing = () => {
  return (
    <section id="oferta" className={`section ${styles.section}`}>
      <div className="container">
        <div className={styles.header}>
          <SectionSubtitle>Oferta i wycena</SectionSubtitle>
          <h2 className={`heading-lg ${styles.title}`}>
            Prosty start od 130 zł/msc lub indywidualna wycena pod skalę obiektu
          </h2>
          <p className={styles.lead}>
            Każdy obiekt noclegowy działa nieco inaczej — inaczej konfiguruje się 3 domki z balią, a inaczej
            20-pokojowy pensjonat z kilkoma portalami. Dlatego mniejsze obiekty mogą wejść od razu w prosty
            pakiet Start iCal, a większe wdrożenia wyceniamy indywidualnie i uczciwie.
          </p>
        </div>

        <div className={styles.grid}>
          {plans.map((plan) => (
            <article
              key={plan.id}
              className={`${styles.card} ${plan.featured ? styles.cardFeatured : ''}`}
            >
              <div className={styles.cardTop}>
                <span className={`${styles.badge} ${plan.featured ? styles.badgeFeatured : ''}`}>
                  {plan.featured && <Sparkles size={13} aria-hidden="true" />}
                  {plan.badge}
                </span>
              </div>

              <h3 className={styles.cardTitle}>{plan.name}</h3>
              <p className={styles.cardPrice}>{plan.price}</p>
              <p className={styles.priceNote}>{plan.priceNote}</p>
              <p className={styles.cardDescription}>{plan.description}</p>

              <ul className={styles.featureList}>
                {plan.features.map((feat) => (
                  <li key={feat}>
                    <Check size={16} aria-hidden="true" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>

              <div className={styles.cardFooter}>
                <GooeyButton
                  href="/#kontakt"
                  variant={plan.featured ? 'primary' : 'outline'}
                  className={styles.cardCta}
                >
                  {plan.ctaLabel}
                </GooeyButton>
              </div>
            </article>
          ))}
        </div>

        <p className={styles.legalNote}>
          * <strong>0% prowizji od rezerwacji</strong> oznacza brak prowizji BroSystems od wartości pobytu (wobec
          15–18% na portalach pośredniczących). Przy płatnościach online obsługiwanych przez Stripe Connect
          pobierana jest jedynie stała opłata technologiczna 1% oraz standardowa opłata operatora Stripe; dla
          przelewów tradycyjnych i płatności na miejscu opłata wynosi 0 zł. Szczegółowe warunki określa{' '}
          <a href="/regulamin">Regulamin</a>.
        </p>

        {/* Clean 4-step company onboarding strip */}
        <div className={styles.onboardingBox} id="proces">
          <div className={styles.onboardingHeader}>
            <SectionSubtitle>Wdrożenie pod opieką BroSystems</SectionSubtitle>
            <h3>Jak uruchamiamy system bez chaosu i bez przestoju</h3>
          </div>
          <div className={styles.stepsGrid}>
            {onboardingSteps.map((s) => (
              <div key={s.num} className={styles.stepCard}>
                <span className={styles.stepNum}>{s.num}</span>
                <h4>{s.title}</h4>
                <p>{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Pricing;
