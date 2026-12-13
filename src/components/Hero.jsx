import { useEffect, useState } from 'react';
import { Check, Phone, Pause, Play } from 'lucide-react';
import GooeyButton from './ui/GooeyButton';
import styles from './Hero.module.css';

const DEMO_STEPS = [
  {
    id: 0,
    shortLabel: '1. Wybór oferty',
    caption: 'Gość wybiera termin i domek w formularzu rezerwacji na Twojej stronie.',
  },
  {
    id: 1,
    shortLabel: '2. Płatność online',
    caption: 'Opłaca zadatek 30% (BLIK, karta, Przelewy24) lub wybiera tradycyjny przelew.',
  },
  {
    id: 2,
    shortLabel: '3. Terminarz',
    caption: 'Rezerwacja od razu pojawia się jako zielony pasek w panelu BroSystems.',
  },
  {
    id: 3,
    shortLabel: '4. Synchronizacja',
    caption: 'Dostępność terminu aktualizuje się automatycznie w połączonych portalach.',
  },
];

const Hero = () => {
  const [step, setStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);

  useEffect(() => {
    if (!isPlaying) return undefined;
    const timer = setInterval(() => {
      setStep((prev) => (prev + 1) % DEMO_STEPS.length);
    }, 3200);
    return () => clearInterval(timer);
  }, [isPlaying]);

  const isPaymentStep = step === 1;
  const isConfirmed = step >= 2;
  const isSynced = step >= 3;

  return (
    <section className={styles.hero}>
      <div className={`container ${styles.heroContainer}`}>
        {/* Left: Clear value proposition written for property owners */}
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
                <Check size={14} strokeWidth={3} />
              </span>
              <span><strong>0% prowizji od rezerwacji*</strong> — cała marża za pobyt zostaje w obiekcie</span>
            </li>
            <li>
              <span className={styles.checkBadge} aria-hidden="true">
                <Check size={14} strokeWidth={3} />
              </span>
              <span><strong>Jeden czytelny terminarz</strong> w telefonie i na komputerze — koniec z zeszytem</span>
            </li>
            <li>
              <span className={styles.checkBadge} aria-hidden="true">
                <Check size={14} strokeWidth={3} />
              </span>
              <span><strong>Synchronizacja iCal już od 130 zł/msc</strong> (do 5 pokoi) lub pełne API dla większych obiektów</span>
            </li>
          </ul>

          <div className={styles.actions}>
            <GooeyButton href="/#dzialanie" variant="primary">
              Zobacz jak działa system
            </GooeyButton>
            <a href="tel:+48600176361" className={styles.phoneCta}>
              <Phone size={17} aria-hidden="true" />
              <span>Zadzwoń: 600 176 361</span>
            </a>
          </div>

          <p className={styles.footnote}>
            * 0% prowizji BroSystems od wartości pobytu. Przy płatnościach online Stripe Connect obowiązuje
            1% opłaty technologicznej (+ opłata operatora); przelew tradycyjny i płatność na miejscu: 0 zł.{' '}
            <a href="/regulamin">Szczegóły w Regulaminie</a>.
          </p>
        </div>

        {/* Right: Minimalist, proportionally accurate preview of real frontend-widget + admin-panel */}
        <div className={styles.heroRight}>
          <div className={styles.stageWrap} aria-label="Podgląd ekranu rezerwacji i panelu BroSystems">
            <div className={styles.stageTopMeta}>
              <span className={styles.stageCaptionText}>{DEMO_STEPS[step].caption}</span>
              <button
                type="button"
                className={styles.playPauseBtn}
                onClick={() => setIsPlaying((p) => !p)}
                aria-label={isPlaying ? 'Wstrzymaj podgląd' : 'Wznów podgląd'}
              >
                {isPlaying ? <Pause size={13} /> : <Play size={13} />}
                <span>{isPlaying ? 'Pauza' : 'Odtwórz'}</span>
              </button>
            </div>

            {/* 1. REAL FRONTEND-WIDGET UI (#f5f5f5 / #ffffff / #248e4e / 5px card / 3px button) */}
            <div className={styles.widgetFrame}>
              <div className={styles.widgetTopBar}>
                <div className={styles.widgetBrand}>
                  <span className={styles.widgetLogoBox}>W</span>
                  <span className={styles.widgetPropName}>WILLA WIDOKOWA</span>
                </div>
                <span className={styles.widgetLang}>PL</span>
              </div>

              <div className={styles.widgetSearchBand}>
                <div className={styles.widgetSearchPill}>
                  <span>ZAMELDOWANIE</span>
                  <strong>14 sie 2026</strong>
                </div>
                <div className={styles.widgetSearchPill}>
                  <span>WYMELDOWANIE</span>
                  <strong>17 sie 2026</strong>
                </div>
                <div className={styles.widgetSearchPill}>
                  <span>LICZBA OSÓB</span>
                  <strong>2 dorosłych, 2 dzieci</strong>
                </div>
              </div>

              <div className={styles.widgetContent}>
                <div className={styles.widgetStepper}>
                  <span className={step === 0 ? styles.wsActive : styles.wsDone}>
                    <i>1</i> OFERTA
                  </span>
                  <span className={styles.wsSep}>&gt;</span>
                  <span className={isPaymentStep ? styles.wsActive : isConfirmed ? styles.wsDone : ''}>
                    <i>2</i> DANE I PŁATNOŚĆ
                  </span>
                  <span className={styles.wsSep}>&gt;</span>
                  <span className={isConfirmed ? styles.wsActive : ''}>
                    <i>3</i> POTWIERDZENIE
                  </span>
                </div>

                {step === 0 && (
                  <div className={styles.widgetRoomRow}>
                    <div className={styles.widgetRoomInfo}>
                      <strong>Domek #1 Widokowy</strong>
                      <span>3 noclegi · maks. 6 os. · 55 m²</span>
                    </div>
                    <div className={styles.widgetRoomAction}>
                      <div className={styles.widgetPriceBlock}>
                        <strong>1 800 PLN</strong>
                        <span>600 PLN / noc</span>
                      </div>
                      <span className={styles.widgetPrimaryBtn}>Zarezerwuj</span>
                    </div>
                  </div>
                )}

                {isPaymentStep && (
                  <div className={styles.widgetRoomRow}>
                    <div className={styles.widgetRoomInfo}>
                      <strong>Zadatek 30% · 540 PLN</strong>
                      <div className={styles.widgetPayChips}>
                        <span className={styles.widgetPayChipActive}>BLIK</span>
                        <span className={styles.widgetPayChip}>Karta</span>
                        <span className={styles.widgetPayChip}>Przelew</span>
                      </div>
                    </div>
                    <div className={styles.widgetRoomAction}>
                      <span className={styles.widgetPrimaryBtn}>Zarezerwuj i zapłać</span>
                    </div>
                  </div>
                )}

                {isConfirmed && (
                  <div className={styles.widgetConfirmedRow}>
                    <span className={styles.widgetConfirmedCheck}>
                      <Check size={14} strokeWidth={3} />
                    </span>
                    <div className={styles.widgetRoomInfo}>
                      <strong>Rezerwacja #BS-8421 potwierdzona</strong>
                      <span>Domek #1 Widokowy · 14–17 sie · PIN gościa: 4918</span>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* 2. REAL ADMIN-PANEL OBSIDIAN UI (#09090b / #121215 / #27272a / exact Gantt parallelograms) */}
            <div className={styles.panelFrame}>
              <div className={styles.panelTopBar}>
                <div className={styles.panelBrand}>
                  <span className={styles.panelTitle}>Terminarz</span>
                  <span className={styles.panelSub}>Sierpień 2026</span>
                </div>
                <div className={styles.panelSyncPill}>
                  <span className={styles.panelStatusDot} />
                  <span>
                    {isSynced ? 'Synchronizacja z portalami aktywna' : 'System aktywny'}
                  </span>
                </div>
              </div>

              <div className={styles.ganttGrid}>
                <div className={styles.ganttHeadRow}>
                  <span className={styles.ganttUnitCol}>Jednostka</span>
                  <span>Cz 13</span>
                  <span>Pt 14</span>
                  <span>Sb 15</span>
                  <span>Nd 16</span>
                  <span>Pn 17</span>
                </div>

                {/* Domek #1 */}
                <div className={styles.ganttRow}>
                  <span className={styles.ganttUnitCol}>Domek #1</span>
                  <div className={styles.ganttTrack}>
                    <div className={styles.ganttCellLines} aria-hidden="true">
                      <span /><span /><span /><span /><span />
                    </div>
                    <div
                      className={`${styles.ganttBar} ${styles.barDirect} ${
                        isConfirmed ? styles.barVisible : styles.barHidden
                      }`}
                      style={{ left: '20%', width: '62%' }}
                    >
                      <span>A. Nowak · 1 800 zł</span>
                    </div>
                  </div>
                </div>

                {/* Domek #2 */}
                <div className={styles.ganttRow}>
                  <span className={styles.ganttUnitCol}>Domek #2</span>
                  <div className={styles.ganttTrack}>
                    <div className={styles.ganttCellLines} aria-hidden="true">
                      <span /><span /><span /><span /><span />
                    </div>
                    <div
                      className={`${styles.ganttBar} ${styles.barBooking}`}
                      style={{ left: '2%', width: '46%' }}
                    >
                      <span>M. Kowalski</span>
                    </div>
                  </div>
                </div>

                {/* Domek #3 */}
                <div className={styles.ganttRow}>
                  <span className={styles.ganttUnitCol}>Domek #3</span>
                  <div className={styles.ganttTrack}>
                    <div className={styles.ganttCellLines} aria-hidden="true">
                      <span /><span /><span /><span /><span />
                    </div>
                    <div
                      className={`${styles.ganttBar} ${styles.barAirbnb}`}
                      style={{ left: '42%', width: '54%' }}
                    >
                      <span>E. Wiśniewska</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className={styles.panelFooter}>
                <div className={styles.panelLegend}>
                  <span>
                    <svg width="14" height="9" viewBox="0 0 24 14" aria-hidden="true">
                      <polygon points="4,0 24,0 20,14 0,14" fill="#22c55e" />
                    </svg>
                    Strona WWW
                  </span>
                  <span>
                    <svg width="14" height="9" viewBox="0 0 24 14" aria-hidden="true">
                      <polygon points="4,0 24,0 20,14 0,14" fill="#3b82f6" />
                    </svg>
                    Booking.com
                  </span>
                  <span>
                    <svg width="14" height="9" viewBox="0 0 24 14" aria-hidden="true">
                      <polygon points="4,0 24,0 20,14 0,14" fill="#ff5a5f" />
                    </svg>
                    Airbnb
                  </span>
                </div>
                <span className={`${styles.syncSummary} ${isSynced ? styles.syncSummaryDone : ''}`}>
                  {isSynced ? 'Booking · Airbnb: 14–17 sie zablokowane' : 'Połączono: Booking · Airbnb'}
                </span>
              </div>
            </div>

            {/* Minimalist 4-step controls */}
            <div className={styles.stepTabs} role="tablist" aria-label="Etapy rezerwacji">
              {DEMO_STEPS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={step === item.id}
                  className={`${styles.stepTab} ${step === item.id ? styles.stepTabActive : ''}`}
                  onClick={() => {
                    setStep(item.id);
                    setIsPlaying(false);
                  }}
                >
                  {item.shortLabel}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
