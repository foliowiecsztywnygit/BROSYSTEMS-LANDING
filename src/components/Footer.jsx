import { Link } from 'react-router-dom';
import styles from './Footer.module.css';

const Footer = () => {
  const openCookieSettings = () => {
    window.dispatchEvent(new Event('open-cookie-settings'));
  };

  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.container}`}>
        <div className={styles.topGrid}>
          <div className={styles.brandCol}>
            <Link to="/" className={styles.footerLogoLink} aria-label="BroSystems">
              <img src="/logo.png" alt="BroSystems" className={styles.footerLogo} />
            </Link>
            <p className={styles.brandDesc}>
              System rezerwacji bezpośrednich, terminarz z synchronizacją portali (API i iCal) oraz nowoczesne strony internetowe dla pensjonatów, willi, domków i apartamentów.
            </p>
            <p className={styles.companyLegal}>
              Krzysztof Żebrowski BROSYSTEMS · ul. Eugeniusza Lokajskiego 20/24, 02-793 Warszawa · NIP: 9512661548
            </p>
          </div>

          <div className={styles.linksCol}>
            <h4>System i oferta</h4>
            <ul>
              <li><Link to="/#dzialanie">Jak działa system</Link></li>
              <li><Link to="/#podglad-strony">Podgląd na Twojej stronie</Link></li>
              <li><Link to="/#portfolio">Case Study i realizacje</Link></li>
              <li><Link to="/oferta">Oferta i wycena</Link></li>
              <li><Link to="/strony-dla-pensjonatow">Strony dla pensjonatów</Link></li>
              <li><Link to="/strony-dla-apartamentow">Strony dla apartamentów</Link></li>
              <li><Link to="/blog">Blog dla właścicieli</Link></li>
            </ul>
          </div>

          <div className={styles.linksCol}>
            <h4>Dla klientów</h4>
            <ul>
              <li>
                <a href="https://dashboard.brosystems.pl/cm/" target="_blank" rel="noopener noreferrer">
                  Logowanie do panelu
                </a>
              </li>
              <li><a href="tel:+48600176361">+48 600 176 361 (7 dni, 8:00–21:00)</a></li>
              <li><Link to="/#kontakt">kontakt@brosystems.pl</Link></li>
              <li>
                <a href="https://wa.me/48600176361" target="_blank" rel="noopener noreferrer">
                  WhatsApp
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className={styles.bottomBar}>
          <span>&copy; {new Date().getFullYear()} BroSystems. Wszelkie prawa zastrzeżone.</span>
          <div className={styles.legalLinks}>
            <Link to="/regulamin">Regulamin</Link>
            <span aria-hidden="true">·</span>
            <Link to="/polityka-prywatnosci">Polityka prywatności</Link>
            <span aria-hidden="true">·</span>
            <button type="button" onClick={openCookieSettings} className={styles.cookieBtn}>
              Ustawienia cookies
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
