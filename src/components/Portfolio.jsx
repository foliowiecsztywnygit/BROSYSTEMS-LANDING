import { ExternalLink, Quote, Check, TrendingUp } from 'lucide-react';
import SectionSubtitle from './ui/SectionSubtitle';
import GooeyButton from './ui/GooeyButton';
import styles from './Portfolio.module.css';

const otherProjects = [
  {
    title: 'Willa Bielik',
    location: 'Karpacz, Karkonosze',
    summary: 'Czytelna prezentacja pokoi i prosty kalendarz rezerwacji bezpośrednich dopasowany do telefonów.',
    image: '/willabielik.webp',
    link: 'https://willa-bielik.pl',
  },
  {
    title: 'Dom w Bieszczadach nad Rzeką',
    location: 'Bieszczady',
    summary: 'Klimatyczna strona obiektu nad rzeką z szybką ścieżką wyboru terminu i rezerwacji bez pośredników.',
    image: '/zamek.webp',
    link: 'https://domwbieszczadachnadrzeka.pl',
  },
  {
    title: 'Osada Dzianisz N°54',
    location: 'Dzianisz k. Zakopanego',
    summary: 'Wizytówka kompleksu przestronnych domków 160 m² z jasną prezentacją udogodnień i odległości do atrakcji.',
    image: '/osadadzianiszn54.webp',
    link: 'https://osadadzianiszn54.pl',
  },
  {
    title: 'Cicha Przystań Dzianisz',
    location: 'Dzianisz, Podhale',
    summary: 'Strona dla kompleksu domków z balią i sauną zaprojektowana pod bezpośrednie rezerwacje gości.',
    image: '/cichaprzystandzianisz.webp',
    link: 'https://cichaprzystandzianisz.pl',
  },
  {
    title: 'Tatrzański Wierch',
    location: 'Bańska Wyżna, Podhale',
    summary: 'Kameralna agroturystyka z widokiem na Tatry, spacerem 360° i wygodnym kontaktem z telefonu.',
    image: '/tatrzanski-wierch.webp',
    link: 'https://tatrzanski-wierch.pl',
  },
  {
    title: 'Domki na Zrąbku',
    location: 'Nowe Bystre / Pod Gubałówką',
    summary: 'Przejrzysta strona dla domków z balią ogrodową skracająca drogę od zdjęć do sprawdzenia wolnego terminu.',
    image: '/domkinazrabku.webp',
    link: 'https://domkinazrabku.pl',
  },
];

