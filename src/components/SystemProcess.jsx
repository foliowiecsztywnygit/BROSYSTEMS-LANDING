import { useEffect, useRef, useState } from 'react';
import {
  CalendarDays,
  CreditCard,
  KeyRound,
  TrendingUp,
  ArrowLeftRight,
  Monitor,
  Smartphone,
  Check,
  Wifi,
  CheckCircle2,
  Zap,
  LayoutDashboard,
  BookOpen,
  BedDouble,
  Globe,
  PlaneLanding,
  Pause,
  Play,
} from 'lucide-react';
import SectionSubtitle from './ui/SectionSubtitle';
import styles from './SystemProcess.module.css';

const TABS = [
  {
    id: 'calendar',
    label: '1. Terminarz',
    shortDesc: 'Wszystkie portale w jednym grafiku',
    icon: CalendarDays,
  },
  {
    id: 'booking',
    label: '2. Ekran rezerwacji',
    shortDesc: 'Wybór pobytu, dodatki i płatność online',
    icon: CreditCard,
  },
  {
    id: 'checkin',
    label: '3. Karta meldunkowa',
    shortDesc: 'Meldunek online i kod do drzwi',
    icon: KeyRound,
  },
  {
    id: 'pricing',
    label: '4. Cennik i portale',
    shortDesc: 'Inteligentne ceny, API i iCal',
    icon: TrendingUp,
  },
];

const PRICING_CHANNELS = [
  { id: 'direct', label: 'Strona WWW', markup: 0 },
  { id: 'booking', label: 'Booking.com', markup: 15 },
  { id: 'airbnb', label: 'Airbnb', markup: 12 },
  { id: 'nocowanie', label: 'Nocowanie.pl', markup: 10 },
];

// Smooth numeric tween for live price calculation in StickySidebar
function useAnimatedNumber(target, duration = 260) {
  const [display, setDisplay] = useState(target);
  const prevRef = useRef(target);

  useEffect(() => {
    const startVal = prevRef.current;
    if (startVal === target) return undefined;
    const startTime = performance.now();
    let rafId;

    const tick = (now) => {
      const progress = Math.min(1, (now - startTime) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(startVal + (target - startVal) * eased));
      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        prevRef.current = target;
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(rafId);
      prevRef.current = target;
    };
  }, [target, duration]);

  return display;
}

