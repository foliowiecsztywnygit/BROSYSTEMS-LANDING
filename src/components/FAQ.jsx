import { useState } from 'react';
import { Plus, Minus } from 'lucide-react';
import SectionSubtitle from './ui/SectionSubtitle';
import styles from './FAQ.module.css';

const faqs = [
  {
    question: 'Czy poradzę sobie z obsługą systemu, jeśli nie znam się na komputerach?',
    answer:
      'Tak. System projektujemy tak, aby codzienna praca zajmowała kilka kliknięć — na komputerze albo w telefonie (jak zwykła aplikacja). Całą wstępną konfigurację pokoi, cenników i połączeń z portalami wykonujemy za Ciebie, a potem spokojnie pokazujemy obsługę krok po kroku.',
  },
  {
    question: 'Czy muszę rezygnować z Booking.com, Airbnb albo Nocowanie.pl?',
    answer:
      'Absolutnie nie. Portale nadal mogą pracować na Twój obiekt i przyprowadzać nowych gości. BroSystems spina wszystkie kalendarze w jeden terminarz: gdy ktoś zarezerwuje przez Twoją stronę, daty blokują się na portalach (przez pełne API albo dwukierunkowy iCal). Stopniowo coraz większa część gości rezerwuje bezpośrednio u Ciebie bez prowizji portali.',
  },
  {
    question: 'Czym różni się pakiet Start iCal (130 zł/msc) od pełnego systemu z API?',
    answer:
      'Pakiet Start iCal za 130 zł/msc jest stworzony dla mniejszych obiektów (do 5 pokoi lub domków): dostajesz własny formularz rezerwacji z płatnością BLIK/przelewem, terminarz, kartę meldunkową oraz dwukierunkową synchronizację dostępności (zajęte/wolne) z Booking, Airbnb, Slowhop, AlohaCamp czy Nocowanie.pl. Pełne API (wyceniane indywidualnie) synchronizuje dodatkowo ceny, minimalną długość pobytu, restrykcje oraz skrzynkę wiadomości w czasie rzeczywistym — idealne powyżej 5 pokoi.',
  },
  {
    question: 'Co z rezerwacjami, które mam już zapisane w zeszycie lub na Bookingu?',
    answer:
      'Nic nie zginie. Przed startem sprzedaży pomagamy zaimportować istniejące rezerwacje z portali oraz wpisać Twoje obecne terminy z zeszytu. Dodatkowo przed włączeniem synchronizacji przechodzimy 4-etapowe sprawdzenie mapowania i cen, żeby uniknąć pomyłek.',
  },
  {
    question: 'Jak działają płatności i co oznacza gwiazdka przy „0% prowizji od rezerwacji*”?',
    answer:
      'Nie pobieramy prowizji od pobytu (w odróżnieniu od 15–18% na portalach pośredniczących). Możesz przyjmować tradycyjne przelewy na swoje konto lub płatności na miejscu z opłatą 0 zł. Jeśli włączysz szybkie płatności online przez Stripe Connect (BLIK, karta, Przelewy24), pobierana jest jedynie 1% opłaty technologicznej oraz standardowa opłata operatora Stripe — szczegóły są jawnie opisane w Regulaminie.',
  },
  {
    question: 'Mam już stronę internetową — czy muszę robić nową, żeby mieć system BroSystems?',
    answer:
      'Nie musisz. Nasz formularz rezerwacji możemy podpiąć pod Twoją obecną stronę (przez przycisk „Rezerwuj” lub wbudowany kalendarz) albo uruchomić pod dedykowanym linkiem. Jeśli jednak obecna strona słabo działa na telefonach i nie generuje zapytań, przygotujemy indywidualną wycenę nowej strony wraz z systemem.',
  },
];

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(0);

  const toggleAccordion = (index) => {
    setOpenIndex((prev) => (prev === index ? -1 : index));
  };

  return (
    <section id="faq" className={`section ${styles.faqSection}`}>
      <div className="container">
        <div className={styles.header}>
          <SectionSubtitle>Najczęstsze pytania</SectionSubtitle>
          <h2 className={`heading-lg ${styles.title}`}>
            Konkretne odpowiedzi przed rozmową
          </h2>
          <p className={styles.lead}>
            Zebraliśmy pytania, które najczęściej zadają nam właściciele pensjonatów, willi i domków.
          </p>
        </div>

        <div className={styles.accordionContainer}>
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={faq.question}
                className={`${styles.accordionItem} ${isOpen ? styles.active : ''}`}
              >
                <button
                  type="button"
                  className={styles.accordionHeader}
                  onClick={() => toggleAccordion(index)}
                  aria-expanded={isOpen}
                >
                  <h3 className={styles.question}>{faq.question}</h3>
                  <span className={styles.icon} aria-hidden="true">
                    {isOpen ? <Minus size={18} /> : <Plus size={18} />}
                  </span>
                </button>
                {isOpen && (
                  <div className={styles.answer}>
                    <p>{faq.answer}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default FAQ;
