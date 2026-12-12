import { Mail, Phone, Clock } from 'lucide-react';
import styles from './TopBar.module.css';

const TopBar = () => {
  return (
    <div data-topbar className={styles.topBar}>
      <div className={`container ${styles.container}`}>
        <div className={styles.left}>
          <span className={styles.hours}>
            <Clock size={14} aria-hidden="true" />
            Wsparcie i wdrożenia: pon–pt, 9:00–17:00
          </span>
        </div>
        <div className={styles.info}>
          <a href="mailto:kontakt@brosystems.pl" className={styles.link}>
            <Mail size={14} aria-hidden="true" />
            kontakt@brosystems.pl
          </a>
          <span className={styles.divider} aria-hidden="true">|</span>
          <a href="tel:+48600176361" className={`${styles.link} ${styles.phoneLink}`}>
            <Phone size={14} aria-hidden="true" />
            +48 600 176 361
          </a>
        </div>
      </div>
    </div>
  );
};

export default TopBar;