export default function SystemProcess() {
  const sectionRef = useRef(null);
  const [inView, setInView] = useState(false);
  const [autoDemo, setAutoDemo] = useState(true);
  const [activeTab, setActiveTab] = useState('calendar');

  // Tab 1: Terminarz (admin-panel/src/pages/cm/calendar)
  const [movedToDomek2, setMovedToDomek2] = useState(false);
  const [calendarPulseKey, setCalendarPulseKey] = useState(0);
  const [calendarDevice, setCalendarDevice] = useState('desktop');

  // Tab 2: Guest Booking Widget (frontend-widget)
  const [widgetStep, setWidgetStep] = useState(1);
  const [addBalia, setAddBalia] = useState(true);
  const [addBreakfast, setAddBreakfast] = useState(false);
  const [payMethod, setPayMethod] = useState('online');
  const [paymentOption, setPaymentOption] = useState('deposit');
  const [priceFlashKey, setPriceFlashKey] = useState(0);

  // Tab 3: Guest Check-in (/guest/checkin/:id)
  const [checkinCompleted, setCheckinCompleted] = useState(false);
  const [checkinPulseKey, setCheckinPulseKey] = useState(0);

  // Tab 4: Pricing Calendar (PricingCalendarView)
  const [dynamicBoostOn, setDynamicBoostOn] = useState(true);
  const [selectedChannel, setSelectedChannel] = useState('direct');
  const [pricingWaveKey, setPricingWaveKey] = useState(0);

  // Trigger auto-demo once section scrolls into view
  useEffect(() => {
    const node = sectionRef.current;
    if (!node || typeof IntersectionObserver === 'undefined') {
      setInView(true);
      return undefined;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setInView(true);
        }
      },
      { threshold: 0.2 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  // Live auto-choreography inside whichever tab is open (stops as soon as user interacts manually)
  useEffect(() => {
    if (!inView || !autoDemo) return undefined;

    if (activeTab === 'calendar') {
      const t = setInterval(() => {
        setMovedToDomek2((v) => !v);
        setCalendarPulseKey((k) => k + 1);
      }, 3400);
      return () => clearInterval(t);
    }

    if (activeTab === 'booking') {
      let tick = 0;
      const t = setInterval(() => {
        tick = (tick + 1) % 4;
        if (tick === 1) {
          setWidgetStep(1);
          setAddBreakfast((b) => !b);
          setPriceFlashKey((k) => k + 1);
        } else if (tick === 2) {
          setWidgetStep(2);
        } else if (tick === 3) {
          setWidgetStep(3);
        } else {
          setWidgetStep(1);
        }
      }, 3000);
      return () => clearInterval(t);
    }

    if (activeTab === 'checkin') {
      const t = setInterval(() => {
        setCheckinCompleted((v) => !v);
        setCheckinPulseKey((k) => k + 1);
      }, 3400);
      return () => clearInterval(t);
    }

    if (activeTab === 'pricing') {
      let tick = 0;
      const t = setInterval(() => {
        tick = (tick + 1) % 3;
        if (tick === 1) {
          setSelectedChannel('booking');
        } else if (tick === 2) {
          setDynamicBoostOn((v) => !v);
        } else {
          setSelectedChannel('direct');
          setDynamicBoostOn(true);
        }
        setPricingWaveKey((k) => k + 1);
      }, 3200);
      return () => clearInterval(t);
    }

    return undefined;
  }, [inView, autoDemo, activeTab]);

  const baseStayPrice = 1500;
  const totalWidgetPrice = baseStayPrice + (addBalia ? 150 : 0) + (addBreakfast ? 180 : 0);
  const depositPrice = Math.round(totalWidgetPrice * 0.3);
  const amountDueNow =
    payMethod === 'on_site' ? 0 : paymentOption === 'deposit' ? depositPrice : totalWidgetPrice;

  const animatedTotal = useAnimatedNumber(totalWidgetPrice, 280);
  const animatedDueNow = useAnimatedNumber(amountDueNow, 280);

  const currentChannel = PRICING_CHANNELS.find((c) => c.id === selectedChannel) || PRICING_CHANNELS[0];

  const baseRates = [
    { day: 'Cz 13', base: 420, occ: 60 },
    { day: 'Pt 14', base: 520, occ: 85 },
    { day: 'Sb 15', base: 560, occ: 92 },
    { day: 'Nd 16', base: 480, occ: 80 },
    { day: 'Pn 17', base: 390, occ: 45 },
  ];

  const sidebarCtaLabel = () => {
    if (widgetStep === 1) return 'Przejdź do danych i płatności';
    if (payMethod === 'online') return 'Zarezerwuj i zapłać';
    if (payMethod === 'bank_transfer') return 'Potwierdź rezerwację';
    return 'Zarezerwuj z płatnością na miejscu';
  };

  // Manual interaction helpers (user immediately takes control)
  const handleManualMove = () => {
    setAutoDemo(false);
    setMovedToDomek2((v) => !v);
    setCalendarPulseKey((k) => k + 1);
  };

  const handleManualAddon = (setter) => (e) => {
    setAutoDemo(false);
    setter(e.target.checked);
    setPriceFlashKey((k) => k + 1);
  };

  const handleManualStep = (n) => {
    setAutoDemo(false);
    setWidgetStep(n);
  };

  const handleManualCheckin = (nextVal) => {
    setAutoDemo(false);
    setCheckinCompleted(nextVal);
    setCheckinPulseKey((k) => k + 1);
  };

  const handleManualChannel = (chId) => {
    setAutoDemo(false);
    setSelectedChannel(chId);
    setPricingWaveKey((k) => k + 1);
  };

  const handleManualDynamic = () => {
    setAutoDemo(false);
    setDynamicBoostOn((v) => !v);
    setPricingWaveKey((k) => k + 1);
  };

  return (
    <section ref={sectionRef} className={`section ${styles.section}`} id="dzialanie">
      <div className={`container ${styles.processContainer}`}>
        <div className={styles.headerRow}>
          <div className={styles.header}>
            <SectionSubtitle>System BroSystems w praktyce</SectionSubtitle>
            <h2 className={`heading-lg ${styles.heading}`}>
              Zobacz prawdziwe ekrany panelu i formularza rezerwacji
            </h2>
            <p className={styles.lead}>
              Poniżej prezentujemy rzeczywisty układ naszego panelu właściciela (Obsidian) oraz
              formularza rezerwacji na stronie obiektu. Podgląd odtwarza się sam — możesz też przejąć
              kontrolę i przeklikać dowolny ekran.
            </p>
          </div>
          <button
            type="button"
            className={styles.autoToggleBtn}
            onClick={() => setAutoDemo((v) => !v)}
            aria-label={autoDemo ? 'Wstrzymaj automatyczną animację' : 'Włącz automatyczną animację'}
          >
            {autoDemo ? <Pause size={14} /> : <Play size={14} />}
            <span>{autoDemo ? 'Auto-podgląd: Wł.' : 'Auto-podgląd: Pauza'}</span>
          </button>
        </div>

        {/* 4 Minimalist Tabs */}
        <div className={styles.tabsGrid} role="tablist" aria-label="Moduły systemu BroSystems">
          {TABS.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                className={`${styles.tabBtn} ${isActive ? styles.tabBtnActive : ''}`}
                onClick={() => setActiveTab(tab.id)}
              >
                <span className={styles.tabIcon}>
                  <Icon size={18} />
                </span>
                <span className={styles.tabText}>
                  <strong>{tab.label}</strong>
                  <span>{tab.shortDesc}</span>
                </span>
              </button>
            );
          })}
        </div>

        {/* Interactive Stage */}
        <div className={styles.showcaseCard}>
          {/* ─── TAB 1: REAL ADMIN-PANEL TERMINARZ (OBSIDIAN #09090b) ─── */}
          {activeTab === 'calendar' && (
            <div className={styles.tabGrid}>
              <div className={styles.copyCol}>
                <span className={styles.moduleTag}>Panel BroSystems · Terminarz</span>
                <h3>Jeden grafik dla wszystkich pokoi i portali</h3>
                <p>
                  Każdy domek lub pokój ma własny wiersz. Kolor paska od razu wskazuje kanał:
                  <strong> zielony</strong> ze strony WWW, <strong>niebieski</strong> z Booking.com,{' '}
                  <strong>czerwony</strong> z Airbnb, <strong>fioletowy</strong> z Nocowanie.pl.
                </p>
                <ul className={styles.featureList}>
                  <li><Check size={15} /> Płynne przenoszenie rezerwacji między pokojami w jednym grafiku</li>
                  <li><Check size={15} /> Aplikacja PWA na telefonie z dolnym paskiem nawigacji</li>
                  <li><Check size={15} /> Osobne uprawnienia dla recepcji i ekipy sprzątającej</li>
                </ul>
                <div className={styles.demoActionsRow}>
                  <button
                    type="button"
                    className={styles.tryBtn}
                    onClick={handleManualMove}
                  >
                    <ArrowLeftRight size={15} />
                    {movedToDomek2 ? 'Przenieś do Domku #1' : 'Przenieś do Domku #2'}
                  </button>
                  <div className={styles.deviceToggle}>
                    <button
                      type="button"
                      className={calendarDevice === 'desktop' ? styles.deviceActive : ''}
                      onClick={() => setCalendarDevice('desktop')}
                    >
                      <Monitor size={14} /> Komputer
                    </button>
                    <button
                      type="button"
                      className={calendarDevice === 'mobile' ? styles.deviceActive : ''}
                      onClick={() => setCalendarDevice('mobile')}
                    >
                      <Smartphone size={14} /> Telefon
                    </button>
                  </div>
                </div>
              </div>

              <div className={styles.visualCol}>
                {calendarDevice === 'desktop' ? (
                  <div className={styles.obsidianWindow}>
                    {/* Real Admin Panel Left Sidebar */}
                    <aside className={styles.obsidianSidebar} aria-hidden="true">
                      <div className={styles.obsSidebarHead}>
                        <span className={styles.obsBrandSub}>SYSTEM REZERWACJI</span>
                        <strong>BroSystems</strong>
                      </div>
                      <div className={styles.obsStatusBadge}>
                        <span className={styles.obsDot} />
                        System aktywny
                      </div>
                      <div className={styles.obsNavList}>
                        <span><LayoutDashboard size={13} /> Panel</span>
                        <span className={styles.obsNavActive}><CalendarDays size={13} /> Terminarz</span>
                        <span><BookOpen size={13} /> Rezerwacje</span>
                        <span><BedDouble size={13} /> Pokoje</span>
                        <span><Globe size={13} /> Portale</span>
                        <div className={styles.obsNavDivider} />
                        <span><PlaneLanding size={13} /> Przyjazdy</span>
                        <span><Zap size={13} /> Ceny</span>
                      </div>
                    </aside>

                    {/* Real Admin Panel Main Calendar Area */}
                    <div className={styles.obsidianMain}>
                      <div className={styles.obsTopBar}>
                        <div className={styles.obsTitleGroup}>
                          <strong>Terminarz</strong>
                          <div className={styles.obsModeSwitch}>
                            <span className={styles.obsModeActive}>Rezerwacje</span>
                            <span>Cennik</span>
                          </div>
                        </div>
                        <span className={styles.obsSyncText}>Sierpień 2026</span>
                      </div>

                      <div className={styles.obsGantt}>
                        <div className={styles.obsGanttHead}>
                          <span className={styles.obsRoomHead}>Jednostka</span>
                          <span>Cz 13</span>
                          <span>Pt 14</span>
                          <span>Sb 15</span>
                          <span>Nd 16</span>
                          <span>Pn 17</span>
                          <span>Wt 18</span>
                        </div>

                        {/* Gantt Rows Container with physically gliding movable bar */}
                        <div className={styles.obsGanttRowsWrap}>
                          {/* Movable Direct Booking bar physically translates between Domek #1 & Domek #2 */}
                          <div className={styles.obsMovableLayer} aria-hidden="true">
                            <div
                              className={`${styles.obsBar} ${styles.cDirect} ${styles.obsMovableBar} ${
                                movedToDomek2 ? styles.obsBarInRow2 : styles.obsBarInRow1
                              }`}
                            >
                              A. Nowak · 1 800 zł
                            </div>
                          </div>

                          <div
                            key={`r1-${!movedToDomek2 ? calendarPulseKey : 0}`}
                            className={`${styles.obsGanttRow} ${
                              !movedToDomek2 && calendarPulseKey > 0 ? styles.obsRowDropFlash : ''
                            }`}
                          >
                            <span className={styles.obsRoomCell}>Domek #1</span>
                            <div className={styles.obsTrack}>
                              <div className={styles.obsCellLines}>
                                <span /><span /><span /><span /><span /><span />
                              </div>
                              <div
                                className={`${styles.obsBar} ${styles.cNocowanie}`}
                                style={{ left: '68%', width: '31%' }}
                              >
                                P. Zieliński
                              </div>
                            </div>
                          </div>

                          <div
                            key={`r2-${movedToDomek2 ? calendarPulseKey : 0}`}
                            className={`${styles.obsGanttRow} ${
                              movedToDomek2 && calendarPulseKey > 0 ? styles.obsRowDropFlash : ''
                            }`}
                          >
                            <span className={styles.obsRoomCell}>Domek #2</span>
                            <div className={styles.obsTrack}>
                              <div className={styles.obsCellLines}>
                                <span /><span /><span /><span /><span /><span />
                              </div>
                              <div
                                className={`${styles.obsBar} ${styles.cBooking}`}
                                style={{ left: '68%', width: '31%' }}
                              >
                                K. Mazur
                              </div>
                            </div>
                          </div>

                          <div className={styles.obsGanttRow}>
                            <span className={styles.obsRoomCell}>Domek #3</span>
                            <div className={styles.obsTrack}>
                              <div className={styles.obsCellLines}>
                                <span /><span /><span /><span /><span /><span />
                              </div>
                              <div
                                className={`${styles.obsBar} ${styles.cAirbnb}`}
                                style={{ left: '1%', width: '48%' }}
                              >
                                E. Wiśniewska
                              </div>
                              <div
                                className={`${styles.obsBar} ${styles.cSlowhop}`}
                                style={{ left: '51%', width: '47%' }}
                              >
                                T. Maj
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className={styles.obsLegend}>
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
                          Booking.com
                        </span>
                        <span>
                          <svg width="14" height="9" viewBox="0 0 24 14" aria-hidden="true">
                            <polygon points="4,0 24,0 20,14 0,14" fill="#ff5a5f" />
                          </svg>
                          Airbnb
                        </span>
                        <span>
                          <svg width="14" height="9" viewBox="0 0 24 14" aria-hidden="true">
                            <polygon points="4,0 24,0 20,14 0,14" fill="#8b5cf6" />
                          </svg>
                          Nocowanie
                        </span>
                        <span>
                          <svg width="14" height="9" viewBox="0 0 24 14" aria-hidden="true">
                            <polygon points="4,0 24,0 20,14 0,14" fill="#b45309" />
                          </svg>
                          Slowhop
                        </span>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className={styles.obsMobileFrame}>
                    <div className={styles.obsMobileHeader}>
                      <div>
                        <strong>Terminarz</strong>
                        <span>Pt, 14 sie 2026</span>
                      </div>
                      <span className={styles.obsMobileCount}>3 aktywne</span>
                    </div>
                    <div className={styles.obsMobileCards}>
                      <div
                        key={`mob-${calendarPulseKey}`}
                        className={`${styles.obsMobileCard} ${calendarPulseKey > 0 ? styles.obsMobileFlash : ''}`}
                      >
                        <span className={`${styles.obsMobileStripe} ${styles.cDirect}`} />
                        <div>
                          <strong>{movedToDomek2 ? 'Domek #2' : 'Domek #1'} · Anna Nowak</strong>
                          <p>14–17 sie · 4 os. · Strona WWW · Opłacono</p>
                        </div>
                      </div>
                      <div className={styles.obsMobileCard}>
                        <span className={`${styles.obsMobileStripe} ${styles.cBooking}`} />
                        <div>
                          <strong>Domek #3 · Ewa Wiśniewska</strong>
                          <p>13–15 sie · 2 os. · Booking.com</p>
                        </div>
                      </div>
                      <div className={styles.obsMobileCard}>
                        <span className={`${styles.obsMobileStripe} ${styles.cNocowanie}`} />
                        <div>
                          <strong>Apartament · Do posprzątania</strong>
                          <p>Wyjazd 11:00 · Status dla sprzątania</p>
                        </div>
                      </div>
                    </div>
                    <div className={styles.obsMobileNav}>
                      <span className={styles.obsMobileNavActive}>Terminarz</span>
                      <span>Ceny</span>
                      <span className={styles.obsMobileAdd}>+</span>
                      <span>Rezerwacje</span>
                      <span>Więcej</span>
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* ─── TAB 2: REAL FRONTEND-WIDGET (#f5f5f5 / #ffffff / #248e4e + StickySidebar) ─── */}
          {activeTab === 'booking' && (
            <div className={styles.tabGrid}>
              <div className={styles.copyCol}>
                <span className={styles.moduleTag}>Ekran Rezerwacji Gościa</span>
                <h3>Gość sam sprawdza cenę, dobiera dodatki i wpłaca zadatek</h3>
                <p>
                  Formularz wpinamy bezpośrednio na Twoją stronę. Gość wybiera termin, widzi cenę,
                  może dobrać <strong>balię lub śniadanie</strong> i od razu płaci BLIK-iem, kartą,
                  przelewem tradycyjnym lub na miejscu.
                </p>
                <ul className={styles.featureList}>
                  <li><Check size={15} /> Elastyczny zadatek (np. 30% lub stała kwota) albo 100%</li>
                  <li><Check size={15} /> Tradycyjne przelewy z akceptacją jednym kliknięciem</li>
                  <li><Check size={15} /> Kody rabatowe i dane do faktury VAT (z NIP)</li>
                </ul>
                <div className={styles.miniStepSwitch}>
                  {[
                    { n: 1, label: '1. Oferta' },
                    { n: 2, label: '2. Płatność' },
                    { n: 3, label: '3. Potwierdzenie' },
                  ].map((item) => (
                    <button
                      key={item.n}
                      type="button"
                      className={`${styles.tryBtnSmall} ${widgetStep === item.n ? styles.tryBtnSmallActive : ''}`}
                      onClick={() => handleManualStep(item.n)}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className={styles.visualCol}>
                <div className={styles.bbShell}>
                  {/* Real BedBookingHeader */}
                  <div className={styles.bbTopBar}>
                    <div className={styles.bbBrand}>
                      <span className={styles.bbLogo}>W</span>
                      <strong>WILLA WIDOKOWA</strong>
                    </div>
                    <span className={styles.bbLang}>PL</span>
                  </div>
                  <div className={styles.bbSearchBand}>
                    <div className={styles.bbSearchPill}>
                      <span>ZAMELDOWANIE</span>
                      <strong>14 sie 2026</strong>
                    </div>
                    <div className={styles.bbSearchPill}>
                      <span>WYMELDOWANIE</span>
                      <strong>17 sie 2026</strong>
                    </div>
                    <div className={styles.bbSearchPill}>
                      <span>LICZBA OSÓB</span>
                      <strong>2 dorosłych, 2 dzieci</strong>
                    </div>
                  </div>

                  {/* Real Stepper */}
                  <div className={styles.bbBody}>
                    <div className={styles.bbStepper}>
                      <span className={widgetStep === 1 ? styles.bbStepActive : styles.bbStepDone}>
                        <i>1</i> OFERTA
                      </span>
                      <span className={`${styles.bbStepLine} ${widgetStep >= 2 ? styles.bbStepLineDone : ''}`} />
                      <span className={widgetStep === 2 ? styles.bbStepActive : widgetStep === 3 ? styles.bbStepDone : ''}>
                        <i>2</i> DANE I PŁATNOŚĆ
                      </span>
                      <span className={`${styles.bbStepLine} ${widgetStep >= 3 ? styles.bbStepLineDone : ''}`} />
                      <span className={widgetStep === 3 ? styles.bbStepActive : ''}>
                        <i>3</i> POTWIERDZENIE
                      </span>
                    </div>

                    {widgetStep < 3 ? (
                      <div className={styles.bbTwoCol}>
                        {/* Left Main Column with smooth step transition */}
                        <div key={`bb-step-${widgetStep}`} className={`${styles.bbMainCol} ${styles.stepSlideIn}`}>
                          {widgetStep === 1 && (
                            <div className={styles.bbCard}>
                              <div className={styles.bbRoomHead}>
                                <div>
                                  <h4>Domek Widokowy</h4>
                                  <p>Maks. 6 osób · 55 m² · 3 noclegi</p>
                                </div>
                                <strong className={styles.bbRoomPrice}>1 500 PLN</strong>
                              </div>

                              <div className={styles.bbExtras}>
                                <span className={styles.bbSectionLabel}>USŁUGI DODATKOWE</span>
                                <label className={`${styles.bbCheckboxRow} ${addBalia ? styles.bbCheckboxActive : ''}`}>
                                  <input
                                    type="checkbox"
                                    checked={addBalia}
                                    onChange={handleManualAddon(setAddBalia)}
                                  />
                                  <span>Balia ogrodowa na wieczór</span>
                                  <strong>+150 PLN</strong>
                                </label>
                                <label className={`${styles.bbCheckboxRow} ${addBreakfast ? styles.bbCheckboxActive : ''}`}>
                                  <input
                                    type="checkbox"
                                    checked={addBreakfast}
                                    onChange={handleManualAddon(setAddBreakfast)}
                                  />
                                  <span>Kosz śniadaniowy (3 poranki)</span>
                                  <strong>+180 PLN</strong>
                                </label>
                              </div>
                            </div>
                          )}

                          {widgetStep === 2 && (
                            <div className={styles.bbCard}>
                              <span className={styles.bbSectionLabel}>METODA PŁATNOŚCI</span>
                              <div className={styles.bbRadioList}>
                                {[
                                  { id: 'online', label: 'Płatność online (BLIK / Karta / P24)' },
                                  { id: 'bank_transfer', label: 'Przelew tradycyjny' },
                                  { id: 'on_site', label: 'Płatność na miejscu' },
                                ].map((m) => (
                                  <button
                                    key={m.id}
                                    type="button"
                                    onClick={() => {
                                      setAutoDemo(false);
                                      setPayMethod(m.id);
                                      setPriceFlashKey((k) => k + 1);
                                    }}
                                    className={`${styles.bbChoiceBtn} ${payMethod === m.id ? styles.bbChoiceActive : ''}`}
                                  >
                                    <span className={styles.bbRadioDot} />
                                    <span>{m.label}</span>
                                  </button>
                                ))}
                              </div>

                              {payMethod !== 'on_site' && (
                                <div className={styles.bbPaySplit}>
                                  <button
                                    type="button"
                                    onClick={() => {
                                      setAutoDemo(false);
                                      setPaymentOption('deposit');
                                      setPriceFlashKey((k) => k + 1);
                                    }}
                                    className={`${styles.bbSplitBtn} ${paymentOption === 'deposit' ? styles.bbSplitActive : ''}`}
                                  >
                                    Zadatek 30% ({depositPrice.toLocaleString('pl-PL')} PLN)
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => {
                                      setAutoDemo(false);
                                      setPaymentOption('full');
                                      setPriceFlashKey((k) => k + 1);
                                    }}
                                    className={`${styles.bbSplitBtn} ${paymentOption === 'full' ? styles.bbSplitActive : ''}`}
                                  >
                                    Całość ({totalWidgetPrice.toLocaleString('pl-PL')} PLN)
                                  </button>
                                </div>
                              )}
                            </div>
                          )}
                        </div>

                        {/* Right StickySidebar with live tweened total + subtle flash */}
                        <aside className={styles.bbSidebar}>
                          <div className={styles.bbSidebarHead}>
                            Podsumowanie rezerwacji
                          </div>
                          <div className={styles.bbSidebarBody}>
                            <div className={styles.bbSideOffer}>
                              <span>WYBRANA OFERTA</span>
                              <strong>Domek Widokowy</strong>
                            </div>
                            <div className={styles.bbSideMeta}>
                              <div><span>Przyjazd (od 15:00):</span><strong>14.08.2026</strong></div>
                              <div><span>Wyjazd (do 11:00):</span><strong>17.08.2026</strong></div>
                              <div><span>Liczba nocy:</span><strong>3</strong></div>
                              <div><span>Liczba gości:</span><strong>2 dor., 2 dz.</strong></div>
                            </div>
                            <div
                              key={`tot-${priceFlashKey}`}
                              className={`${styles.bbSideTotals} ${priceFlashKey > 0 ? styles.priceRowFlash : ''}`}
                            >
                              <div>
                                <span>Suma całkowita:</span>
                                <strong>{animatedTotal.toLocaleString('pl-PL')} PLN</strong>
                              </div>
                              {widgetStep === 2 && (
                                <div className={styles.bbSideDue}>
                                  <span>Do zapłaty teraz:</span>
                                  <strong>{animatedDueNow.toLocaleString('pl-PL')} PLN</strong>
                                </div>
                              )}
                            </div>
                            <button
                              type="button"
                              className={styles.bbPrimaryBtn}
                              onClick={() => handleManualStep(widgetStep === 1 ? 2 : 3)}
                            >
                              {sidebarCtaLabel()}
                            </button>
                          </div>
                        </aside>
                      </div>
                    ) : (
                      <div key="bb-confirm" className={`${styles.bbConfirmCard} ${styles.stepSlideIn}`}>
                        <span className={styles.confirmCheckWrap}>
                          <CheckCircle2 size={32} color="#248E4E" />
                        </span>
                        <h4>Rezerwacja potwierdzona</h4>
                        <p>
                          Numer rezerwacji: <strong>#BS-8421</strong> · PIN gościa: <strong>4918</strong>
                        </p>
                        <div className={styles.bbConfirmMeta}>
                          <span>Domek Widokowy · 14–17 sie 2026</span>
                          <strong>{totalWidgetPrice.toLocaleString('pl-PL')} PLN</strong>
                        </div>
                        <button
                          type="button"
                          className={styles.tryBtnSmall}
                          onClick={() => handleManualStep(1)}
                        >
                          Wróć do kroku 1
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ─── TAB 3: REAL GUEST CHECK-IN + OBSIDIAN ARRIVALS ─── */}
          {activeTab === 'checkin' && (
            <div className={styles.tabGrid}>
              <div className={styles.copyCol}>
                <span className={styles.moduleTag}>Karta Meldunkowa Online (PL / EN)</span>
                <h3>Meldunek przed przyjazdem i automatyczny kod do drzwi</h3>
                <p>
                  Wysyłasz gościowi link do karty meldunkowej. Po wypełnieniu danych osobowych gość
                  automatycznie widzi kod do skrytki lub zamka oraz hasło Wi-Fi, a w Twoim panelu
                  pojawia się status „Zameldowana”.
                </p>
                <ul className={styles.featureList}>
                  <li><Check size={15} /> Obsługa wielu gości w jednej rezerwacji + dane do faktury VAT</li>
                  <li><Check size={15} /> Wersja polska i angielska dopasowana do języka przeglądarki</li>
                  <li><Check size={15} /> Lista przyjazdów i statusów sprzątania w panelu BroSystems</li>
                </ul>
                <button
                  type="button"
                  className={styles.tryBtn}
                  onClick={() => handleManualCheckin(!checkinCompleted)}
                >
                  <KeyRound size={15} />
                  {checkinCompleted
                    ? 'Pokaż ekran formularza'
                    : 'Zatwierdź kartę i zobacz kod'}
                </button>
              </div>

              <div className={styles.visualCol}>
                <div className={styles.checkinSplit}>
                  {/* Guest mobile view (/guest/checkin/:id) */}
                  <div className={styles.guestCheckinCard}>
                    <div className={styles.guestCheckinBar}>
                      <div>
                        <strong>WILLA WIDOKOWA</strong>
                        <span>Karta meldunkowa · #BS-8421</span>
                      </div>
                      <span className={styles.bbLang}>PL / EN</span>
                    </div>

                    {!checkinCompleted ? (
                      <div key="gc-form" className={`${styles.guestCheckinBody} ${styles.stepSlideIn}`}>
                        <div className={styles.gcField}>
                          <span>Imię i nazwisko</span>
                          <strong>Anna Nowak</strong>
                        </div>
                        <div className={styles.gcField}>
                          <span>Planowana godzina przyjazdu</span>
                          <strong>16:30</strong>
                        </div>
                        <div className={styles.gcField}>
                          <span>Nr rejestracyjny pojazdu</span>
                          <strong>KR 4829A</strong>
                        </div>
                        <button
                          type="button"
                          className={styles.bbPrimaryBtn}
                          onClick={() => handleManualCheckin(true)}
                        >
                          Zatwierdź kartę meldunkową
                        </button>
                      </div>
                    ) : (
                      <div key="gc-unlocked" className={styles.guestCheckinBody}>
                        <div className={`${styles.gcSuccessBanner} ${styles.stagger1}`}>
                          <CheckCircle2 size={16} />
                          <span>Zameldowanie zakończone</span>
                        </div>
                        <div className={`${styles.gcInfoRow} ${styles.stagger2}`}>
                          <KeyRound size={16} />
                          <div>
                            <span>Kod do skrytki / zamka · Domek #1</span>
                            <strong className={styles.monoCode}>4829#</strong>
                          </div>
                        </div>
                        <div className={`${styles.gcInfoRow} ${styles.stagger3}`}>
                          <Wifi size={16} />
                          <div>
                            <span>Sieć Wi-Fi</span>
                            <strong className={styles.monoCode}>Domek_Goscie · Gory2026</strong>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Owner Panel Obsidian Arrivals & Housekeeping (/cm/arrivals) */}
                  <div className={styles.obsArrivalsPanel}>
                    <div className={styles.obsTopBar}>
                      <strong>Przyjazdy · Dziś</strong>
                      <span className={styles.obsSyncText}>14 sie 2026</span>
                    </div>
                    <div className={styles.obsArrivalsList}>
                      <div
                        key={`arr-${checkinPulseKey}`}
                        className={`${styles.obsArrivalItem} ${
                          checkinPulseKey > 0 ? styles.obsArrivalFlash : ''
                        }`}
                      >
                        <div>
                          <strong>Domek #1 · Anna Nowak</strong>
                          <span>16:30 · 4 os. · #BS-8421</span>
                        </div>
                        <span className={checkinCompleted ? styles.obsPillGreen : styles.obsPillAmber}>
                          {checkinCompleted ? 'Zameldowana' : 'Oczekuje'}
                        </span>
                      </div>
                      <div className={styles.obsArrivalItem}>
                        <div>
                          <strong>Sprzątanie · Domek #1</strong>
                          <span>Status pokoju</span>
                        </div>
                        <span className={styles.obsPillGreen}>Posprzątany</span>
                      </div>
                      <div className={styles.obsArrivalItem}>
                        <div>
                          <strong>Faktura VAT (NIP)</strong>
                          <span>Dane z karty meldunkowej</span>
                        </div>
                        <span className={styles.obsPillNeutral}>Zapisane</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ─── TAB 4: REAL OBSIDIAN PRICING CALENDAR + CHANNELS ─── */}
          {activeTab === 'pricing' && (
            <div className={styles.tabGrid}>
              <div className={styles.copyCol}>
                <span className={styles.moduleTag}>Cennik i Portale Rezerwacyjne</span>
                <h3>Jedna zmiana ceny — aktualizacja na stronie i w portalach</h3>
                <p>
                  Ustawiasz stawki sezonowe, weekendowe i odrębne marże per kanał (np. +15% na
                  Booking.com, bazowa cena na swojej stronie). Reguła <strong>Inteligentnych Cen</strong>{' '}
                  może automatycznie podnosić stawkę przy obłożeniu powyżej 80%.
                </p>
                <ul className={styles.featureList}>
                  <li><Check size={15} /> Pełne API (ceny + dostępność): Booking.com, Airbnb, Nocowanie.pl, Expedia</li>
                  <li><Check size={15} /> Dwukierunkowy iCal (dostępność, od 130 zł/msc): Slowhop, AlohaCamp i inne</li>
                  <li><Check size={15} /> Osobne marże per portal, aby strona WWW była zawsze najkorzystniejsza</li>
                </ul>
                <button
                  type="button"
                  className={`${styles.tryBtn} ${dynamicBoostOn ? styles.tryBtnActive : ''}`}
                  onClick={handleManualDynamic}
                >
                  <Zap size={15} />
                  {dynamicBoostOn
                    ? 'Wyłącz regułę +20% (pow. 80%)'
                    : 'Włącz regułę +20% (pow. 80%)'}
                </button>
              </div>

              <div className={styles.visualCol}>
                <div className={styles.obsPricingPanel}>
                  <div className={styles.obsTopBar}>
                    <strong>Cennik · Domek #1</strong>
                    <span className={dynamicBoostOn ? styles.obsPillGreen : styles.obsPillNeutral}>
                      {dynamicBoostOn ? 'Inteligentne Ceny: +20% (≥80%)' : 'Ceny bazowe'}
                    </span>
                  </div>

                  {/* Channel Filter Pills matching PricingCalendarView.tsx */}
                  <div className={styles.obsChannelTabs}>
                    {PRICING_CHANNELS.map((ch) => (
                      <button
                        key={ch.id}
                        type="button"
                        onClick={() => handleManualChannel(ch.id)}
                        className={`${styles.obsChannelBtn} ${selectedChannel === ch.id ? styles.obsChannelActive : ''}`}
                      >
                        {ch.label}
                        {ch.markup > 0 && <em>+{ch.markup}%</em>}
                      </button>
                    ))}
                  </div>

                  <div className={styles.obsRateGrid}>
                    {baseRates.map((item, idx) => {
                      const boosted = dynamicBoostOn && item.occ >= 80;
                      const afterDynamic = boosted ? Math.round(item.base * 1.2) : item.base;
                      const finalPrice = Math.round(afterDynamic * (1 + currentChannel.markup / 100));
                      return (
                        <div
                          key={`${item.day}-${pricingWaveKey}`}
                          style={{ animationDelay: `${idx * 65}ms` }}
                          className={`${styles.obsRateCell} ${boosted ? styles.obsRateBoosted : ''} ${
                            pricingWaveKey > 0 ? styles.obsRateWave : ''
                          }`}
                        >
                          <span className={styles.obsRateDay}>{item.day}</span>
                          <strong className={styles.obsRatePrice}>{finalPrice} zł</strong>
                          <span className={styles.obsRateOcc}>Obł. {item.occ}%</span>
                        </div>
                      );
                    })}
                  </div>

                  <div className={styles.obsChannelFooter}>
                    <div className={styles.obsFooterRow}>
                      <span>Pełne API (ceny i kalendarz):</span>
                      <strong>Booking.com · Airbnb · Nocowanie.pl · Expedia</strong>
                    </div>
                    <div className={styles.obsFooterRow}>
                      <span>2-Way iCal (pakiet od 130 zł/msc):</span>
                      <strong>Slowhop · AlohaCamp · Travelist · Google Calendar</strong>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
