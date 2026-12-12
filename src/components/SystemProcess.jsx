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
  Sparkles,
  CheckCircle2,
  Zap,
  Globe,
} from 'lucide-react';
import SectionSubtitle from './ui/SectionSubtitle';
import styles from './SystemProcess.module.css';

const TABS = [
  {
    id: 'calendar',
    label: '1. Jeden terminarz',
    shortDesc: 'Wszystkie portale i telefon w jednym grafiku',
    icon: CalendarDays,
  },
  {
    id: 'booking',
    label: '2. Rezerwacja online',
    shortDesc: 'Gość wybiera termin, dodatki i wpłaca zadatek',
    icon: CreditCard,
  },
  {
    id: 'checkin',
    label: '3. Karta meldunkowa',
    shortDesc: 'Bez papierologii — gość dostaje kod i Wi-Fi',
    icon: KeyRound,
  },
  {
    id: 'pricing',
    label: '4. Ceny i 20+ portali',
    shortDesc: 'Inteligentne ceny, API oraz darmowy iCal',
    icon: TrendingUp,
  },
];

export default function SystemProcess() {
  const [activeTab, setActiveTab] = useState('calendar');

  // Tab 1 interactive states (Terminarz)
  const [movedToDomek2, setMovedToDomek2] = useState(false);
  const [calendarDevice, setCalendarDevice] = useState('desktop');

  // Tab 2 interactive states (Guest Widget)
  const [widgetStep, setWidgetStep] = useState(1);
  const [addBalia, setAddBalia] = useState(true);
  const [addBreakfast, setAddBreakfast] = useState(false);
  const [payMethod, setPayMethod] = useState('blik');

  // Tab 3 interactive states (Karta meldunkowa)
  const [checkinCompleted, setCheckinCompleted] = useState(true);

  // Tab 4 interactive states (Dynamic Pricing)
  const [dynamicBoostOn, setDynamicBoostOn] = useState(true);

  const baseStayPrice = 1500;
  const totalWidgetPrice = baseStayPrice + (addBalia ? 150 : 0) + (addBreakfast ? 180 : 0);
  const depositPrice = Math.round(totalWidgetPrice * 0.3);

  const baseRates = [
    { day: 'Cz 13', base: 420, occ: 60 },
    { day: 'Pt 14', base: 520, occ: 85 },
    { day: 'Sb 15', base: 560, occ: 92 },
    { day: 'Nd 16', base: 480, occ: 80 },
    { day: 'Pn 17', base: 390, occ: 45 },
  ];

  return (
    <section className={`section ${styles.section}`} id="dzialanie">
      <div className="container">
        <div className={styles.header}>
          <SectionSubtitle>System BroSystems w praktyce</SectionSubtitle>
          <h2 className={`heading-lg ${styles.heading}`}>
            Kliknij i zobacz, jak system odciąża Cię każdego dnia
          </h2>
          <p className={styles.lead}>
            Zamiast ogólnych obietnic — poniżej pokazujemy prawdziwe ekrany i mechanizmy z naszego
            systemu. Przeklikaj 4 zakładki i sprawdź, jak prosto to działa.
          </p>
        </div>

        {/* 4 Clear Tabs */}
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
                  <Icon size={20} />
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
          {/* ─── TAB 1: GANTT TERMINARZ & PWA ─── */}
          {activeTab === 'calendar' && (
            <div className={styles.tabGrid}>
              <div className={styles.copyCol}>
                <span className={styles.moduleTag}>Terminarz i Aplikacja w Telefonie</span>
                <h3>Jeden czytelny grafik dla wszystkich domków i pokoi</h3>
                <p>
                  Każdy pokój lub domek ma swój wiersz, a kolor paska od razu mówi, skąd przyszedł gość:
                  <strong> zielony</strong> ze strony, <strong>niebieski</strong> z Booking.com,{' '}
                  <strong>czerwony</strong> z Airbnb, <strong>fioletowy</strong> z Nocowanie.pl.
                </p>
                <ul className={styles.featureList}>
                  <li><Check size={16} /> Przenosisz gościa między pokojami jednym przeciągnięciem</li>
                  <li><Check size={16} /> Działa jak aplikacja na telefonie — sprawdzasz grafik w 2 sekundy</li>
                  <li><Check size={16} /> Osobne konta dla recepcji i sprzątania (bez dostępu do finansów)</li>
                </ul>
                <div className={styles.demoActionsRow}>
                  <button
                    type="button"
                    className={styles.tryBtn}
                    onClick={() => setMovedToDomek2((v) => !v)}
                  >
                    <ArrowLeftRight size={16} />
                    {movedToDomek2
                      ? 'Cofnij rezerwację do Domku #1'
                      : 'Wypróbuj: Przenieś gościa do Domku #2'}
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
                  <div className={styles.mockWindow}>
                    <div className={styles.mockWindowBar}>
                      <span className={styles.mockTitle}>Terminarz · Sierpień 2026</span>
                      <span className={styles.mockLivePill}>● Synchronizacja aktywna</span>
                    </div>

                    <div className={styles.legendRow}>
                      <span><i style={{ background: '#16A34A' }} /> Strona WWW</span>
                      <span><i style={{ background: '#2563EB' }} /> Booking.com</span>
                      <span><i style={{ background: '#E11D48' }} /> Airbnb</span>
                      <span><i style={{ background: '#6D28D9' }} /> Nocowanie.pl</span>
                      <span><i style={{ background: '#B45309' }} /> Slowhop</span>
                    </div>

                    <div className={styles.fullGantt}>
                      <div className={styles.fullGanttHead}>
                        <span>Pokój / Domek</span>
                        <span>Cz 13</span>
                        <span>Pt 14</span>
                        <span>Sb 15</span>
                        <span>Nd 16</span>
                        <span>Pn 17</span>
                        <span>Wt 18</span>
                      </div>

                      <div className={styles.fullGanttRow}>
                        <strong>Domek #1</strong>
                        <div className={styles.fullGanttTrack}>
                          {!movedToDomek2 && (
                            <div
                              className={`${styles.diagBar} ${styles.cDirect} ${styles.barBounce}`}
                              style={{ left: '14%', width: '53%' }}
                            >
                              ✓ A. Nowak (4 os.) · 1 800 zł
                            </div>
                          )}
                          <div className={`${styles.diagBar} ${styles.cNocowanie}`} style={{ left: '69%', width: '30%' }}>
                            P. Zieliński
                          </div>
                        </div>
                      </div>

                      <div className={styles.fullGanttRow}>
                        <strong>Domek #2</strong>
                        <div className={styles.fullGanttTrack}>
                          {movedToDomek2 ? (
                            <div
                              className={`${styles.diagBar} ${styles.cDirect} ${styles.barBounce}`}
                              style={{ left: '14%', width: '53%' }}
                            >
                              ✓ A. Nowak · przeniesiono ✓
                            </div>
                          ) : (
                            <div className={styles.dropHint} style={{ left: '14%', width: '53%' }}>
                              Wolny termin
                            </div>
                          )}
                          <div className={`${styles.diagBar} ${styles.cBooking}`} style={{ left: '69%', width: '30%' }}>
                            K. Mazur
                          </div>
                        </div>
                      </div>

                      <div className={styles.fullGanttRow}>
                        <strong>Domek #3</strong>
                        <div className={styles.fullGanttTrack}>
                          <div className={`${styles.diagBar} ${styles.cAirbnb}`} style={{ left: '2%', width: '48%' }}>
                            E. Wiśniewska · Airbnb
                          </div>
                          <div className={`${styles.diagBar} ${styles.cSlowhop}`} style={{ left: '52%', width: '44%' }}>
                            T. Maj · Slowhop
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className={styles.mobilePwaMock}>
                    <div className={styles.pwaHeader}>
                      <strong>BroSystems · Dziś, Pt 14 sie</strong>
                      <span>3 aktywne</span>
                    </div>
                    <div className={styles.pwaCards}>
                      <div className={styles.pwaCard}>
                        <span className={`${styles.pwaStripe} ${styles.cDirect}`} />
                        <div>
                          <strong>{movedToDomek2 ? 'Domek #2' : 'Domek #1'} · Anna Nowak</strong>
                          <p>Przyjazd dziś 15:00 · 4 os. · Opłacono online</p>
                        </div>
                      </div>
                      <div className={styles.pwaCard}>
                        <span className={`${styles.pwaStripe} ${styles.cBooking}`} />
                        <div>
                          <strong>Domek #3 · Ewa Wiśniewska</strong>
                          <p>W trakcie pobytu · Booking.com · 3 noce</p>
                        </div>
                      </div>
                      <div className={styles.pwaCard}>
                        <span className={`${styles.pwaStripe} ${styles.cNocowanie}`} />
                        <div>
                          <strong>Apartament · Do posprzątania</strong>
                          <p>Wyjazd 10:00 · Status dla ekipy sprzątającej</p>
                        </div>
                      </div>
                    </div>
                    <div className={styles.pwaBottomNav}>
                      <span className={styles.pwaNavActive}>Terminarz</span>
                      <span>Ceny</span>
                      <span className={styles.pwaFab}>+</span>
                      <span>Rezerwacje</span>
                      <span>Więcej</span>
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* ─── TAB 2: GUEST DIRECT BOOKING FLOW ─── */}
          {activeTab === 'booking' && (
            <div className={styles.tabGrid}>
              <div className={styles.copyCol}>
                <span className={styles.moduleTag}>Silnik Rezerwacji na Twojej Stronie</span>
                <h3>Gość sam sprawdza cenę, dobiera balię i wpłaca zadatek</h3>
                <p>
                  Koniec z telefonami o 22:00 „czy jest wolne w sierpniu i ile za dobę?”. Gość wybiera
                  termin, widzi dokładną cenę, może dokupić <strong>balię, saunę lub śniadanie</strong> i
                  od razu płaci BLIK-iem, kartą albo wybiera tradycyjny przelew.
                </p>
                <ul className={styles.featureList}>
                  <li><Check size={16} /> Możesz ustawić zadatek (np. 30% lub stałą kwotę) albo 100% z góry</li>
                  <li><Check size={16} /> Obsługa tradycyjnych przelewów z akceptacją jednym kliknięciem</li>
                  <li><Check size={16} /> Kody rabatowe dla powracających gości i opcja faktury VAT (z walidacją NIP)</li>
                </ul>
                <div className={styles.miniStepSwitch}>
                  {[1, 2, 3].map((n) => (
                    <button
                      key={n}
                      type="button"
                      className={`${styles.tryBtnSmall} ${widgetStep === n ? styles.tryBtnSmallActive : ''}`}
                      onClick={() => setWidgetStep(n)}
                    >
                      Krok {n}/3
                    </button>
                  ))}
                </div>
              </div>

              <div className={styles.visualCol}>
                <div className={styles.widgetSimulator}>
                  <div className={styles.widgetSimHead}>
                    <span>Rezerwacja bezpośrednia · 0% prowizji portali</span>
                    <div className={styles.widgetSimSteps}>
                      <span className={widgetStep === 1 ? styles.wsActive : ''}>1. Pobyt</span>
                      <span className={widgetStep === 2 ? styles.wsActive : ''}>2. Płatność</span>
                      <span className={widgetStep === 3 ? styles.wsActive : ''}>3. Gotowe</span>
                    </div>
                  </div>

                  {widgetStep === 1 && (
                    <div className={styles.widgetSimBody}>
                      <div className={styles.wsRoomHeader}>
                        <div>
                          <strong>Domek Widokowy (do 6 osób)</strong>
                          <span>14–17 sierpnia (3 noce) · 2 dorosłych, 2 dzieci</span>
                        </div>
                        <strong className={styles.wsPrice}>1 500 zł</strong>
                      </div>
                      <p className={styles.wsSubLabel}>Dodatki opcjonalne (kliknij, aby przeliczyć):</p>
                      <label className={styles.wsAddon}>
                        <input type="checkbox" checked={addBalia} onChange={(e) => setAddBalia(e.target.checked)} />
                        <span>Balia ogrodowa na wieczór (rezerwacja na godziny)</span>
                        <strong>+150 zł</strong>
                      </label>
                      <label className={styles.wsAddon}>
                        <input type="checkbox" checked={addBreakfast} onChange={(e) => setAddBreakfast(e.target.checked)} />
                        <span>Kosz śniadaniowy regionalny (3 poranki)</span>
                        <strong>+180 zł</strong>
                      </label>
                      <div className={styles.wsFooter}>
                        <div>
                          <span>Razem za pobyt:</span>
                          <strong>{totalWidgetPrice.toLocaleString('pl-PL')} zł</strong>
                        </div>
                        <button type="button" className={styles.wsNextBtn} onClick={() => setWidgetStep(2)}>
                          Przejdź do płatności →
                        </button>
                      </div>
                    </div>
                  )}

                  {widgetStep === 2 && (
                    <div className={styles.widgetSimBody}>
                      <p className={styles.wsSubLabel}>Wybierz sposób opłacenia zadatku (30% = {depositPrice} zł):</p>
                      <div className={styles.wsPayGrid}>
                        {[
                          { id: 'blik', label: 'BLIK / Karta / P24', desc: 'Natychmiastowe potwierdzenie' },
                          { id: 'transfer', label: 'Tradycyjny przelew', desc: 'Blokada na 2 dni robocze' },
                          { id: 'onsite', label: 'Płatność na miejscu', desc: 'Jeśli udostępniasz tę opcję' },
                        ].map((m) => (
                          <button
                            key={m.id}
                            type="button"
                            onClick={() => setPayMethod(m.id)}
                            className={`${styles.wsPayOption} ${payMethod === m.id ? styles.wsPaySelected : ''}`}
                          >
                            <strong>{m.label}</strong>
                            <span>{m.desc}</span>
                          </button>
                        ))}
                      </div>
                      <div className={styles.wsFooter}>
                        <div>
                          <span>Zadatek teraz ({totalWidgetPrice - depositPrice} zł na miejscu):</span>
                          <strong>{depositPrice} zł</strong>
                        </div>
                        <button type="button" className={styles.wsNextBtn} onClick={() => setWidgetStep(3)}>
                          Potwierdź rezerwację →
                        </button>
                      </div>
                    </div>
                  )}

                  {widgetStep === 3 && (
                    <div className={styles.widgetSimSuccess}>
                      <CheckCircle2 size={36} className={styles.wsSuccessIcon} />
                      <h4>Rezerwacja potwierdzona!</h4>
                      <p>Numer rezerwacji: <strong>#BS-8421</strong> · PIN gościa: <strong>4918</strong></p>
                      <div className={styles.wsSuccessSummary}>
                        <span>Kwota całkowita: <strong>{totalWidgetPrice.toLocaleString('pl-PL')} zł</strong></span>
                        <span>E-mail z potwierdzeniem wysłany do gościa i gospodarza ✓</span>
                      </div>
                      <button type="button" className={styles.tryBtnSmall} onClick={() => setWidgetStep(1)}>
                        Przeklikaj od początku
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* ─── TAB 3: ONLINE CHECK-IN & DOOR CODE ─── */}
          {activeTab === 'checkin' && (
            <div className={styles.tabGrid}>
              <div className={styles.copyCol}>
                <span className={styles.moduleTag}>Karta Meldunkowa Online (PL / EN)</span>
                <h3>Gość melduje się przed przyjazdem, a system sam wydaje kod do drzwi</h3>
                <p>
                  Zamiast czekać do 22:00 na spóźnionych gości i przepisywać dane z dowodu na kartce —
                  wysyłasz jednym kliknięciem link do karty meldunkowej. Po wypełnieniu danych gość
                  automatycznie widzi instrukcję dojazdu, kod do skrytki i hasło Wi-Fi.
                </p>
                <ul className={styles.featureList}>
                  <li><Check size={16} /> Obsługa dowolnej liczby gości (rodziny, grupy) + dane do faktury VAT</li>
                  <li><Check size={16} /> Wersja polska i angielska dla gości z zagranicy</li>
                  <li><Check size={16} /> W panelu od razu widzisz status „Zameldowany” oraz listę pokoi do sprzątania</li>
                </ul>
                <button
                  type="button"
                  className={styles.tryBtn}
                  onClick={() => setCheckinCompleted((v) => !v)}
                >
                  <Sparkles size={16} />
                  {checkinCompleted
                    ? 'Pokaż ekran przed zameldowaniem'
                    : 'Symuluj: Gość wysyła kartę meldunkową'}
                </button>
              </div>

              <div className={styles.visualCol}>
                <div className={styles.checkinStage}>
                  <div className={styles.checkinPhone}>
                    <div className={styles.checkinPhoneTop}>
                      <span>Karta meldunkowa · #BS-8421</span>
                      <span>PL / EN</span>
                    </div>
                    {!checkinCompleted ? (
                      <div className={styles.checkinFormPreview}>
                        <div className={styles.fakeInput}><span>Imię i nazwisko</span><strong>Anna Nowak</strong></div>
                        <div className={styles.fakeInput}><span>Planowana godzina przyjazdu</span><strong>16:30</strong></div>
                        <div className={styles.fakeInput}><span>Nr rejestracyjny auta</span><strong>KR 4829A</strong></div>
                        <div className={styles.checkinBtnMock}>Zatwierdź i odbierz kod do drzwi →</div>
                      </div>
                    ) : (
                      <div className={styles.checkinUnlocked}>
                        <div className={styles.unlockedBanner}>
                          <CheckCircle2 size={18} />
                          <span>Zameldowanie zakończone! Witamy w obiekcie</span>
                        </div>
                        <div className={styles.codeBox}>
                          <KeyRound size={18} />
                          <div>
                            <span>Kod do skrytki / zamka (Domek #1)</span>
                            <strong>4 8 2 9 #</strong>
                          </div>
                        </div>
                        <div className={styles.wifiBox}>
                          <Wifi size={18} />
                          <div>
                            <span>Sieć Wi-Fi</span>
                            <strong>Domek_Goscie · Hasło: Gory2026</strong>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>

                  <div className={styles.ownerSideStatus}>
                    <h4>Co widzisz w panelu gospodarza:</h4>
                    <div className={styles.ownerStatusItem}>
                      <span>Przyjazdy dziś · Domek #1</span>
                      <strong className={checkinCompleted ? styles.badgeGreen : styles.badgeAmber}>
                        {checkinCompleted ? 'Zameldowana online ✓' : 'Oczekuje na kartę'}
                      </strong>
                    </div>
                    <div className={styles.ownerStatusItem}>
                      <span>Sprzątanie · Domek #1</span>
                      <strong className={styles.badgeGreen}>Posprzątany ✓</strong>
                    </div>
                    <div className={styles.ownerStatusItem}>
                      <span>Faktura VAT (NIP)</span>
                      <strong>Dane zapisane w rezerwacji</strong>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ─── TAB 4: DYNAMIC PRICING & 20+ PORTALS ─── */}
          {activeTab === 'pricing' && (
            <div className={styles.tabGrid}>
              <div className={styles.copyCol}>
                <span className={styles.moduleTag}>Cennik, Inteligentne Ceny i Integracje</span>
                <h3>Zmieniasz cenę w jednym miejscu — aktualizuje się wszędzie</h3>
                <p>
                  Ustawiasz różne stawki na weekendy, święta i liczbę osób. Możesz też włączyć{' '}
                  <strong>Inteligentne Ceny</strong>: gdy obłożenie przekroczy np. 80%, system sam
                  podnosi cenę pozostałych wolnych pokoi o +20%.
                </p>
                <ul className={styles.featureList}>
                  <li><Check size={16} /> Pełna synchronizacja API (ceny + dostępność): Booking.com, Airbnb, Nocowanie.pl, Expedia</li>
                  <li><Check size={16} /> Dwukierunkowy iCal (dostępność, w pakiecie od 130 zł/msc): Slowhop, AlohaCamp, Travelist, Triverna i inne</li>
                  <li><Check size={16} /> Osobne marże na każdy portal (np. +15% na Booking, niższa cena na Twojej stronie)</li>
                </ul>
                <button
                  type="button"
                  className={`${styles.tryBtn} ${dynamicBoostOn ? styles.tryBtnPurple : ''}`}
                  onClick={() => setDynamicBoostOn((v) => !v)}
                >
                  <Zap size={16} />
                  {dynamicBoostOn
                    ? 'Reguła WŁĄCZONA (Obłożenie ≥ 80% → +20%)'
                    : 'Kliknij: Włącz Inteligentne Ceny (+20% przy 80% obłożenia)'}
                </button>
              </div>

              <div className={styles.visualCol}>
                <div className={styles.pricingSimBox}>
                  <div className={styles.pricingSimHeader}>
                    <span>Cennik · Domek #1 Widokowy</span>
                    <span className={styles.ruleBadge}>
                      {dynamicBoostOn ? '⚡ Auto +20% aktywne' : 'Ceny bazowe'}
                    </span>
                  </div>

                  <div className={styles.rateStrip}>
                    {baseRates.map((item) => {
                      const boosted = dynamicBoostOn && item.occ >= 80;
                      const displayPrice = boosted ? Math.round(item.base * 1.2) : item.base;
                      return (
                        <div key={item.day} className={`${styles.rateCell} ${boosted ? styles.rateCellBoosted : ''}`}>
                          <span className={styles.rateDay}>{item.day}</span>
                          <strong className={styles.rateValue}>{displayPrice} zł</strong>
                          <span className={styles.rateOcc}>Obł. {item.occ}%</span>
                          {boosted && <span className={styles.rateTag}>+20%</span>}
                        </div>
                      );
                    })}
                  </div>

                  <div className={styles.portalDirectory}>
                    <div className={styles.portalDirTitle}>
                      <Globe size={15} />
                      <span>Obsługiwane portale i kanały (20+)</span>
                    </div>
                    <div className={styles.portalTags}>
                      <span className={styles.pTagApi}>Booking.com · API / iCal</span>
                      <span className={styles.pTagApi}>Airbnb · API / iCal</span>
                      <span className={styles.pTagApi}>Nocowanie.pl · API / iCal</span>
                      <span className={styles.pTagApi}>Expedia · API</span>
                      <span className={styles.pTagIcal}>Slowhop · iCal</span>
                      <span className={styles.pTagIcal}>AlohaCamp · iCal</span>
                      <span className={styles.pTagIcal}>Travelist · iCal</span>
                      <span className={styles.pTagIcal}>Triverna · iCal</span>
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
