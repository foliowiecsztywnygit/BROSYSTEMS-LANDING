import { useState } from 'react';
import { Phone, Mail, MessageCircle, Building2, CheckCircle2, Send } from 'lucide-react';
import SectionSubtitle from './ui/SectionSubtitle';
import styles from './CTA.module.css';

const CTA = () => {
  const [propertyName, setPropertyName] = useState('');
  const [unitsCount, setUnitsCount] = useState('do 5 pokoi / domków');
  const [scope, setScope] = useState('Pakiet Start iCal (130 zł/msc)');
  const [phone, setPhone] = useState('');

  const buildInquiryText = () => {
    const parts = [
      'Dzień dobry, proszę o kontakt i wycenę BroSystems.',
      propertyName.trim() ? `Obiekt / miejscowość: ${propertyName.trim()}` : null,
      `Wielkość obiektu: ${unitsCount}`,
      `Interesuje mnie: ${scope}`,
      phone.trim() ? `Telefon zwrotny: ${phone.trim()}` : null,
    ].filter(Boolean);
    return parts.join('\n');
  };

  const handleWhatsAppSubmit = (e) => {
    e.preventDefault();
    const url = `https://wa.me/48600176361?text=${encodeURIComponent(buildInquiryText())}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const handleEmailSubmit = () => {
    const subject = encodeURIComponent(`Zapytanie o wycenę BroSystems${propertyName ? ` — ${propertyName}` : ''}`);
    const body = encodeURIComponent(buildInquiryText());
    window.location.href = `mailto:kontakt@brosystems.pl?subject=${subject}&body=${body}`;
  };

  return (
    <section id="kontakt" className={`section ${styles.section}`}>
      <div className="container">
        <div className={styles.grid}>
          {/* Left: Direct instant contact — zero Calendly friction */}
          <div className={styles.leftCol}>
            <SectionSubtitle>Kontakt i bezpłatna wycena</SectionSubtitle>
            <h2 className={`heading-lg ${styles.title}`}>
              Porozmawiajmy konkretnie o Twoim obiekcie
            </h2>
            <p className={styles.desc}>
              Nie każemy wypełniać długich formularzy ani umawiać się przez skomplikowane kalendarze.
              Zadzwoń, napisz na WhatsApp albo zostaw 3 krótkie informacje obok — przygotujemy uczciwą
              wycenę i pokażemy system na żywo w 15 minut.
            </p>

            <div className={styles.directCards}>
              <a href="tel:+48600176361" className={styles.directCard}>
                <span className={styles.directIcon}>
                  <Phone size={20} />
                </span>
                <div>
                  <span className={styles.directLabel}>Zadzwoń bezpośrednio (pon–pt, 9:00–17:00)</span>
                  <strong>+48 600 176 361</strong>
                </div>
              </a>

              <a
                href="https://wa.me/48600176361"
                target="_blank"
                rel="noopener noreferrer"
                className={styles.directCard}
              >
                <span className={`${styles.directIcon} ${styles.iconGreen}`}>
                  <MessageCircle size={20} />
                </span>
                <div>
                  <span className={styles.directLabel}>Najszybsza odpowiedź — wyślij link do obiektu</span>
                  <strong>Napisz na WhatsApp →</strong>
                </div>
              </a>

              <a href="mailto:kontakt@brosystems.pl" className={styles.directCard}>
                <span className={styles.directIcon}>
                  <Mail size={20} />
                </span>
                <div>
                  <span className={styles.directLabel}>Wiadomość e-mail</span>
                  <strong>kontakt@brosystems.pl</strong>
                </div>
              </a>
            </div>

            <div className={styles.companyBox}>
              <Building2 size={18} aria-hidden="true" />
              <span>
                <strong>Krzysztof Żebrowski BROSYSTEMS</strong> · NIP 9512661548 · ul. Eugeniusza
                Lokajskiego 20/24, 02-793 Warszawa
              </span>
            </div>
          </div>

          {/* Right: 30-second quick quote builder */}
          <div className={styles.rightCol}>
            <form className={styles.quoteCard} onSubmit={handleWhatsAppSubmit}>
              <h3>Szybkie zapytanie o wycenę (30 sekund)</h3>
              <p className={styles.quoteSub}>
                Uzupełnij 3 pola — otworzy się gotowa wiadomość na WhatsApp lub w Twojej poczcie.
              </p>

              <div className={styles.field}>
                <label htmlFor="cta-property">Nazwa obiektu lub miejscowość</label>
                <input
                  id="cta-property"
                  type="text"
                  placeholder="np. Domki pod Lasem, Zakopane"
                  value={propertyName}
                  onChange={(e) => setPropertyName(e.target.value)}
                />
              </div>

              <div className={styles.field}>
                <label htmlFor="cta-units">Liczba pokoi / domków / apartamentów</label>
                <select
                  id="cta-units"
                  value={unitsCount}
                  onChange={(e) => setUnitsCount(e.target.value)}
                >
                  <option value="do 5 pokoi / domków">Do 5 pokoi lub domków</option>
                  <option value="6–15 pokoi / domków">6–15 pokoi lub domków</option>
                  <option value="16–30 pokoi / jednostek">16–30 pokoi / jednostek</option>
                  <option value="powyżej 30 jednostek">Powyżej 30 jednostek</option>
                </select>
              </div>

              <div className={styles.field}>
                <label htmlFor="cta-scope">Czego potrzebujesz?</label>
                <select
                  id="cta-scope"
                  value={scope}
                  onChange={(e) => setScope(e.target.value)}
                >
                  <option value="Pakiet Start iCal (130 zł/msc)">Pakiet Start iCal (130 zł/msc, do 5 pokoi)</option>
                  <option value="Pełny system rezerwacji + Channel Manager API">Pełny system + synchronizacja API</option>
                  <option value="Nowa strona WWW + system rezerwacji">Nowa strona WWW + system BroSystems</option>
                  <option value="Chcę krótki pokaz systemu na żywo">Chcę krótki pokaz systemu (15 min)</option>
                </select>
              </div>

              <div className={styles.field}>
                <label htmlFor="cta-phone">Twój numer telefonu (opcjonalnie)</label>
                <input
                  id="cta-phone"
                  type="tel"
                  placeholder="np. 600 000 000"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                />
              </div>

              <div className={styles.formActions}>
                <button type="submit" className={styles.btnWhatsapp}>
                  <MessageCircle size={18} />
                  Wyślij przez WhatsApp
                </button>
                <button type="button" onClick={handleEmailSubmit} className={styles.btnEmail}>
                  <Send size={16} />
                  Wyślij e-mailem
                </button>
              </div>

              <p className={styles.assurance}>
                <CheckCircle2 size={15} /> Bez zobowiązań · Odpowiadamy zwykle tego samego dnia roboczego
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTA;
