import styles from './Partners.module.css';

const integrations = [
  { name: 'Booking.com', mode: 'API i iCal', color: '#003580' },
  { name: 'Airbnb', mode: 'API i iCal', color: '#E11D48' },
  { name: 'Nocowanie.pl', mode: 'API i iCal', color: '#EA580C' },
  { name: 'Slowhop', mode: '2-way iCal', color: '#B45309' },
  { name: 'AlohaCamp', mode: '2-way iCal', color: '#15803D' },
  { name: 'Expedia', mode: 'Pełne API', color: '#1D4ED8' },
  { name: 'BLIK · P24 · Karty', mode: 'Stripe Connect', color: '#6D28D9' },
];

const Partners = () => {
  return (
    <section className={styles.strip} aria-label="Współpracujące portale i płatności">
      <div className={`container ${styles.container}`}>
        <p className={styles.label}>Współpracujemy z portalami i płatnościami, z których już korzystasz:</p>
        <div className={styles.grid}>
          {integrations.map((item) => (
            <div key={item.name} className={styles.item}>
              <span className={styles.dot} style={{ backgroundColor: item.color }} aria-hidden="true" />
              <strong>{item.name}</strong>
              <span className={styles.mode}>{item.mode}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Partners;
