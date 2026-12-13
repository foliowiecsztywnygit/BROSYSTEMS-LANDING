import { useState } from 'react';
import { Check, ArrowRight, Copy, Loader2 } from 'lucide-react';
import SectionSubtitle from './ui/SectionSubtitle';
import styles from './CTA.module.css';

const UNIT_OPTIONS = [
  { id: 'Do 5 pokoi / domków', label: 'Do 5' },
  { id: '6–15 pokoi / domków', label: '6–15' },
  { id: '16–30 jednostek', label: '16–30' },
  { id: 'Powyżej 30 jednostek', label: '30+' },
];

const SCOPE_OPTIONS = [
  {
    id: 'Pakiet Start iCal (130 zł/msc)',
    title: 'Pakiet Start iCal',
    sub: '130 zł/msc · do 5 pokoi',
  },
  {
    id: 'Pełny system + synchronizacja API',
    title: 'Pełny system + API',
    sub: 'Booking, Airbnb, Nocowanie',
  },
  {
    id: 'Nowa strona WWW + system BroSystems',
    title: 'Strona WWW + system',
    sub: 'Kompleksowe wdrożenie',
  },
  {
    id: 'Krótki pokaz systemu na żywo (15 min)',
    title: 'Pokaz systemu (15 min)',
    sub: 'Szybkie demo bez zobowiązań',
  },
];

