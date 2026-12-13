import { PhoneOff, Percent, CalendarX2, ShieldCheck, Headphones, Building2 } from 'lucide-react';
import SectionSubtitle from './ui/SectionSubtitle';
import styles from './WhyMe.module.css';

const painPoints = [
  {
    icon: PhoneOff,
    title: 'Telefony o 22:00 i w niedzielę',
    desc: 'Goście dzwonią po godzinach i pytają o to samo: „Czy macie wolne na weekend i ile za dobę?”. Z naszym formularzem sami sprawdzają termin i wpłacają zadatek.',
  },
  {
    icon: Percent,
    title: 'Kilka tysięcy złotych prowizji miesięcznie',
    desc: 'Przy 15–18% prowizji na portalach co szósty gość przyjeżdża w praktyce za darmo. Własna strona z prostą rezerwacją zatrzymuje marżę w Twoim obiekcie.',
  },
  {
    icon: CalendarX2,
    title: 'Stres przy przepisywaniu między portalami',
    desc: 'Zeszyt, telefon, Booking, Airbnb i Nocowanie.pl w osobnych miejscach to ryzyko pomyłki. Jeden terminarz automatycznie blokuje sprzedane daty.',
  },
];

const trustPillars = [
  {
    icon: Building2,
    title: 'Polska firma technologiczna',
    desc: 'BroSystems rozwija własny system rezerwacji i obsługuje obiekty w całej Polsce (m.in. Podhale, Pieniny, Karkonosze, Bieszczady).',
  },
  {
    icon: ShieldCheck,
    title: 'Bezpieczna przesiadka bez przestojów',
    desc: 'Przed uruchomieniem wspólnie sprawdzamy cenniki, importujemy istniejące rezerwacje i testujemy synchronizację z portalami.',
  },
  {
    icon: Headphones,
    title: 'Prosta obsługa i wsparcie bez żargonu',
    desc: 'Nie musisz znać się na informatyce. Konfigurujemy system za Ciebie, uczymy obsługi na telefonie i jesteśmy dostępni w dni robocze (pon–pt).',
  },
];

const WhyMe = () => {
  return (
    <section className={`section ${styles.section}`}>
      <div className="container">
        <div className={styles.header}>
          <SectionSubtitle>Dlaczego właściciele wybierają BroSystems</SectionSubtitle>
          <h2 className={`heading-lg ${styles.title}`}>
            Rozwiązujemy trzy problemy, które zabierają najwięcej czasu i marży
          </h2>
        </div>

        <div className={styles.painGrid}>
          {painPoints.map((item) => {
            const Icon = item.icon;
            return (
              <article key={item.title} className={styles.painCard}>
                <span className={styles.painIcon} aria-hidden="true">
                  <Icon size={22} />
                </span>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </article>
            );
          })}
        </div>

        <div className={styles.trustStrip}>
          {trustPillars.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div key={pillar.title} className={styles.trustItem}>
                <span className={styles.trustIcon} aria-hidden="true">
                  <Icon size={20} />
                </span>
                <div>
                  <h4>{pillar.title}</h4>
                  <p>{pillar.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default WhyMe;