const Portfolio = () => {
  return (
    <section id="portfolio" className={`section ${styles.section}`}>
      <div className="container">
        <div className={styles.header}>
          <SectionSubtitle>Case Study i Realizacje</SectionSubtitle>
          <h2 className={`heading-lg ${styles.title}`}>
            Konkretne wdrożenia i wyniki obiektów, które już działają
          </h2>
          <p className={styles.lead}>
            Nie pokazujemy pustych obietnic. Zobacz, jak nasz system i strony WWW sprawdzają się
            u właścicieli domków, willi i apartamentów w Polsce oraz za granicą.
          </p>
        </div>

        {/* ── CASE STUDY #1 (TOP): WILLA SZYMKÓWKA ── */}
        <article className={styles.flagshipCard}>
          <div className={styles.flagshipMedia}>
            <span className={styles.secondaryBadge}>
              <TrendingUp size={14} /> Case Study · Zakopane, Dolina Strążyska
            </span>
            <img
              src="/willaszymkowka.webp"
              alt="Strona internetowa Willa Szymkówka w Zakopanem"
              className={styles.flagshipImg}
              loading="lazy"
              width="1200"
              height="960"
            />
          </div>

          <div className={styles.flagshipContent}>
            <h3 className={styles.flagshipTitle}>
              Willa Szymkówka — 5,6 tys. wyświetleń w Google w 2,5 miesiąca bez płatnych reklam
            </h3>

            <p className={styles.flagshipText}>
              Uporządkowaliśmy prezentację pokoi, galerię zdjęć i ścieżkę rezerwacji na telefonie oraz
              zbudowaliśmy fundament pod wyszukiwarkę Google. Już po 2,5 miesiąca od uruchomienia nowa
              strona zaczęła regularnie przyciągać gości szukających noclegu blisko Doliny Strążyskiej — bez
              wydawania budżetu na reklamy płatne.
            </p>

            <ul className={styles.flagshipBullets}>
              <li>
                <Check size={16} />
                Czytelna prezentacja pokoi, standardu i odległości od szlaków Tatrzańskiego Parku Narodowego
              </li>
              <li>
                <Check size={16} />
                Błyskawiczne działanie na telefonach i prostsza ścieżka przejścia do rezerwacji bezpośredniej
              </li>
              <li>
                <Check size={16} />
                Organiczna widoczność w wyszukiwarce Google bez kosztów kampanii reklamowych
              </li>
            </ul>

            <div className={styles.metricsGrid}>
              <div className={styles.metricBox}>
                <strong>5,6 tys.</strong>
                <span>wyświetleń w Google w 2,5 mies.</span>
              </div>
              <div className={styles.metricBox}>
                <strong>182</strong>
                <span>kliknięcia w stronę (0 zł na reklamy)</span>
              </div>
              <div className={styles.metricBox}>
                <strong>2.6</strong>
                <span>średnia pozycja na wybrane frazy</span>
              </div>
            </div>

            <div className={styles.flagshipActions}>
              <GooeyButton href="/#kontakt" variant="primary">
                Chcę podobne wdrożenie
              </GooeyButton>
              <a
                href="https://willaszymkowka.pl"
                target="_blank"
                rel="noopener noreferrer"
                className={styles.externalLink}
              >
                Zobacz stronę na żywo
                <ExternalLink size={15} />
              </a>
            </div>
          </div>
        </article>

        {/* ── CASE STUDY #2 (POD SZYMKÓWKĄ): MŁYNÓWKA (pieniny-sardynia.pl) ── */}
        <article className={styles.secondaryCase}>
          <div className={styles.secondaryContent}>
            <span className={styles.caseBadge}>Case Study · Pieniny &amp; Sardynia</span>
            <h3>
              Młynówka — Domek przy Młynie: pierwsza opłacona rezerwacja za 2 400 zł w niecały miesiąc
            </h3>
            <p>
              Właściciel obiektu w Krościenku nad Dunajcem potrzebował wiarygodnej strony oraz prostego systemu
              rezerwacji bezpośrednich, który połączy sprzedaż domku w Pieninach i apartamentu na Sardynii
              (<em>Il Dolce Tramonto</em>) w jednym panelu — z 4 wersjami językowymi (PL / EN / IT / DE),
              płatnościami online (karta / BLIK) i pełną synchronizacją z Booking.com.
            </p>
            <div className={styles.secondaryMetrics}>
              <div>
                <strong>&lt; 30 dni</strong>
                <span>od startu do 1. rezerwacji WWW</span>
              </div>
              <div>
                <strong>2 400 zł</strong>
                <span>opłacone online z góry przez gościa</span>
              </div>
              <div>
                <strong>~400 zł</strong>
                <span>oszczędności prowizji na 1. pobycie</span>
              </div>
            </div>
            <blockquote className={styles.quoteBox}>
              <Quote size={18} className={styles.quoteIcon} aria-hidden="true" />
              <div>
                <p>„Wpadła pierwsza rezerwacja przez stronę — opłacona z góry, bez prowizji portalu.”</p>
                <footer>— <strong>Właściciel obiektu Młynówka</strong> (pieniny-sardynia.pl)</footer>
              </div>
            </blockquote>
            <a
              href="https://pieniny-sardynia.pl"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.externalLink}
            >
              Odwiedź pieniny-sardynia.pl <ExternalLink size={15} />
            </a>
          </div>
          <div className={styles.secondaryMedia}>
            <img
              src="/mlynowka-screen.webp"
              alt="Strona internetowa Młynówka — Domek przy Młynie (pieniny-sardynia.pl)"
              loading="lazy"
              width="1400"
              height="875"
            />
          </div>
        </article>

        {/* ── CLEAN GRID OF OTHER IMPLEMENTATIONS ── */}
        <div className={styles.gridIntro}>
          <h3>Wybrane pozostałe wdrożenia w branży noclegowej</h3>
        </div>

        <div className={styles.projectsGrid}>
          {otherProjects.map((project) => (
            <article key={project.title} className={styles.projectCard}>
              <div className={styles.projectThumb}>
                <img
                  src={project.image}
                  alt={project.title}
                  loading="lazy"
                  width="1200"
                  height="960"
                />
              </div>
              <div className={styles.projectBody}>
                <span className={styles.projectLocation}>{project.location}</span>
                <h4>{project.title}</h4>
                <p>{project.summary}</p>
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.cardLink}
                >
                  Zobacz stronę <ExternalLink size={14} />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Portfolio;
