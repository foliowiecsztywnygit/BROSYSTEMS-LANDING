import { useState, useMemo } from 'react';
import SectionSubtitle from './ui/SectionSubtitle';
import GooeyButton from './ui/GooeyButton';
import styles from './CommissionCalculator.module.css';

const CommissionCalculator = () => {
  const [bookings, setBookings] = useState(15);
  const [bookingValue, setBookingValue] = useState(1400);
  const [commission, setCommission] = useState(15);
  const [directShare, setDirectShare] = useState(40);

  const { monthlyOtaPaid, yearlyOtaPaid, monthlySaved, yearlySaved } = useMemo(() => {
    const monthlyRevenue = bookings * bookingValue;
    const monthlyOta = monthlyRevenue * (commission / 100);
    const savedPerMonth = monthlyOta * (directShare / 100);
    return {
      monthlyOtaPaid: monthlyOta,
      yearlyOtaPaid: monthlyOta * 12,
      monthlySaved: savedPerMonth,
      yearlySaved: savedPerMonth * 12,
    };
  }, [bookings, bookingValue, commission, directShare]);

  const formatCurrency = (value) =>
    new Intl.NumberFormat('pl-PL', {
      style: 'currency',
      currency: 'PLN',
      maximumFractionDigits: 0,
    }).format(value);

  return (
    <section className={`section ${styles.section}`} id="kalkulator">
      <div className="container">
        <div className={styles.header}>
          <SectionSubtitle>Prosta kalkulacja</SectionSubtitle>
          <h2 className={`heading-lg ${styles.title}`}>
            Policz, ile zostaje u Ciebie, gdy część gości rezerwuje przez własną stronę
          </h2>
          <p className={styles.subtitle}>
            Nie musisz rezygnować z Booking.com ani Airbnb. Wystarczy przenieść część rezerwacji (np. stałych
            gości i osoby szukające Cię w Google) na własny formularz.
          </p>
        </div>

        <div className={styles.calculatorBox}>
          <div className={styles.controlsPanel}>
            <div className={styles.controlGroup}>
              <div className={styles.labelRow}>
                <label htmlFor="bookings">Liczba rezerwacji z portali miesięcznie</label>
                <span className={styles.valueDisplay}>{bookings}</span>
              </div>
              <input
                type="range"
                id="bookings"
                min="3"
                max="120"
                value={bookings}
                onChange={(e) => setBookings(Number(e.target.value))}
                className={styles.rangeSlider}
              />
            </div>

            <div className={styles.controlGroup}>
              <div className={styles.labelRow}>
                <label htmlFor="bookingValue">Średnia wartość jednego pobytu</label>
                <span className={styles.valueDisplay}>{formatCurrency(bookingValue)}</span>
              </div>
              <input
                type="range"
                id="bookingValue"
                min="400"
                max="4000"
                step="100"
                value={bookingValue}
                onChange={(e) => setBookingValue(Number(e.target.value))}
                className={styles.rangeSlider}
              />
            </div>

            <div className={styles.controlGroup}>
              <div className={styles.labelRow}>
                <label htmlFor="commission">Prowizja portalu (Booking / Airbnb)</label>
                <span className={styles.valueDisplay}>{commission}%</span>
              </div>
              <input
                type="range"
                id="commission"
                min="12"
                max="22"
                step="1"
                value={commission}
                onChange={(e) => setCommission(Number(e.target.value))}
                className={styles.rangeSlider}
              />
            </div>

            <div className={styles.controlGroup}>
              <div className={styles.labelRow}>
                <label htmlFor="directShare">Ile % rezerwacji przeniesiesz na własną stronę?</label>
                <span className={styles.valueDisplay}>{directShare}%</span>
              </div>
              <input
                type="range"
                id="directShare"
                min="20"
                max="80"
                step="5"
                value={directShare}
                onChange={(e) => setDirectShare(Number(e.target.value))}
                className={styles.rangeSlider}
              />
            </div>
          </div>

          <div className={styles.resultsPanel}>
            <div className={styles.otaRow}>
              <span>Obecnie oddajesz portalom rocznie:</span>
              <strong>{formatCurrency(yearlyOtaPaid)}</strong>
              <small>({formatCurrency(monthlyOtaPaid)} miesięcznie)</small>
            </div>

            <div className={styles.savingsCard}>
              <span className={styles.savingsLabel}>
                Zostaje w Twojej kieszeni (przy {directShare}% rezerwacji ze strony):
              </span>
              <strong className={styles.savingsBig}>{formatCurrency(yearlySaved)} / rok</strong>
              <p className={styles.savingsSub}>
                To średnio <strong>{formatCurrency(monthlySaved)} miesięcznie</strong> więcej zysku.
                Pakiet Start iCal (130 zł/msc) zwraca się już przy 1 bezpośredniej rezerwacji w miesiącu.
              </p>
            </div>

            <GooeyButton href="/#kontakt" variant="primary" className={styles.ctaFull}>
              Poproś o wycenę dla swojego obiektu
            </GooeyButton>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CommissionCalculator;
