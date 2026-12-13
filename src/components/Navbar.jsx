import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { Phone, LogIn } from 'lucide-react';
import GooeyButton from './ui/GooeyButton';
import styles from './Navbar.module.css';

const BrandMark = () => (
  <span className={styles.brandLockup}>
    <span className={styles.brandIcon} aria-hidden="true">
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="28" height="28" rx="8" fill="#6D28D9" />
        <rect x="6" y="7" width="16" height="14" rx="3" stroke="#FFFFFF" strokeWidth="1.9" />
        <path d="M6 12H22" stroke="#FFFFFF" strokeWidth="1.8" />
        <path d="M10.5 5.5V8.5M17.5 5.5V8.5" stroke="#FFFFFF" strokeWidth="1.9" strokeLinecap="round" />
        <rect x="9.5" y="14.5" width="4.5" height="3.2" rx="1" fill="#A7F3D0" />
        <rect x="15.2" y="14.5" width="3.5" height="3.2" rx="1" fill="#DDD6FE" />
      </svg>
    </span>
    <span className={styles.brandText}>
      Bro<span className={styles.brandAccent}>Systems</span>
    </span>
  </span>
);

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const navRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 16);
      if (menuOpen) setMenuOpen(false);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [menuOpen]);

  useEffect(() => {
    if (!menuOpen) return;
    const handleClickOutside = (e) => {
      if (navRef.current && !navRef.current.contains(e.target)) {
        setMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [menuOpen]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <header
        data-navbar
        ref={navRef}
        className={`${styles.navbar} ${scrolled ? styles.scrolled : ''} ${menuOpen ? styles.menuOpen : ''}`}
      >
        <div className={`container ${styles.navContainer}`}>
          <Link to="/" className={styles.logo} onClick={closeMenu} aria-label="BroSystems — Strona główna">
            <BrandMark />
          </Link>

          <button
            type="button"
            className={`${styles.hamburger} ${menuOpen ? styles.hamburgerActive : ''}`}
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? 'Zamknij menu' : 'Otwórz menu'}
            aria-expanded={menuOpen}
          >
            <span className={styles.hamburgerLine} />
            <span className={styles.hamburgerLine} />
            <span className={styles.hamburgerLine} />
          </button>

          <nav className={`${styles.navLinks} ${menuOpen ? styles.navLinksOpen : ''}`} aria-label="Menu główne">
            <Link to="/#dzialanie" className={styles.navLink} onClick={closeMenu}>Jak to działa</Link>
            <Link to="/#portfolio" className={styles.navLink} onClick={closeMenu}>Case Study</Link>
            <Link to="/#oferta" className={styles.navLink} onClick={closeMenu}>Oferta</Link>
            <Link to="/blog" className={styles.navLink} onClick={closeMenu}>Blog</Link>
            <Link to="/#faq" className={styles.navLink} onClick={closeMenu}>Pytania</Link>

            <div className={styles.navBtnWrapper}>
              <a
                href="https://dashboard.brosystems.pl/cm/"
                target="_blank"
                rel="noopener noreferrer"
                className={styles.loginLink}
                onClick={closeMenu}
              >
                <LogIn size={16} aria-hidden="true" />
                Zaloguj się
              </a>
              <GooeyButton href="/#kontakt" variant="primary" className={styles.navCta} onClick={closeMenu}>
                Bezpłatna wycena
              </GooeyButton>
            </div>
          </nav>
        </div>
      </header>

      <div className={`${styles.overlay} ${menuOpen ? styles.overlayVisible : ''}`} onClick={closeMenu} />

      <div className={`${styles.mobileContactBubble} ${scrolled ? styles.visible : ''}`}>
        <a
          href="https://wa.me/48600176361"
          target="_blank"
          rel="noopener noreferrer"
          className={`${styles.bubbleBtn} ${styles.bubbleWhatsapp}`}
          aria-label="Napisz na WhatsApp"
        >
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 0 0-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z" />
          </svg>
        </a>
        <a href="tel:+48600176361" className={`${styles.bubbleBtn} ${styles.bubblePhone}`} aria-label="Zadzwoń do BroSystems">
          <Phone size={20} />
        </a>
      </div>
    </>
  );
};

export default Navbar;
