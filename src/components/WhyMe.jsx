import SectionSubtitle from './ui/SectionSubtitle';
import styles from './WhyMe.module.css';

const WhyMe = () => {
  return (
    <section className={`section ${styles.section}`}>
      <div className="container">
        <div className={styles.header}>
          <SectionSubtitle>Dlaczego właściciele przechodzą na BroSystems</SectionSubtitle>
          <h2 className={`heading-lg ${styles.title}`}>
            Trzy realne problemy, które zabierają najwięcej czasu i marży
          </h2>
        </div>

        {/* Stripe-style 1px architectural grid — real micro-UI components instead of generic Lucide icons */}
        <div className={styles.gridFrame}>
          {/* Row 1: 3 Core Problems with authentic product micro-visuals */}
          <div className={styles.topRow}>
            <article className={styles.cell}>
              <div className={styles.cellIndex}>01 · PO GODZINACH</div>
              <div className={styles.microBox} aria-hidden="true">
                <div className={styles.microNotif}>
                  <span className={styles.microTime}>22:14</span>
                  <div className={styles.microNotifText}>
                    <strong>Rezerwacja #BS-8421</strong>
                    <span>Domek #1 · 14–17 sie · 540 zł BLIK</span>
                  </div>
                  <span className={styles.microTagGreen}>Opłacono</span>
                </div>
              </div>
              <h3>Koniec z telefonami o 22:00 i w niedzielę</h3>
              <p>
                Goście nie muszą już dzwonić z pytaniem „czy jest wolne i ile za dobę?”. Na Twojej
                stronie sami sprawdzają wolne daty, widzą dokładną cenę i wpłacają zadatek online.
              </p>
            </article>

            <article className={styles.cell}>
              <div className={styles.cellIndex}>02 · MARŻA BEZPOŚREDNIA</div>
              <div className={styles.microBox} aria-hidden="true">
                <div className={styles.microCompare}>
                  <div className={styles.microBarRow}>
                    <span>Strona WWW (0%)</span>
                    <strong className={styles.valGreen}>1 800 zł</strong>
                  </div>
                  <div className={styles.barTrack}>
                    <div className={styles.barFillGreen} style={{ width: '100%' }} />
                  </div>
                  <div className={styles.microBarRow}>
                    <span>Portal OTA (-18%)</span>
                    <strong className={styles.valMuted}>1 476 zł</strong>
                  </div>
                  <div className={styles.barTrack}>
                    <div className={styles.barFillMuted} style={{ width: '82%' }} />
                  </div>
                </div>
              </div>
              <h3>Kilka tysięcy złotych prowizji zostaje u Ciebie</h3>
              <p>
                Przy 15–18% prowizji na portalach co szósty gość przyjeżdża w praktyce za darmo.
                Własny formularz BroSystems zatrzymuje całą marżę za pobyt w Twoim obiekcie.
              </p>
            </article>

            <article className={styles.cell}>
              <div className={styles.cellIndex}>03 · JEDEN TERMINARZ</div>
              <div className={styles.microBox} aria-hidden="true">
                <div className={styles.microGantt}>
                  <div className={styles.microGanttRow}>
                    <span>WWW</span>
                    <div className={styles.microTrack}>
                      <i className={styles.mBarGreen} style={{ left: '14%', width: '58%' }} />
                    </div>
                  </div>
                  <div className={styles.microGanttRow}>
                    <span>Booking</span>
                    <div className={styles.microTrack}>
                      <i className={styles.mBarBlue} style={{ left: '4%', width: '44%' }} />
                    </div>
                  </div>
                  <div className={styles.microGanttRow}>
                    <span>Airbnb</span>
                    <div className={styles.microTrack}>
                      <i className={styles.mBarRed} style={{ left: '44%', width: '50%' }} />
                    </div>
                  </div>
                </div>
              </div>
              <h3>Zero ręcznego przepisywania między portalami</h3>
              <p>
                Zeszyt, telefon, Booking, Airbnb i Nocowanie.pl w osobnych miejscach to ryzyko
                pomyłki. Terminarz BroSystems automatycznie blokuje sprzedane daty w pozostałych kanałach.
              </p>
            </article>
          </div>

          {/* Row 2: 3 Concrete Trust Facts (1st person for implementation & direct contact) */}
          <div className={styles.bottomRow}>
            <div className={styles.factCell}>
              <span className={styles.factMeta}>POLSKA FIRMA · NIP 9512661548</span>
              <h4>Autorski system rozwijany pod polskie obiekty</h4>
              <p>
                BroSystems działa produkcyjnie w obiektach na Podhalu, w Pieninach, Karkonoszach
                i Bieszczadach — bez zagranicznych pośredników.
              </p>
            </div>

            <div className={styles.factCell}>
              <span className={styles.factMeta}>WDROŻENIE POD KLUCZ</span>
              <h4>Konfiguruję system i przenoszę rezerwacje za Ciebie</h4>
              <p>
                Nie musisz znać się na informatyce. Wprowadzam pokoje, cenniki, importuję obecne
                rezerwacje i pokazuję obsługę na telefonie.
              </p>
            </div>

            <div className={styles.factCell}>
              <span className={styles.factMeta}>BEZPOŚREDNI KONTAKT · 7 DNI W TYG.</span>
              <h4>Dostępny od rana do wieczora (8:00–21:00)</h4>
              <p>
                Rozmawiasz bezpośrednio z twórcą systemu — także w weekendy, kiedy w obiekcie
                dzieje się najwięcej. Bez infolinii i czekania na ticket.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyMe;
