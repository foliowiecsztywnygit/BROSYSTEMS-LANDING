import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import SectionSubtitle from './ui/SectionSubtitle';
import styles from './LiveSiteDemo.module.css';

const SAMPLE_SITES = [
  { label: 'willaszymkowka.pl', url: 'https://willaszymkowka.pl' },
  { label: 'pieniny-sardynia.pl', url: 'https://pieniny-sardynia.pl' },
];

const LiveSiteDemo = () => {
  const [siteUrl, setSiteUrl] = useState('');
  const [error, setError] = useState('');

  const normalizeInput = (raw) => {
    const cleaned = (raw || '').trim().replace(/\s+/g, '');
    if (!cleaned) return '';
    if (cleaned.startsWith('http://') || cleaned.startsWith('https://')) return cleaned;
    return `https://${cleaned}`;
  };

  const openLivePreview = (rawUrl) => {
    const target = normalizeInput(rawUrl);
    if (!target || !target.includes('.')) {
      setError('Wpisz poprawny adres strony, np. moj-pensjonat.pl');
      return;
    }
    setError('');
    const previewBase = (import.meta.env.VITE_LIVE_PREVIEW_BASE || '/podglad/').replace(/\/+$/, '');
    const previewUrl = `${previewBase}/?url=${encodeURIComponent(target)}`;
    window.open(previewUrl, '_blank', 'noopener,noreferrer');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    openLivePreview(siteUrl);
  };

  return (
    <section id="podglad-strony" className={`section ${styles.section}`}>
      <div className="container">
        <div className={styles.frame}>
          <div className={styles.leftCol}>
            <SectionSubtitle>Podgląd na Twojej obecnej stronie</SectionSubtitle>
            <h2 className={`heading-md ${styles.title}`}>
              Masz już stronę WWW? Zobacz, jak wygląda na niej kalendarz BroSystems
            </h2>
            <p className={styles.desc}>
              Nie musisz wymieniać działającej strony, żeby przyjmować rezerwacje bez prowizji.
              Wklej jej adres — pobiorę układ Twojej strony, dopasuję kolor i nałożę interaktywny
              widżet rezerwacji na żywo.
            </p>
          </div>

          <div className={styles.rightCol}>
            <form className={styles.form} onSubmit={handleSubmit} noValidate>
              <label htmlFor="live-site-url" className={styles.label}>
                ADRES TWOJEJ STRONY WWW
              </label>
              <div className={styles.inputRow}>
                <input
                  id="live-site-url"
                  type="text"
                  inputMode="url"
                  placeholder="np. moj-pensjonat.pl"
                  value={siteUrl}
                  onChange={(e) => {
                    setSiteUrl(e.target.value);
                    if (error) setError('');
                  }}
                />
                <button type="submit" className={styles.submitBtn}>
                  <span>Zobacz podgląd</span>
                  <ArrowRight size={15} aria-hidden="true" />
                </button>
              </div>
              {error && <p className={styles.errorText}>{error}</p>}
            </form>

            <div className={styles.samplesRow}>
              <span>Przykłady:</span>
              {SAMPLE_SITES.map((s) => (
                <button
                  key={s.label}
                  type="button"
                  className={styles.sampleBtn}
                  onClick={() => {
                    setSiteUrl(s.label);
                    openLivePreview(s.url);
                  }}
                >
                  {s.label} →
                </button>
              ))}
            </div>

            <div className={styles.metaGrid}>
              <div>
                <strong>Zachowuje Twój design</strong>
                <span>Twoje zdjęcia, układ i kolor przewodni</span>
              </div>
              <div>
                <strong>Zero zmian na serwerze</strong>
                <span>Bezpieczny podgląd w oddzielnej karcie</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LiveSiteDemo;
