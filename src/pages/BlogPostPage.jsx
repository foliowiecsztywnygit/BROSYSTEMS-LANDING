import { useEffect, useMemo, useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link, useParams } from 'react-router-dom';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import rehypeRaw from 'rehype-raw';
import { Calendar, Clock, List } from 'lucide-react';
import TopBar from '../components/TopBar';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import GooeyButton from '../components/ui/GooeyButton';
import { getBlogPost, getRelatedPosts, loadBlogPostContent } from '../utils/blog';
import NotFound from './NotFound';
import Breadcrumbs from '../components/Breadcrumbs';
import styles from './ContentHub.module.css';

function slugifyHeading(text) {
  return (
    String(text || '')
      .toLowerCase()
      .replace(/ł/g, 'l')
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9\s-]/g, ' ')
      .replace(/[-_]+/g, ' ')
      .trim()
      .replace(/\s+/g, '-')
      .slice(0, 64) || 'sekcja'
  );
}

function extractHeadings(markdown) {
  if (!markdown) return [];
  const list = [];
  const used = new Set();
  for (const line of markdown.split(/\r?\n/)) {
    const m = line.match(/^##\s+(.+?)\s*$/);
    if (!m) continue;
    const text = m[1].replace(/[*_`[\]]/g, '').trim();
    if (!text) continue;
    const base = slugifyHeading(text);
    let id = base;
    let i = 2;
    while (used.has(id)) {
      id = `${base}-${i++}`;
    }
    used.add(id);
    list.push({ id, text });
  }
  return list;
}

function extractPlainText(children) {
  if (typeof children === 'string') return children;
  if (Array.isArray(children)) return children.map(extractPlainText).join('');
  if (children && typeof children === 'object' && children.props?.children) {
    return extractPlainText(children.props.children);
  }
  return '';
}

const BlogPostPage = () => {
  const { slug } = useParams();
  const post = getBlogPost(slug);
  const [content, setContent] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    if (!post) {
      setLoading(false);
      return undefined;
    }

    setLoading(true);
    loadBlogPostContent(slug)
      .then((md) => {
        if (!cancelled) {
          setContent(md || '');
          setLoading(false);
        }
      })
      .catch(() => {
        if (!cancelled) {
          setContent('');
          setLoading(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [slug, post]);

  const relatedPosts = useMemo(
    () => (post ? getRelatedPosts(post.relatedSlugs) : []),
    [post]
  );

  const headings = useMemo(() => extractHeadings(content), [content]);
  const chunks = useMemo(
    () =>
      content
        ? content
            .split(/(?=^##\s)/m)
            .filter((c) => c.trim() !== '')
        : [],
    [content]
  );

  if (!post) {
    return <NotFound />;
  }

  const canonicalUrl = `https://brosystems.pl${post.path}`;
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BlogPosting',
        '@id': `${canonicalUrl}#article`,
        mainEntityOfPage: { '@type': 'WebPage', '@id': canonicalUrl },
        headline: post.title,
        description: post.metaDescription,
        datePublished: post.dateIso,
        dateModified: post.dateIso,
        articleSection: post.category,
        inLanguage: 'pl-PL',
        wordCount: post.wordCount,
        image: 'https://brosystems.pl/mlynowka-screen.webp',
        author: {
          '@type': 'Person',
          name: 'Krzysztof Żebrowski',
          url: 'https://brosystems.pl',
        },
        publisher: {
          '@type': 'Organization',
          '@id': 'https://brosystems.pl/#organization',
          name: 'BroSystems — Krzysztof Żebrowski BROSYSTEMS',
          logo: {
            '@type': 'ImageObject',
            url: 'https://brosystems.pl/logo.png',
          },
        },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Strona Główna', item: 'https://brosystems.pl/' },
          { '@type': 'ListItem', position: 2, name: 'Blog', item: 'https://brosystems.pl/blog' },
          { '@type': 'ListItem', position: 3, name: post.title, item: canonicalUrl },
        ],
      },
    ],
  };

  let headingCursor = 0;

  return (
    <>
      <Helmet>
        <title>{post.metaTitle}</title>
        <meta name="description" content={post.metaDescription} />
        <link rel="canonical" href={canonicalUrl} />
        <meta property="og:type" content="article" />
        <meta property="og:title" content={post.metaTitle} />
        <meta property="og:description" content={post.metaDescription} />
        <meta property="og:url" content={canonicalUrl} />
        <meta property="og:image" content="https://brosystems.pl/mlynowka-screen.webp" />
        {post.dateIso && <meta property="article:published_time" content={post.dateIso} />}
        <meta name="twitter:title" content={post.metaTitle} />
        <meta name="twitter:description" content={post.metaDescription} />
        <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
      </Helmet>
      <TopBar />
      <Navbar />
      <main className={styles.pageMain}>
        <div className={`container ${styles.pageContainer}`}>
          <Breadcrumbs
            paths={[
              { name: 'Strona Główna', url: '/' },
              { name: 'Blog', url: '/blog' },
              { name: post.title, url: post.path },
            ]}
          />

          <header className={styles.articleHero}>
            <div className={styles.articleMetaTop}>
              <span className={styles.categoryBadge}>{post.category}</span>
              <span className={styles.metaChip}>
                <Calendar size={14} aria-hidden="true" />
                {post.updatedAt}
              </span>
              <span className={styles.metaChip}>
                <Clock size={14} aria-hidden="true" />
                {post.readTime}
              </span>
            </div>
            <h1 className={`heading-md ${styles.title}`}>{post.title}</h1>
            <p className={styles.intro}>{post.excerpt}</p>
          </header>

          {headings.length >= 3 && (
            <details className={styles.mobileToc}>
              <summary className={styles.mobileTocSummary}>
                <List size={16} aria-hidden="true" />
                <span>Spis treści ({headings.length} sekcji)</span>
              </summary>
              <ol className={styles.tocList}>
                {headings.map((h) => (
                  <li key={h.id}>
                    <a href={`#${h.id}`}>{h.text}</a>
                  </li>
                ))}
              </ol>
            </details>
          )}

          <section className={styles.gridTwo}>
            <article className={`${styles.contentCol} ${styles.sectionSpacing}`}>
              {loading ? (
                <div className={styles.sectionCard}>
                  <p>Ładowanie artykułu...</p>
                </div>
              ) : (
                chunks.map((chunk, idx) => (
                  <section key={idx} className={styles.sectionCard}>
                    <ReactMarkdown
                      remarkPlugins={[remarkGfm]}
                      rehypePlugins={[rehypeRaw]}
                      components={{
                        h2: ({ children, ...props }) => {
                          const assignedId =
                            headings[headingCursor]?.id || slugifyHeading(extractPlainText(children));
                          headingCursor += 1;
                          return (
                            <h2 id={assignedId} className={styles.anchorHeading} {...props}>
                              {children}
                            </h2>
                          );
                        },
                        table: ({ ...props }) => (
                          <div className={styles.tableWrapper}>
                            <table className={styles.markdownTable} {...props} />
                          </div>
                        ),
                        a: ({ href, children, ...props }) => {
                          const textContent = extractPlainText(children);
                          const normalizedHref =
                            href === '/wdrozenia-hotres'
                              ? '/oferta'
                              : href === '/kontakt'
                                ? '/#kontakt'
                                : href === '/realizacje'
                                  ? '/#portfolio'
                                  : href;

                          const isCta =
                            (normalizedHref === '/oferta' || normalizedHref?.startsWith('/oferta')) &&
                            (textContent.includes('→') ||
                              textContent.toLowerCase().includes('oferta') ||
                              textContent.toLowerCase().includes('działania'));

                          if (isCta) {
                            return (
                              <Link to={normalizedHref} className={styles.blogCta} {...props}>
                                {children}
                              </Link>
                            );
                          }
                          if (normalizedHref?.startsWith('/') || normalizedHref?.startsWith('#')) {
                            return (
                              <Link to={normalizedHref} {...props}>
                                {children}
                              </Link>
                            );
                          }
                          return (
                            <a href={normalizedHref} target="_blank" rel="noopener noreferrer" {...props}>
                              {children}
                            </a>
                          );
                        },
                        p: ({ node, children, ...props }) => {
                          const firstChild = node?.children?.[0];
                          const isAuthor =
                            firstChild?.tagName === 'em' &&
                            typeof firstChild?.children?.[0]?.value === 'string' &&
                            firstChild.children[0].value.startsWith('Autor:');

                          if (isAuthor) {
                            return (
                              <p className={styles.blogAuthor} {...props}>
                                {children}
                              </p>
                            );
                          }
                          return <p {...props}>{children}</p>;
                        },
                      }}
                    >
                      {chunk}
                    </ReactMarkdown>
                  </section>
                ))
              )}
            </article>

            <aside className={styles.asideStack}>
              {headings.length >= 3 && (
                <div className={`${styles.asideCard} ${styles.desktopToc}`}>
                  <h3>Spis treści</h3>
                  <ol className={styles.tocList}>
                    {headings.map((h) => (
                      <li key={h.id}>
                        <a href={`#${h.id}`}>{h.text}</a>
                      </li>
                    ))}
                  </ol>
                </div>
              )}

              <div className={`${styles.asideCard} ${styles.ctaAsideCard}`}>
                <h3>{post.ctaTitle}</h3>
                <p>{post.ctaDescription}</p>
                <div className={styles.asideActions}>
                  <GooeyButton href={post.ctaHref} variant="primary">{post.ctaLabel}</GooeyButton>
                  <GooeyButton href="/#kontakt" variant="outline">Porozmawiajmy</GooeyButton>
                </div>
              </div>

              {relatedPosts.length > 0 && (
                <div className={styles.asideCard}>
                  <h3>Powiązane artykuły</h3>
                  <div className={styles.linkList}>
                    {relatedPosts.map((item) => (
                      <Link key={item.slug} to={item.path} className={styles.linkItem}>
                        <span className={styles.relatedTitle}>{item.title}</span>
                        <span className={styles.relatedMeta}>
                          {item.category} · {item.readTime}
                        </span>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </aside>
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
};

export default BlogPostPage;
