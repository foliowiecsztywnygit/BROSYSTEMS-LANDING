import { useState } from 'react';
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

export default function SystemProcess() {
  const [activeTab, setActiveTab] = useState('calendar');

  // Tab 1: Terminarz (admin-panel/src/pages/cm/calendar)
  const [movedToDomek2, setMovedToDomek2] = useState(false);
  const [calendarDevice, setCalendarDevice] = useState('desktop');

  // Tab 2: Guest Booking Widget (frontend-widget)
  const [widgetStep, setWidgetStep] = useState(1);
  const [addBalia, setAddBalia] = useState(true);
  const [addBreakfast, setAddBreakfast] = useState(false);
  const [payMethod, setPayMethod] = useState('online');
  const [paymentOption, setPaymentOption] = useState('deposit');

  // Tab 3: Guest Check-in (/guest/checkin/:id)
  const [checkinCompleted, setCheckinCompleted] = useState(true);

  // Tab 4: Pricing Calendar (PricingCalendarView)
  const [dynamicBoostOn, setDynamicBoostOn] = useState(true);
  const [selectedChannel, setSelectedChannel] = useState('direct');

  const baseStayPrice = 1500;
  const totalWidgetPrice = baseStayPrice + (addBalia ? 150 : 0) + (addBreakfast ? 180 : 0);
  const depositPrice = Math.round(totalWidgetPrice * 0.3);
  const amountDueNow =
    payMethod === 'on_site' ? 0 : paymentOption === 'deposit' ? depositPrice : totalWidgetPrice;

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

  return (
    <section className={`section ${styles.section}`} id="dzialanie">
      <div className="container">
        <div className={styles.header}>
          <SectionSubtitle>System BroSystems w praktyce</SectionSubtitle>
          <h2 className={`heading-lg ${styles.heading}`}>
            Zobacz prawdziwe ekrany panelu i formularza rezerwacji
          </h2>
          <p className={styles.lead}>
            Poniżej prezentujemy rzeczywisty układ naszego panelu właściciela (Obsidian) oraz
            formularza rezerwacji na stronie obiektu. Przeklikaj 4 moduły i sprawdź, jak to działa.
          </p>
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
                  <li><Check size={15} /> Przenoszenie rezerwacji między pokojami w jednym grafiku</li>
                  <li><Check size={15} /> Aplikacja PWA na telefonie z dolnym paskiem nawigacji</li>
                  <li><Check size={15} /> Osobne uprawnienia dla recepcji i ekipy sprzątającej</li>
                </ul>
                <div className={styles.demoActionsRow}>
                  <button
                    type="button"
                    className={styles.tryBtn}
                    onClick={() => setMovedToDomek2((v) => !v)}
                  >
                    <ArrowLeftRight size={15} />
                    {movedToDomek2 ? 'Cofnij do Domku #1' : 'Przenieś do Domku #2'}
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

                        <div className={styles.obsGanttRow}>
                          <span className={styles.obsRoomCell}>Domek #1</span>
                          <div className={styles.obsTrack}>
                            <div className={styles.obsCellLines}>
                              <span /><span /><span /><span /><span /><span />
                            </div>
                            {!movedToDomek2 && (
                              <div
                                className={`${styles.obsBar} ${styles.cDirect}`}
                                style={{ left: '16.5%', width: '50%' }}
                              >
                                A. Nowak · 1 800 zł
                              </div>
                            )}
                            <div
                              className={`${styles.obsBar} ${styles.cNocowanie}`}
                              style={{ left: '68%', width: '31%' }}
                            >
                              P. Zieliński
                            </div>
                          </div>
                        </div>

                        <div className={styles.obsGanttRow}>
                          <span className={styles.obsRoomCell}>Domek #2</span>
                          <div className={styles.obsTrack}>
                            <div className={styles.obsCellLines}>
                              <span /><span /><span /><span /><span /><span />
                            </div>
                            {movedToDomek2 && (
                              <div
                                className={`${styles.obsBar} ${styles.cDirect}`}
                                style={{ left: '16.5%', width: '50%' }}
                              >
                                A. Nowak · 1 800 zł
                              </div>
                            )}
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
                      <div className={styles.obsMobileCard}>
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
                      onClick={() => setWidgetStep(item.n)}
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
                      <span className={styles.bbStepSep}>&gt;</span>
                      <span className={widgetStep === 2 ? styles.bbStepActive : widgetStep === 3 ? styles.bbStepDone : ''}>
                        <i>2</i> DANE I PŁATNOŚĆ
                      </span>
                      <span className={styles.bbStepSep}>&gt;</span>
                      <span className={widgetStep === 3 ? styles.bbStepActive : ''}>
                        <i>3</i> POTWIERDZENIE
                      </span>
                    </div>

                    {widgetStep < 3 ? (
                      <div className={styles.bbTwoCol}>
                        {/* Left Main Column */}
                        <div className={styles.bbMainCol}>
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
                                <label className={styles.bbCheckboxRow}>
                                  <input
                                    type="checkbox"
                                    checked={addBalia}
                                    onChange={(e) => setAddBalia(e.target.checked)}
                                  />
                                  <span>Balia ogrodowa na wieczór</span>
                                  <strong>+150 PLN</strong>
                                </label>
                                <label className={styles.bbCheckboxRow}>
                                  <input
                                    type="checkbox"
                                    checked={addBreakfast}
                                    onChange={(e) => setAddBreakfast(e.target.checked)}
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
                                    onClick={() => setPayMethod(m.id)}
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
                                    onClick={() => setPaymentOption('deposit')}
                                    className={`${styles.bbSplitBtn} ${paymentOption === 'deposit' ? styles.bbSplitActive : ''}`}
                                  >
                                    Zadatek 30% ({depositPrice.toLocaleString('pl-PL')} PLN)
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => setPaymentOption('full')}
                                    className={`${styles.bbSplitBtn} ${paymentOption === 'full' ? styles.bbSplitActive : ''}`}
                                  >
                                    Całość ({totalWidgetPrice.toLocaleString('pl-PL')} PLN)
                                  </button>
                                </div>
                              )}
                            </div>
                          )}
                        </div>

                        {/* Right StickySidebar (faithful to StickySidebar.tsx) */}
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
                            <div className={styles.bbSideTotals}>
                              <div>
                                <span>Suma całkowita:</span>
                                <strong>{totalWidgetPrice.toLocaleString('pl-PL')} PLN</strong>
                              </div>
                              {widgetStep === 2 && (
                                <div className={styles.bbSideDue}>
                                  <span>Do zapłaty teraz:</span>
                                  <strong>{amountDueNow.toLocaleString('pl-PL')} PLN</strong>
                                </div>
                              )}
                            </div>
                            <button
                              type="button"
                              className={styles.bbPrimaryBtn}
                              onClick={() => setWidgetStep(widgetStep === 1 ? 2 : 3)}
                            >
                              {sidebarCtaLabel()}
                            </button>
                          </div>
                        </aside>
                      </div>
                    ) : (
                      <div className={styles.bbConfirmCard}>
                        <CheckCircle2 size={30} color="#248E4E" />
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
                          onClick={() => setWidgetStep(1)}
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
                  onClick={() => setCheckinCompleted((v) => !v)}
                >
                  <KeyRound size={15} />
                  {checkinCompleted
                    ? 'Pokaż ekran formularza'
                    : 'Pokaż ekran po zameldowaniu'}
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
                      <div className={styles.guestCheckinBody}>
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
                          onClick={() => setCheckinCompleted(true)}
                        >
                          Zatwierdź kartę meldunkową
                        </button>
                      </div>
                    ) : (
                      <div className={styles.guestCheckinBody}>
                        <div className={styles.gcSuccessBanner}>
                          <CheckCircle2 size={16} />
                          <span>Zameldowanie zakończone</span>
                        </div>
                        <div className={styles.gcInfoRow}>
                          <KeyRound size={16} />
                          <div>
                            <span>Kod do skrytki / zamka · Domek #1</span>
                            <strong className={styles.monoCode}>4829#</strong>
                          </div>
                        </div>
                        <div className={styles.gcInfoRow}>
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
                      <div className={styles.obsArrivalItem}>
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
                  onClick={() => setDynamicBoostOn((v) => !v)}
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
                        onClick={() => setSelectedChannel(ch.id)}
                        className={`${styles.obsChannelBtn} ${selectedChannel === ch.id ? styles.obsChannelActive : ''}`}
                      >
                        {ch.label}
                        {ch.markup > 0 && <em>+{ch.markup}%</em>}
                      </button>
                    ))}
                  </div>

                  <div className={styles.obsRateGrid}>
                    {baseRates.map((item) => {
                      const boosted = dynamicBoostOn && item.occ >= 80;
                      const afterDynamic = boosted ? Math.round(item.base * 1.2) : item.base;
                      const finalPrice = Math.round(afterDynamic * (1 + currentChannel.markup / 100));
                      return (
                        <div
                          key={item.day}
                          className={`${styles.obsRateCell} ${boosted ? styles.obsRateBoosted : ''}`}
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
