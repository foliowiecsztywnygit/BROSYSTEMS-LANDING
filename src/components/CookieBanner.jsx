import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import styles from './CookieBanner.module.css';

const CookieBanner = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem('cookieConsent');
    if (!consent) {
      const timer = setTimeout(() => setIsVisible(true), 800);
      return () => clearTimeout(timer);
    }
    return undefined;
  }, []);

  useEffect(() => {
    const handleReopen = () => setIsVisible(true);
    window.addEventListener('open-cookie-settings', handleReopen);
    return () => window.removeEventListener('open-cookie-settings', handleReopen);
  }, []);

  const handleAcceptAll = () => {
    localStorage.setItem(
      'cookieConsent',
      JSON.stringify({ essential: true, analytics: true, marketing: true, date: new Date().toISOString() })
    );
    setIsVisible(false);
  };

  const handleRejectNonEssential = () => {
    localStorage.setItem(
      'cookieConsent',
      JSON.stringify({ essential: true, analytics: false, marketing: false, date: new Date().toISOString() })
    );
    setIsVisible(false);
  };

  if (!isVisible) return null;

  return (
    <div className={styles.bannerWrapper} role="dialog" aria-label="Ustawienia plików cookies">
      <div className={styles.bannerContent}>
        <div className={styles.textSection}>
          <h3>Ustawienia plików cookies</h3>
          <p>
            Używamy niezbędnych plików cookies do prawidłowego działania strony oraz opcjonalnych cookies analitycznych.
            Szczegóły znajdziesz w <Link to="/polityka-prywatnosci" className={styles.link}>Polityce prywatności</Link>.
          </p>
        </div>
        <div className={styles.actionsSection}>
          <button type="button" onClick={handleRejectNonEssential} className={styles.rejectBtn}>
            Tylko niezbędne
          </button>
          <button type="button" onClick={handleAcceptAll} className={styles.acceptBtn}>
            Akceptuję wszystkie
          </button>
        </div>
      </div>
    </div>
  );
};

export default CookieBanner;
