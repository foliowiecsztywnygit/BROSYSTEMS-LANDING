import { useEffect, useState } from 'react';
import { Check, Phone, RefreshCw, ShieldCheck, Smartphone, CalendarDays, Pause, Play } from 'lucide-react';
import GooeyButton from './ui/GooeyButton';
import styles from './Hero.module.css';

const DEMO_STEPS = [
  {
    id: 0,
    shortLabel: '1. Gość wybiera termin',
    caption: 'Gość wchodzi na Twoją stronę na telefonie i wybiera 14–17 sierpnia.',
  },
  {
    id: 1,
    shortLabel: '2. Płaci zadatek BLIK',
    caption: 'Opłaca zadatek 600 zł BLIK-iem lub kartą (albo zwykłym przelewem).',
  },
  {
    id: 2,
    shortLabel: '3. Wpada do terminarza',
    caption: 'W sekundę pojawia się zielony pasek na Twoim terminarzu + powiadomienie e-mail.',
  },
  {
    id: 3,
    shortLabel: '4. Portale zablokowane',
    caption: 'Booking.com i Airbnb automatycznie blokują te daty. Zostaje ok. 270 zł prowizji w kieszeni.',
  },
];

const Hero = () => {
  const [step, setStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);

  useEffect(() => {
    if (!isPlaying) return undefined;
    const timer = setInterval(() => {
      setStep((prev) => (prev + 1) % DEMO_STEPS.length);
    }, 3000);
    return () => clearInterval(timer);
  }, [isPlaying]);

  const isPaid = step >= 1;
  const isInCalendar = step >= 2;
  const isSynced = step >= 3;

  return (
    <section className={styles.hero}>
      <div className={`container ${styles.heroContainer}`}>
        {/* Left: Clear value proposition written for a 50-year-old property owner */}
        <div className={styles.heroLeft}>
          <p className={styles.eyebrow}>
            System rezerwacji i strony WWW dla obiektów noclegowych
          </p>

          <h1 className={`heading-xl ${styles.title}`}>
            Przyjmuj rezerwacje ze swojej strony —{' '}
            <span className={styles.titleAccent}>bez oddawania 15–18% portalom</span>
          </h1>

          <p className={styles.subtitle}>
            Wdrażamy dla pensjonatów, willi, domków i apartamentów nowoczesną stronę WWW, prosty
            formularz rezerwacji z płatnością BLIK oraz jeden terminarz zsynchronizowany z Booking.com,
            Airbnb i Nocowanie.pl. Wszystko konfigurujemy i uruchamiamy za Ciebie.
          </p>

          <ul className={styles.bullets}>
            <li>
              <span className={styles.checkBadge} aria-hidden="true">
                <Check size={15} strokeWidth={3} />
              </span>
              <span><strong>0% prowizji od rezerwacji*</strong> — cała marża za pobyt zostaje w obiekcie</span>
            </li>
            <li>
              <span className={styles.checkBadge} aria-hidden="true">
                <Check size={15} strokeWidth={3} />
              </span>
              <span><strong>Jeden czytelny terminarz</strong> w telefonie i na komputerze — koniec z zeszytem</span>
            </li>
            <li>
              <span className={styles.checkBadge} aria-hidden="true">
                <Check size={15} strokeWidth={3} />
              </span>
              <span><strong>Synchronizacja iCal już od 130 zł/msc</strong> (do 5 pokoi) lub pełne API dla większych obiektów</span>
            </li>
          </ul>

          <div className={styles.actions}>
            <GooeyButton href="/#dzialanie" variant="primary">
              Zobacz jak działa system
            </GooeyButton>
            <a href="tel:+48600176361" className={styles.phoneCta}>
              <Phone size={18} aria-hidden="true" />
              <span>Zadzwoń: 600 176 361</span>
            </a>
          </div>

          <p className={styles.footnote}>
            * 0% prowizji BroSystems od wartości pobytu. Przy płatnościach online Stripe Connect obowiązuje
            1% opłaty technologicznej (+ opłata operatora); przelew tradycyjny i płatność na miejscu: 0 zł.{' '}
            <a href="/regulamin">Szczegóły w Regulaminie</a>.
          </p>
        </div>

        {/* Right: Faithful Interactive Live Sync Simulation (Guest Phone <-> Owner Gantt Calendar) */}
        <div className={styles.heroRight}>
          <div className={styles.stageCard} aria-label="Interaktywna animacja działania systemu BroSystems">
            <div className={styles.stageTopBar}>
              <div className={styles.stageBadge}>
                <span className={styles.liveDot} />
                <span>Zobacz jak system działa w praktyce</span>
              </div>
              <button
                type="button"
                className={styles.playPauseBtn}
                onClick={() => setIsPlaying((p) => !p)}
                aria-label={isPlaying ? 'Wstrzymaj animację' : 'Wznów animację'}
              >
                {isPlaying ? <Pause size={14} /> : <Play size={14} />}
                <span>{isPlaying ? 'Pauza' : 'Odtwórz'}</span>
              </button>
            </div>

            <div className={styles.splitStage}>
              {/* Mini Guest Phone — faithful to frontend-widget green header */}
              <div className={`${styles.phoneFrame} ${step <= 1 ? styles.frameActive : ''}`}>
                <div className={styles.phoneHeader}>
                  <Smartphone size={13} />
                  <span>Twoja strona (telefon gościa)</span>
                </div>
                <div className={styles.widgetBrandBar}>
                  <span>Twoje Domki · Rezerwacja</span>
                  <span className={styles.widgetStepPill}>{isPaid ? '3/3' : '1/3'}</span>
                </div>

                <div className={styles.phoneBody}>
                  <div className={styles.stayBox}>
                    <div className={styles.stayRow}>
                      <span className={styles.stayLabel}>Termin</span>
                      <strong>14–17 sierpnia (3 noce)</strong>
                    </div>
                    <div className={styles.stayRow}>
                      <span className={styles.stayLabel}>Obiekt</span>
                      <strong>Domek #1 Widokowy</strong>
                    </div>
                    <div className={styles.stayRow}>
                      <span className={styles.stayLabel}>Kwota</span>
                      <strong>1 800 zł (zadatek 600 zł)</strong>
                    </div>
                  </div>

                  {!isPaid ? (
                    <div className={styles.payPrompt}>
                      <div className={styles.payMethods}>
                        <span className={styles.payChipActive}>BLIK</span>
                        <span className={styles.payChip}>Karta</span>
                        <span className={styles.payChip}>Przelew</span>
                      </div>
                      <div className={styles.fakePayButton}>
                        Rezerwuję i wpłacam 600 zł →
                      </div>
                    </div>
                  ) : (
                    <div className={styles.paidSuccess}>
                      <div className={styles.paidIcon}>
                        <Check size={16} strokeWidth={3} />
                      </div>
                      <div>
                        <strong>Rezerwacja opłacona!</strong>
                        <span>Nr #BS-8421 · wysłano e-mail z PIN-em</span>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Sync Arrow Indicator */}
              <div className={`${styles.syncConnector} ${isInCalendar ? styles.syncActive : ''}`} aria-hidden="true">
                <div className={styles.syncIconWrap}>
                  <RefreshCw size={16} className={isInCalendar ? styles.spinOnce : ''} />
                </div>
                <span>{isInCalendar ? '0,8 sek.' : 'auto'}</span>
              </div>

              {/* Mini Owner Gantt Terminarz — faithful to brosystems-network cm/calendar */}
              <div className={`${styles.panelFrame} ${isInCalendar ? styles.frameActive : ''}`}>
                <div className={styles.panelHeader}>
                  <CalendarDays size={13} />
                  <span>Twój Terminarz BroSystems</span>
                  <span className={styles.statusPill}>Aktywny</span>
                </div>

                <div className={styles.ganttGrid}>
                  <div className={styles.ganttHeaderRow}>
                    <span className={styles.ganttRoomCol}>Jednostka</span>
                    <span>13</span>
                    <span>14</span>
                    <span>15</span>
                    <span>16</span>
                    <span>17</span>
                  </div>

                  {/* Domek #1 — New Direct WWW booking slides in at step 2 */}
                  <div className={styles.ganttRow}>
                    <span className={styles.ganttRoomCol}>Domek #1</span>
                    <div className={styles.ganttTrack}>
                      <div
                        className={`${styles.bookingBar} ${styles.barDirect} ${
                          isInCalendar ? styles.barVisible : styles.barHidden
                        }`}
                        style={{ left: '20%', width: '62%' }}
                      >
                        <span className={styles.barText}>A. Nowak · WWW · 1 800 zł</span>
                      </div>
                    </div>
                  </div>

                  {/* Domek #2 — Existing Booking.com reservation */}
                  <div className={styles.ganttRow}>
                    <span className={styles.ganttRoomCol}>Domek #2</span>
                    <div className={styles.ganttTrack}>
                      <div
                        className={`${styles.bookingBar} ${styles.barBooking}`}
                        style={{ left: '4%', width: '48%' }}
                      >
                        <span className={styles.barText}>M. Kowalski · Booking</span>
                      </div>
                    </div>
                  </div>

                  {/* Domek #3 — Existing Airbnb reservation */}
                  <div className={styles.ganttRow}>
                    <span className={styles.ganttRoomCol}>Domek #3</span>
                    <div className={styles.ganttTrack}>
                      <div
                        className={`${styles.bookingBar} ${styles.barAirbnb}`}
                        style={{ left: '42%', width: '52%' }}
                      >
                        <span className={styles.barText}>E. Wiśniewska · Airbnb</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Portal Sync Row */}
                <div className={styles.portalSyncStrip}>
                  <div className={`${styles.portalChip} ${isSynced ? styles.portalLocked : ''}`}>
                    <span className={styles.portalDotBooking} />
                    <span>Booking.com</span>
                    <strong>{isSynced ? 'Zablokowano ✓' : 'Połączono'}</strong>
                  </div>
                  <div className={`${styles.portalChip} ${isSynced ? styles.portalLocked : ''}`}>
                    <span className={styles.portalDotAirbnb} />
                    <span>Airbnb</span>
                    <strong>{isSynced ? 'Zablokowano ✓' : 'Połączono'}</strong>
                  </div>
                </div>

                {/* Savings toast */}
                <div className={`${styles.savingsToast} ${isSynced ? styles.toastVisible : ''}`}>
                  <ShieldCheck size={16} />
                  <span>
                    Oszczędzasz ok. <strong>270 zł prowizji</strong> na tej jednej rezerwacji
                  </span>
                </div>
              </div>
            </div>

            {/* Interactive Stepper Bar */}
            <div className={styles.stepControls}>
              {DEMO_STEPS.map((s) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => {
                    setStep(s.id);
                    setIsPlaying(false);
                  }}
                  className={`${styles.stepBtn} ${step === s.id ? styles.stepBtnActive : ''}`}
                >
                  {s.shortLabel}
                </button>
              ))}
            </div>

            <p className={styles.stageCaption}>{DEMO_STEPS[step].caption}</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