const CTA = () => {
  const [propertyName, setPropertyName] = useState('');
  const [unitsCount, setUnitsCount] = useState(UNIT_OPTIONS[0].id);
  const [selectedScopes, setSelectedScopes] = useState([SCOPE_OPTIONS[0].id]);
  const [contact, setContact] = useState('');
  const [hp, setHp] = useState('');

  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [emailCopied, setEmailCopied] = useState(false);

  const toggleScope = (scopeId) => {
    setSelectedScopes((prev) => {
      if (prev.includes(scopeId)) {
        return prev.length > 1 ? prev.filter((item) => item !== scopeId) : prev;
      }
      return [...prev, scopeId];
    });
  };

  const buildInquiryText = () => {
    const parts = [
      'Dzień dobry, proszę o kontakt i wycenę BroSystems.',
      propertyName.trim() ? `Obiekt / strona WWW: ${propertyName.trim()}` : null,
      `Wielkość obiektu: ${unitsCount}`,
      `Wybrane opcje: ${selectedScopes.join(', ')}`,
      contact.trim() ? `Kontakt zwrotny: ${contact.trim()}` : null,
    ].filter(Boolean);
    return parts.join('\n');
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText('kontakt@brosystems.pl');
      setEmailCopied(true);
      setTimeout(() => setEmailCopied(false), 2400);
    } catch {
      window.location.href = 'mailto:kontakt@brosystems.pl';
    }
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    if (!contact.trim() || contact.trim().length < 5) {
      setErrorMsg('Podaj numer telefonu lub adres e-mail, żebym wiedział gdzie odpowiedzieć.');
      return;
    }

    setErrorMsg('');
    setSubmitting(true);

    const apiEndpoint = import.meta.env.VITE_CONTACT_API_URL || '/podglad/api/contact-inquiry';

    try {
      const res = await fetch(apiEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          property_name: propertyName.trim(),
          units_count: unitsCount,
          scopes: selectedScopes,
          contact: contact.trim(),
          hp,
        }),
      });

      if (!res.ok) {
        let detail = '';
        try {
          const errJson = await res.json();
          detail = errJson?.detail || '';
        } catch {
          // ignore non-json error
        }
        throw new Error(detail || `HTTP ${res.status}`);
      }

      setSubmitted(true);
    } catch {
      setErrorMsg(
        'Nie udało się połączyć z serwerem formularza — kliknij poniżej, aby wysłać wiadomość od razu na WhatsApp, albo zadzwoń: 600 176 361.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleWhatsApp = () => {
    const url = `https://wa.me/48600176361?text=${encodeURIComponent(buildInquiryText())}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <section id="kontakt" className={`section ${styles.section}`}>
      <div className="container">
        <div className={styles.grid}>
          {/* Left: Clean Stripe-style 1px contact rows — zero generic icon boxes */}
          <div className={styles.leftCol}>
            <SectionSubtitle>Kontakt i bezpłatna wycena</SectionSubtitle>
            <h2 className={`heading-lg ${styles.title}`}>
              Porozmawiajmy konkretnie o Twoim obiekcie
            </h2>
            <p className={styles.desc}>
              Nie każę wypełniać długich ankiet ani umawiać się przez skomplikowane kalendarze.
              Zadzwoń, napisz na WhatsApp albo zostaw krótkie zapytanie obok — przygotuję uczciwą
              wycenę i pokażę BroSystems na żywo w 15 minut.
            </p>

            <div className={styles.contactTable}>
              <a href="tel:+48600176361" className={styles.contactRow}>
                <span className={styles.contactMeta}>TELEFON · 7 DNI W TYG., 8:00–21:00</span>
                <div className={styles.contactValueRow}>
                  <strong>+48 600 176 361</strong>
                  <span className={styles.rowArrow}>Zadzwoń →</span>
                </div>
              </a>

              <a
                href="https://wa.me/48600176361"
                target="_blank"
                rel="noopener noreferrer"
                className={styles.contactRow}
              >
                <span className={styles.contactMeta}>WHATSAPP · NAJSZYBSZA ODPOWIEDŹ</span>
                <div className={styles.contactValueRow}>
                  <strong>Napisz na WhatsApp</strong>
                  <span className={styles.rowArrowGreen}>Otwórz czat →</span>
                </div>
              </a>

              <div className={styles.contactRow}>
                <span className={styles.contactMeta}>E-MAIL · ODPISUJĘ TEGO SAMEGO DNIA</span>
                <div className={styles.contactValueRow}>
                  <strong>kontakt@brosystems.pl</strong>
                  <button
                    type="button"
                    className={styles.copyBtn}
                    onClick={handleCopyEmail}
                  >
                    {emailCopied ? <Check size={13} /> : <Copy size={13} />}
                    <span>{emailCopied ? 'Skopiowano' : 'Kopiuj e-mail'}</span>
                  </button>
                </div>
              </div>
            </div>

            <div className={styles.companyBox}>
              <span className={styles.companyLabel}>DANE FIRMY</span>
              <p>
                <strong>Krzysztof Żebrowski BROSYSTEMS</strong> · NIP 9512661548 · ul. Eugeniusza
                Lokajskiego 20/24, 02-793 Warszawa
              </p>
            </div>
          </div>

          {/* Right: 100% Custom Form (zero native browser selects, real POST submit) */}
          <div className={styles.rightCol}>
            <div className={styles.quoteCard}>
              {submitted ? (
                <div className={styles.successState}>
                  <span className={styles.successBadge}>WYSLANO</span>
                  <h3>Dziękuję! Zapytanie dotarło bezpośrednio do mnie.</h3>
                  <p>
                    Odezwę się pod <strong>{contact}</strong> jeszcze dziś (jestem dostępny 7 dni w
                    tygodniu, 8:00–21:00). Jeśli sprawa jest pilna, śmiało zadzwoń na{' '}
                    <a href="tel:+48600176361">+48 600 176 361</a>.
                  </p>
                  <button
                    type="button"
                    className={styles.resetBtn}
                    onClick={() => {
                      setSubmitted(false);
                      setPropertyName('');
                      setContact('');
                    }}
                  >
                    Wyślij kolejne zapytanie
                  </button>
                </div>
              ) : (
                <form className={styles.formInner} onSubmit={handleFormSubmit} noValidate>
                  <div className={styles.formHeader}>
                    <h3>Szybkie zapytanie o wycenę</h3>
                    <p>Zaznacz kilka opcji i zostaw numer lub e-mail — odpisuję tego samego dnia.</p>
                  </div>

                  {/* Honeypot anti-spam field */}
                  <input
                    type="text"
                    name="company_website_hp"
                    value={hp}
                    onChange={(e) => setHp(e.target.value)}
                    tabIndex={-1}
                    autoComplete="off"
                    className={styles.hpField}
                    aria-hidden="true"
                  />

                  {/* Custom Segmented Control: Liczba pokoi */}
                  <div className={styles.field}>
                    <span className={styles.fieldLabel}>Liczba pokoi / domków / apartamentów</span>
                    <div className={styles.unitsGrid} role="radiogroup" aria-label="Liczba pokoi">
                      {UNIT_OPTIONS.map((opt) => {
                        const active = unitsCount === opt.id;
                        return (
                          <button
                            key={opt.id}
                            type="button"
                            role="radio"
                            aria-checked={active}
                            className={`${styles.unitPill} ${active ? styles.unitPillActive : ''}`}
                            onClick={() => setUnitsCount(opt.id)}
                          >
                            {opt.label}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Custom Multi-Select Option Cards: Czego potrzebujesz? */}
                  <div className={styles.field}>
                    <span className={styles.fieldLabel}>Czego potrzebujesz? (możesz wybrać kilka)</span>
                    <div className={styles.scopeGrid}>
                      {SCOPE_OPTIONS.map((opt) => {
                        const active = selectedScopes.includes(opt.id);
                        return (
                          <button
                            key={opt.id}
                            type="button"
                            aria-pressed={active}
                            className={`${styles.scopeCard} ${active ? styles.scopeCardActive : ''}`}
                            onClick={() => toggleScope(opt.id)}
                          >
                            <span className={`${styles.scopeCheck} ${active ? styles.scopeCheckActive : ''}`}>
                              {active && <Check size={12} strokeWidth={3} />}
                            </span>
                            <span className={styles.scopeText}>
                              <strong>{opt.title}</strong>
                              <span>{opt.sub}</span>
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Text inputs */}
                  <div className={styles.inputsPair}>
                    <div className={styles.field}>
                      <label htmlFor="cta-property" className={styles.fieldLabel}>
                        Nazwa obiektu lub link WWW
                      </label>
                      <input
                        id="cta-property"
                        type="text"
                        placeholder="np. Domki pod Lasem / strona.pl"
                        value={propertyName}
                        onChange={(e) => setPropertyName(e.target.value)}
                      />
                    </div>

                    <div className={styles.field}>
                      <label htmlFor="cta-contact" className={styles.fieldLabel}>
                        Telefon lub e-mail do kontaktu *
                      </label>
                      <input
                        id="cta-contact"
                        type="text"
                        required
                        placeholder="np. 600 000 000 lub jan@obiekt.pl"
                        value={contact}
                        onChange={(e) => {
                          setContact(e.target.value);
                          if (errorMsg) setErrorMsg('');
                        }}
                      />
                    </div>
                  </div>

                  {errorMsg && <p className={styles.errorBanner}>{errorMsg}</p>}

                  <div className={styles.formActions}>
                    <button type="submit" disabled={submitting} className={styles.btnPrimary}>
                      {submitting ? (
                        <>
                          <Loader2 size={16} className={styles.spinner} />
                          <span>Wysyłanie...</span>
                        </>
                      ) : (
                        <>
                          <span>Wyślij zapytanie</span>
                          <ArrowRight size={16} aria-hidden="true" />
                        </>
                      )}
                    </button>
                    <button type="button" onClick={handleWhatsApp} className={styles.btnWhatsapp}>
                      Wyślij przez WhatsApp
                    </button>
                  </div>

                  <p className={styles.assurance}>
                    Bez zobowiązań · Kontakt bezpośredni 7 dni w tygodniu (8:00–21:00)
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTA;
