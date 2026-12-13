import { useEffect, useState } from 'react';
import { Check, Phone, Pause, Play, RefreshCw, Loader2 } from 'lucide-react';
import GooeyButton from './ui/GooeyButton';
import styles from './Hero.module.css';

const STEP_DURATION_MS = 3600;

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
    caption: 'Rezerwacja od razu rozrysowuje się jako zielony pasek w panelu BroSystems.',
  },
  {
    id: 3,
    shortLabel: '4. Synchronizacja',
    caption: 'Dostępność terminu blokuje się automatycznie w Booking.com i Airbnb.',
  },
];

const Hero = () => {
  const [step, setStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  // Micro-phase inside each step to mark the exact action dynamically
  const [subPhase, setSubPhase] = useState(0);

  // Auto-advance between the 4 steps
  useEffect(() => {
    if (!isPlaying) return undefined;
    const timer = setInterval(() => {
      setStep((prev) => (prev + 1) % DEMO_STEPS.length);
    }, STEP_DURATION_MS);
    return () => clearInterval(timer);
  }, [isPlaying]);

  // Choreographed micro-timings inside the active step
  useEffect(() => {
    setSubPhase(0);
    const timers = [];

    if (step === 0) {
      // 0 -> cursor hovers CTA (650ms) -> 2: clicks CTA (1750ms)
      timers.push(setTimeout(() => setSubPhase(1), 650));
      timers.push(setTimeout(() => setSubPhase(2), 1750));
    } else if (step === 1) {
      // 0 -> cursor clicks BLIK (550ms) -> 2: moves to Pay CTA (1250ms) -> 3: clicks & "Przetwarzanie..." (1950ms)
      timers.push(setTimeout(() => setSubPhase(1), 550));
      timers.push(setTimeout(() => setSubPhase(2), 1250));
      timers.push(setTimeout(() => setSubPhase(3), 1950));
    } else if (step === 2) {
      // 0 -> transfer pulse down (180ms) -> 2: Gantt bar draws left-to-right (520ms)
      timers.push(setTimeout(() => setSubPhase(1), 180));
      timers.push(setTimeout(() => setSubPhase(2), 520));
    } else if (step === 3) {
      // 0 -> Booking locks (320ms) -> 2: Airbnb locks (760ms)
      timers.push(setTimeout(() => setSubPhase(1), 320));
      timers.push(setTimeout(() => setSubPhase(2), 760));
    }

    return () => timers.forEach(clearTimeout);
  }, [step]);

  const isPaymentStep = step === 1;
  const isConfirmed = step >= 2;
  const isBarVisible = step > 2 || (step === 2 && subPhase >= 2);
  const isTransferring = step === 2 && subPhase >= 1;
  const isBookingLocked = step === 3 && subPhase >= 1;
  const isAirbnbLocked = step === 3 && subPhase >= 2;

  // Virtual cursor coordinates (relative to widgetContent box) for desktop clarity
  const showCursor = step === 0 || step === 1;
  let cursorClass = styles.cursorHidden;
  let isCursorClicking = false;
  if (step === 0) {
    cursorClass = subPhase === 0 ? styles.cursorStep0Start : styles.cursorStep0Cta;
    isCursorClicking = subPhase === 2;
  } else if (step === 1) {
    if (subPhase === 0) cursorClass = styles.cursorStep1Blik;
    else if (subPhase === 1) {
      cursorClass = styles.cursorStep1Blik;
      isCursorClicking = true;
    } else if (subPhase === 2) cursorClass = styles.cursorStep1Pay;
    else {
      cursorClass = styles.cursorStep1Pay;
      isCursorClicking = true;
    }
  }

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
            Dla pensjonatów, willi, domków i apartamentów wdrażam nowoczesną stronę WWW, prosty
            formularz rezerwacji z płatnością BLIK oraz jeden terminarz BroSystems zsynchronizowany
            z Booking.com, Airbnb i Nocowanie.pl. Wszystko konfiguruję i uruchamiam za Ciebie.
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

        {/* Right: Enlarged, dynamic, proportionally accurate preview of real frontend-widget + admin-panel */}
        <div className={styles.heroRight}>
          <div className={styles.stageWrap} aria-label="Podgląd ekranu rezerwacji i panelu BroSystems">
            <div className={styles.stageTopMeta}>
              <span key={step} className={styles.stageCaptionText}>
                {DEMO_STEPS[step].caption}
              </span>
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
            <div className={`${styles.widgetFrame} ${step <= 1 ? styles.frameFocus : ''}`}>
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

                <div key={step === 0 ? 's0' : step === 1 ? 's1' : 's2'} className={styles.widgetStepViewport}>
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
                        <span
                          className={`${styles.widgetPrimaryBtn} ${
                            subPhase === 2 ? styles.widgetBtnPressed : ''
                          }`}
                        >
                          Zarezerwuj
                        </span>
                      </div>
                    </div>
                  )}

                  {isPaymentStep && (
                    <div className={styles.widgetRoomRow}>
                      <div className={styles.widgetRoomInfo}>
                        <strong>Zadatek 30% · 540 PLN</strong>
                        <div className={styles.widgetPayChips}>
                          <span
                            className={`${styles.widgetPayChipActive} ${
                              subPhase === 1 ? styles.chipPressed : ''
                            }`}
                          >
                            BLIK
                          </span>
                          <span className={styles.widgetPayChip}>Karta</span>
                          <span className={styles.widgetPayChip}>Przelew</span>
                        </div>
                      </div>
                      <div className={styles.widgetRoomAction}>
                        <span
                          className={`${styles.widgetPrimaryBtn} ${
                            subPhase === 3 ? styles.widgetBtnBusy : ''
                          }`}
                        >
                          {subPhase === 3 ? (
                            <>
                              <Loader2 size={13} className={styles.btnSpinner} />
                              Przetwarzanie...
                            </>
                          ) : (
                            'Zarezerwuj i zapłać'
                          )}
                        </span>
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

                {/* Minimalist Virtual Cursor (desktop only) */}
                {showCursor && (
                  <div className={`${styles.virtualCursor} ${cursorClass}`} aria-hidden="true">
                    {isCursorClicking && <span className={styles.cursorRipple} />}
                    <svg width="18" height="18" viewBox="0 0 20 20" fill="none">
                      <path
                        d="M3 2L16 9.5L10 11.2L7.8 17L3 2Z"
                        fill="#09090B"
                        stroke="#FFFFFF"
                        strokeWidth="1.5"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </div>
                )}
              </div>
            </div>

            {/* Minimalist 1px Transfer Bridge between Guest Widget & Owner Panel */}
            <div className={styles.transferBridge} aria-hidden="true">
              <div className={styles.transferLine}>
                {isTransferring && <span className={styles.transferPulse} />}
              </div>
              <span className={`${styles.transferLabel} ${isTransferring ? styles.transferLabelActive : ''}`}>
                {step === 2 ? 'Zapis w Terminarzu' : step === 3 ? 'Synchronizacja OTA' : 'Przepływ rezerwacji'}
              </span>
            </div>

            {/* 2. REAL ADMIN-PANEL OBSIDIAN UI (#09090b / #121215 / #27272a / exact Gantt parallelograms) */}
            <div className={`${styles.panelFrame} ${step >= 2 ? styles.panelFocus : ''}`}>
              <div className={styles.panelTopBar}>
                <div className={styles.panelBrand}>
                  <span className={styles.panelTitle}>Terminarz</span>
                  <span className={styles.panelSub}>Sierpień 2026</span>
                </div>
                <div className={styles.panelSyncPill}>
                  {step === 3 ? (
                    <RefreshCw size={12} className={styles.syncSpinOnce} />
                  ) : (
                    <span className={styles.panelStatusDot} />
                  )}
                  <span>
                    {step === 3 ? 'Synchronizacja z portalami aktywna' : 'System aktywny'}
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
                <div className={`${styles.ganttRow} ${step === 2 && subPhase >= 2 ? styles.ganttRowFlash : ''}`}>
                  <span className={styles.ganttUnitCol}>Domek #1</span>
                  <div className={styles.ganttTrack}>
                    <div className={styles.ganttCellLines} aria-hidden="true">
                      <span /><span /><span /><span /><span />
                    </div>
                    <div
                      className={`${styles.ganttBar} ${styles.barDirect} ${
                        isBarVisible ? styles.barDrawn : styles.barHidden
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
                    WWW
                  </span>
                  <span>
                    <svg width="14" height="9" viewBox="0 0 24 14" aria-hidden="true">
                      <polygon points="4,0 24,0 20,14 0,14" fill="#3b82f6" />
                    </svg>
                    Booking
                  </span>
                  <span>
                    <svg width="14" height="9" viewBox="0 0 24 14" aria-hidden="true">
                      <polygon points="4,0 24,0 20,14 0,14" fill="#ff5a5f" />
                    </svg>
                    Airbnb
                  </span>
                </div>

                <div className={styles.portalChipsRow}>
                  <span className={`${styles.portalStatusChip} ${isBookingLocked ? styles.portalChipLocked : ''}`}>
                    <i style={{ backgroundColor: '#3B82F6' }} />
                    Booking: {isBookingLocked ? 'zablokowano' : 'połączono'}
                  </span>
                  <span className={`${styles.portalStatusChip} ${isAirbnbLocked ? styles.portalChipLocked : ''}`}>
                    <i style={{ backgroundColor: '#FF5A5F' }} />
                    Airbnb: {isAirbnbLocked ? 'zablokowano' : 'połączono'}
                  </span>
                </div>
              </div>
            </div>

            {/* Minimalist 4-step controls with crisp 2px step progress bar */}
            <div className={styles.stepTabs} role="tablist" aria-label="Etapy rezerwacji">
              {DEMO_STEPS.map((item) => {
                const isActive = step === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    className={`${styles.stepTab} ${isActive ? styles.stepTabActive : ''}`}
                    onClick={() => {
                      setStep(item.id);
                      setIsPlaying(false);
                    }}
                  >
                    <span>{item.shortLabel}</span>
                    {isActive && (
                      <span
                        key={`prog-${step}-${isPlaying}`}
                        className={`${styles.stepProgressBar} ${
                          isPlaying ? styles.stepProgressRunning : styles.stepProgressPaused
                        }`}
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
