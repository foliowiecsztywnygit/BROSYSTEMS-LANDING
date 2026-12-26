import { useMemo, useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link, useSearchParams } from 'react-router-dom';
import { Search, ArrowRight, ChevronLeft, ChevronRight, X } from 'lucide-react';
import TopBar from '../components/TopBar';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import GooeyButton from '../components/ui/GooeyButton';
import { getBlogCategories, getBlogPosts } from '../utils/blog';
import Breadcrumbs from '../components/Breadcrumbs';
import styles from './ContentHub.module.css';

const POSTS_PER_PAGE = 12;

const BlogIndex = () => {
  const allPosts = useMemo(() => getBlogPosts(), []);
  const categories = useMemo(() => getBlogCategories(), []);
  const [searchParams, setSearchParams] = useSearchParams();
  const [query, setQuery] = useState('');

  const activeCategory = searchParams.get('kategoria') || 'Wszystkie';
  const rawPage = parseInt(searchParams.get('strona') || '1', 10);
  const currentPage = Number.isNaN(rawPage) || rawPage < 1 ? 1 : rawPage;

  const filteredPosts = useMemo(() => {
    const q = query.trim().toLowerCase();
    return allPosts.filter((post) => {
      const matchesCat = activeCategory === 'Wszystkie' || post.category === activeCategory;
      if (!matchesCat) return false;
      if (!q) return true;
      return (
        post.title.toLowerCase().includes(q) ||
        post.excerpt.toLowerCase().includes(q) ||
        post.category.toLowerCase().includes(q)
      );
    });
  }, [allPosts, activeCategory, query]);

  const totalPages = Math.max(1, Math.ceil(filteredPosts.length / POSTS_PER_PAGE));
  const safePage = Math.min(currentPage, totalPages);
  const visiblePosts = filteredPosts.slice(
    (safePage - 1) * POSTS_PER_PAGE,
    safePage * POSTS_PER_PAGE
  );

  const handleCategoryChange = (cat) => {
    const next = new URLSearchParams();
    if (cat !== 'Wszystkie') next.set('kategoria', cat);
    setSearchParams(next);
  };

  const handlePageChange = (page) => {
    const next = new URLSearchParams(searchParams);
    if (page <= 1) next.delete('strona');
    else next.set('strona', String(page));
    setSearchParams(next);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        '@id': 'https://brosystems.pl/blog#webpage',
        url: 'https://brosystems.pl/blog',
        name: 'Blog dla właścicieli noclegów — rezerwacje bezpośrednie i SEO | BroSystems',
        inLanguage: 'pl-PL',
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Strona Główna', item: 'https://brosystems.pl/' },
          { '@type': 'ListItem', position: 2, name: 'Blog', item: 'https://brosystems.pl/blog' },
        ],
      },
    ],
  };

  const pageNumbers = useMemo(() => {
    const pages = [];
    const start = Math.max(1, safePage - 2);
    const end = Math.min(totalPages, safePage + 2);
    for (let i = start; i <= end; i += 1) pages.push(i);
    return pages;
  }, [safePage, totalPages]);

  return (
    <>
      <Helmet>
        <title>Blog dla właścicieli noclegów — rezerwacje bezpośrednie i SEO | BroSystems</title>
        <meta
          name="description"
          content="Poradniki dla właścicieli pensjonatów, willi, domków i apartamentów w Zakopanem, na Podhalu, w Szczyrku i całej Polsce. Rezerwacje bezpośrednie, SEO i automatyzacja."
        />
        <link rel="canonical" href="https://brosystems.pl/blog" />
        <meta property="og:type" content="website" />
        <meta property="og:title" content="Blog dla właścicieli noclegów — rezerwacje bezpośrednie i SEO | BroSystems" />
        <meta
          property="og:description"
          content="Konkretne poradniki dla pensjonatów, willi, domków i apartamentów: jak zdobywać rezerwacje bezpośrednie bez prowizji OTA."
        />
        <meta property="og:url" content="https://brosystems.pl/blog" />
        <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
      </Helmet>
      <TopBar />
      <Navbar />
      <main className={styles.pageMain}>
        <div className={`container ${styles.pageContainer}`}>
          <Breadcrumbs paths={[{ name: 'Strona Główna', url: '/' }, { name: 'Blog', url: '/blog' }]} />

          <section className={styles.heroSingle}>
            <div className={styles.heroContent}>
              <span className={styles.eyebrow}>Blog ekspercki · {allPosts.length} poradników</span>
              <h1 className={`heading-md ${styles.title}`}>
                Poradniki dla właścicieli pensjonatów, willi, domków i apartamentów
              </h1>
              <p className={styles.intro}>
                Konkretne wskazówki dla obiektów w Zakopanem, na Podhalu, w Szczyrku i całej Polsce: jak odzyskiwać rezerwacje bezpośrednie, jak poprawić widoczność w Google i jak ograniczyć ręczną obsługę gości.
              </p>
              <div className={styles.heroActions}>
                <GooeyButton href="/#kontakt" variant="primary">Bezpłatna konsultacja</GooeyButton>
                <GooeyButton href="/oferta" variant="outline">Zobacz ofertę i cennik</GooeyButton>
              </div>
            </div>
          </section>

          <section className={styles.filterBar} aria-label="Filtrowanie artykułów">
            <div className={styles.searchWrap}>
              <Search size={17} className={styles.searchIcon} aria-hidden="true" />
              <input
                type="text"
                inputMode="search"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  if (safePage !== 1) handlePageChange(1);
                }}
                placeholder="Szukaj poradnika (np. Booking, RODO, Google, zadatek)..."
                className={styles.searchInput}
                aria-label="Szukaj artykułów na blogu"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  className={styles.searchClear}
                  aria-label="Wyczyść wyszukiwanie"
                >
                  <X size={15} />
                </button>
              )}
            </div>

            <div className={styles.categoryTrack} role="tablist" aria-label="Kategorie artykułów">
              <button
                type="button"
                role="tab"
                aria-selected={activeCategory === 'Wszystkie'}
                onClick={() => handleCategoryChange('Wszystkie')}
                className={`${styles.categoryChip} ${activeCategory === 'Wszystkie' ? styles.categoryChipActive : ''}`}
              >
                Wszystkie ({allPosts.length})
              </button>
              {categories.map((cat) => (
                <button
                  key={cat.name}
                  type="button"
                  role="tab"
                  aria-selected={activeCategory === cat.name}
                  onClick={() => handleCategoryChange(cat.name)}
                  className={`${styles.categoryChip} ${activeCategory === cat.name ? styles.categoryChipActive : ''}`}
                >
                  {cat.name} ({cat.count})
                </button>
              ))}
            </div>
          </section>

          {visiblePosts.length === 0 ? (
            <div className={styles.emptyState}>
              <p>Nie znaleziono artykułów pasujących do podanych kryteriów.</p>
              <button
                type="button"
                className={styles.resetBtn}
                onClick={() => {
                  setQuery('');
                  handleCategoryChange('Wszystkie');
                }}
              >
                Pokaż wszystkie artykuły
              </button>
            </div>
          ) : (
            <section className={styles.listingGrid}>
              {visiblePosts.map((post) => (
                <article key={post.slug} className={styles.postCard}>
                  <div className={styles.postCardTop}>
                    {post.category && <span className={styles.categoryBadge}>{post.category}</span>}
                    <div className={styles.postDateMeta}>
                      {post.updatedAt && <span>{post.updatedAt}</span>}
                      {post.readTime && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span>{post.readTime}</span>
                        </>
                      )}
                    </div>
                  </div>
                  <h2 className={styles.postCardTitle}>
                    <Link to={post.path}>{post.title}</Link>
                  </h2>
                  <p className={styles.postCardExcerpt}>{post.excerpt}</p>
                  <div className={styles.postCardFooter}>
                    <Link to={post.path} className={styles.readMoreLink}>
                      Czytaj artykuł
                      <ArrowRight size={15} aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              ))}
            </section>
          )}

          {totalPages > 1 && (
            <nav className={styles.pagination} aria-label="Paginacja bloga">
              <button
                type="button"
                className={styles.pageBtn}
                disabled={safePage <= 1}
                onClick={() => handlePageChange(safePage - 1)}
                aria-label="Poprzednia strona"
              >
                <ChevronLeft size={16} aria-hidden="true" />
                <span>Poprzednia</span>
              </button>

              <div className={styles.pageNumbers}>
                {pageNumbers[0] > 1 && (
                  <>
                    <button type="button" className={styles.pageNumBtn} onClick={() => handlePageChange(1)}>
                      1
                    </button>
                    {pageNumbers[0] > 2 && <span className={styles.pageEllipsis}>…</span>}
                  </>
                )}
                {pageNumbers.map((num) => (
                  <button
                    key={num}
                    type="button"
                    className={`${styles.pageNumBtn} ${num === safePage ? styles.pageNumBtnActive : ''}`}
                    onClick={() => handlePageChange(num)}
                    aria-current={num === safePage ? 'page' : undefined}
                  >
                    {num}
                  </button>
                ))}
                {pageNumbers[pageNumbers.length - 1] < totalPages && (
                  <>
                    {pageNumbers[pageNumbers.length - 1] < totalPages - 1 && (
                      <span className={styles.pageEllipsis}>…</span>
                    )}
                    <button type="button" className={styles.pageNumBtn} onClick={() => handlePageChange(totalPages)}>
                      {totalPages}
                    </button>
                  </>
                )}
              </div>

              <button
                type="button"
                className={styles.pageBtn}
                disabled={safePage >= totalPages}
                onClick={() => handlePageChange(safePage + 1)}
                aria-label="Następna strona"
              >
                <span>Następna</span>
                <ChevronRight size={16} aria-hidden="true" />
              </button>
            </nav>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
};

export default BlogIndex;
