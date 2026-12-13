import { Link } from 'react-router-dom';
import styles from './TopBar.module.css';

const TopBar = () => {
  return (
    <div data-topbar className={styles.topBar}>
      <div className={`container ${styles.container}`}>
        <div className={styles.left}>
          <span className={styles.hours}>
            <span className={styles.statusDot} aria-hidden="true" />
            Kontakt i wdrożenia: 7 dni w tygodniu, 8:00–21:00
          </span>
        </div>
        <div className={styles.info}>
          <Link to="/#kontakt" className={styles.link}>
            kontakt@brosystems.pl
          </Link>
          <span className={styles.divider} aria-hidden="true">/</span>
          <a href="tel:+48600176361" className={`${styles.link} ${styles.phoneLink}`}>
            +48 600 176 361
          </a>
        </div>
      </div>
    </div>
  );
};

export default TopBar;
