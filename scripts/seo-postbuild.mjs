import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import frontMatter from 'front-matter';
import { servicePages } from '../src/data/servicePages.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');
const DIST_DIR = path.join(ROOT_DIR, 'dist');
const PUBLIC_DIR = path.join(ROOT_DIR, 'public');
const BLOG_DIR = path.join(ROOT_DIR, 'src', 'content', 'blog');
const BLOG_INDEX_PATH = path.join(ROOT_DIR, 'src', 'generated', 'blogIndex.json');
const SITE_URL = 'https://brosystems.pl';

function escapeHtml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function escapeXml(str) {
  return escapeHtml(str).replace(/'/g, '&apos;');
}

function normalizePolish(text) {
  return String(text || '')
    .toLowerCase()
    .replace(/ł/g, 'l')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9\s-]/g, ' ')
    .replace(/[-_]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function slugifyHeading(text) {
  return normalizePolish(text).replace(/\s+/g, '-').slice(0, 64) || 'sekcja';
}

function inlineMarkdownToHtml(text) {
  let out = escapeHtml(text);
  // Links [label](url)
  out = out.replace(/\[([^\]]+)\]\(([^)]+)\)/g, (_, label, href) => {
    const cleanHref = href.trim();
    const isExternal = /^https?:\/\//i.test(cleanHref) && !cleanHref.startsWith(SITE_URL);
    return isExternal
      ? `<a href="${cleanHref}" target="_blank" rel="noopener noreferrer">${label}</a>`
      : `<a href="${cleanHref}">${label}</a>`;
  });
  // Bold
  out = out.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
  // Italic
  out = out.replace(/(^|[^*])\*([^*]+)\*(?!\*)/g, '$1<em>$2</em>');
  // Inline code
  out = out.replace(/`([^`]+)`/g, '<code>$1</code>');
  return out;
}

function markdownToSemanticHtml(md) {
  const lines = String(md || '').split(/\r?\n/);
  const blocks = [];
  let inUl = false;
  let inOl = false;
  let inTable = false;
  let tableHeaderDone = false;
  let paraLines = [];

  const flushPara = () => {
    if (paraLines.length > 0) {
      blocks.push(`<p>${inlineMarkdownToHtml(paraLines.join(' '))}</p>`);
      paraLines = [];
    }
  };
  const closeLists = () => {
    if (inUl) {
      blocks.push('</ul>');
      inUl = false;
    }
    if (inOl) {
      blocks.push('</ol>');
      inOl = false;
    }
  };
  const closeTable = () => {
    if (inTable) {
      blocks.push('</tbody></table>');
      inTable = false;
      tableHeaderDone = false;
    }
  };

  for (const rawLine of lines) {
    const line = rawLine.trim();
    if (!line) {
      flushPara();
      closeLists();
      closeTable();
      continue;
    }

    if (/^---+$/.test(line)) {
      flushPara();
      closeLists();
      closeTable();
      blocks.push('<hr />');
      continue;
    }

    // Markdown table rows
    if (line.startsWith('|') && line.endsWith('|')) {
      flushPara();
      closeLists();
      const cells = line
        .slice(1, -1)
        .split('|')
        .map((c) => c.trim());
      if (cells.every((c) => /^:?-{2,}:?$/.test(c))) {
        tableHeaderDone = true;
        continue;
      }
      if (!inTable) {
        inTable = true;
        blocks.push('<table><thead><tr>' + cells.map((c) => `<th>${inlineMarkdownToHtml(c)}</th>`).join('') + '</tr></thead><tbody>');
      } else if (tableHeaderDone || blocks[blocks.length - 1]?.includes('</thead><tbody>')) {
        blocks.push('<tr>' + cells.map((c) => `<td>${inlineMarkdownToHtml(c)}</td>`).join('') + '</tr>');
      }
      continue;
    }
    closeTable();

    const hMatch = line.match(/^(#{2,4})\s+(.+)$/);
    if (hMatch) {
      flushPara();
      closeLists();
      const level = hMatch[1].length;
      const text = hMatch[2].trim();
      const id = level === 2 ? ` id="${slugifyHeading(text.replace(/[*_`[\]]/g, ''))}"` : '';
      blocks.push(`<h${level}${id}>${inlineMarkdownToHtml(text)}</h${level}>`);
      continue;
    }

    const ulMatch = line.match(/^[-*]\s+(.+)$/);
    if (ulMatch) {
      flushPara();
      if (inOl) {
        blocks.push('</ol>');
        inOl = false;
      }
      if (!inUl) {
        blocks.push('<ul>');
        inUl = true;
      }
      blocks.push(`<li>${inlineMarkdownToHtml(ulMatch[1])}</li>`);
      continue;
    }

    const olMatch = line.match(/^\d+\.\s+(.+)$/);
    if (olMatch) {
      flushPara();
      if (inUl) {
        blocks.push('</ul>');
        inUl = false;
      }
      if (!inOl) {
        blocks.push('<ol>');
        inOl = true;
      }
      blocks.push(`<li>${inlineMarkdownToHtml(olMatch[1])}</li>`);
      continue;
    }

    const bqMatch = line.match(/^>\s*(.+)$/);
    if (bqMatch) {
      flushPara();
      closeLists();
      blocks.push(`<blockquote><p>${inlineMarkdownToHtml(bqMatch[1])}</p></blockquote>`);
      continue;
    }

    closeLists();
    paraLines.push(line);
  }

  flushPara();
  closeLists();
  closeTable();
  return blocks.join('\n');
}

function buildPageHtml(template, {
  title,
  description,
  canonical,
  ogType = 'website',
  robots = 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
  jsonLd,
  rootHtml,
}) {
  let html = template;

  html = html.replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeHtml(title)}</title>`);
  html = html.replace(
    /<meta name="description" content="[^"]*"\s*\/?>/,
    `<meta name="description" content="${escapeHtml(description)}" />`
  );
  html = html.replace(
    /<meta name="robots" content="[^"]*"\s*\/?>/,
    `<meta name="robots" content="${escapeHtml(robots)}" />`
  );
  html = html.replace(
    /<meta property="og:title" content="[^"]*"\s*\/?>/,
    `<meta property="og:title" content="${escapeHtml(title)}" />`
  );
  html = html.replace(
    /<meta property="og:description" content="[^"]*"\s*\/?>/,
    `<meta property="og:description" content="${escapeHtml(description)}" />`
  );
  html = html.replace(
    /<meta property="og:type" content="[^"]*"\s*\/?>/,
    `<meta property="og:type" content="${escapeHtml(ogType)}" />`
  );
  html = html.replace(
    /<meta property="og:url" content="[^"]*"\s*\/?>/,
    `<meta property="og:url" content="${escapeHtml(canonical)}" />`
  );
  html = html.replace(
    /<meta name="twitter:title" content="[^"]*"\s*\/?>/,
    `<meta name="twitter:title" content="${escapeHtml(title)}" />`
  );
  html = html.replace(
    /<meta name="twitter:description" content="[^"]*"\s*\/?>/,
    `<meta name="twitter:description" content="${escapeHtml(description)}" />`
  );

  // Inject canonical link before </head>
  if (canonical) {
    html = html.replace(
      '</head>',
      `    <link rel="canonical" href="${escapeHtml(canonical)}" />\n  </head>`
    );
  }

  // Replace homepage JSON-LD with route-specific JSON-LD
  if (jsonLd) {
    const ldJsonStr = JSON.stringify(jsonLd, null, 2);
    html = html.replace(
      /<script type="application\/ld\+json">[\s\S]*?<\/script>/,
      `<script type="application/ld+json">\n${ldJsonStr}\n    </script>`
    );
  }

  // Inject prerendered semantic HTML inside #root for instant crawlability (React createRoot replaces cleanly)
  if (rootHtml) {
    html = html.replace(/<noscript>[\s\S]*?<\/noscript>\s*/, '');
    html = html.replace('<div id="root"></div>', `<div id="root">${rootHtml}</div>`);
  }

  return html;
}

function writeFileEnsureDir(filePath, content) {
  fs.mkdirSync(path.dirname(filePath), { recursive: true });
  fs.writeFileSync(filePath, content, 'utf8');
}

function generateSitemap(posts) {
  const latestPostDate = posts[0]?.dateIso || new Date().toISOString().slice(0, 10);
  const todayIso = new Date().toISOString().slice(0, 10);

  const staticUrls = [
    { loc: `${SITE_URL}/`, lastmod: todayIso, changefreq: 'weekly', priority: '1.0' },
    { loc: `${SITE_URL}/oferta`, lastmod: todayIso, changefreq: 'monthly', priority: '0.9' },
    { loc: `${SITE_URL}/strony-dla-pensjonatow`, lastmod: todayIso, changefreq: 'monthly', priority: '0.85' },
    { loc: `${SITE_URL}/strony-dla-apartamentow`, lastmod: todayIso, changefreq: 'monthly', priority: '0.85' },
    { loc: `${SITE_URL}/blog`, lastmod: latestPostDate, changefreq: 'weekly', priority: '0.85' },
    { loc: `${SITE_URL}/demo`, lastmod: todayIso, changefreq: 'monthly', priority: '0.6' },
  ];

  const blogUrls = posts.map((post) => ({
    loc: `${SITE_URL}${post.path}`,
    lastmod: post.dateIso,
    changefreq: 'monthly',
    priority: '0.7',
  }));

  const allUrls = [...staticUrls, ...blogUrls];

  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...allUrls.map(
      (u) =>
        `  <url>\n    <loc>${escapeXml(u.loc)}</loc>\n    <lastmod>${escapeXml(u.lastmod)}</lastmod>\n    <changefreq>${u.changefreq}</changefreq>\n    <priority>${u.priority}</priority>\n  </url>`
    ),
    '</urlset>',
    '',
  ].join('\n');

  writeFileEnsureDir(path.join(DIST_DIR, 'sitemap.xml'), xml);
  writeFileEnsureDir(path.join(PUBLIC_DIR, 'sitemap.xml'), xml);
  console.log(`[seo-postbuild] Generated sitemap.xml with ${allUrls.length} URLs (${blogUrls.length} blog posts).`);
}

function generateRss(posts) {
  const latest = posts.slice(0, 30);
  const itemsXml = latest
    .map((p) => {
      const pubDate = new Date(`${p.dateIso}T09:00:00Z`).toUTCString();
      return [
        '    <item>',
        `      <title>${escapeXml(p.title)}</title>`,
        `      <link>${escapeXml(`${SITE_URL}${p.path}`)}</link>`,
        `      <guid isPermaLink="true">${escapeXml(`${SITE_URL}${p.path}`)}</guid>`,
        `      <pubDate>${pubDate}</pubDate>`,
        `      <category>${escapeXml(p.category)}</category>`,
        `      <description>${escapeXml(p.excerpt || p.metaDescription)}</description>`,
        '    </item>',
      ].join('\n');
    })
    .join('\n');

  const rss = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">',
    '  <channel>',
    '    <title>Blog BroSystems — Rezerwacje bezpośrednie i SEO dla obiektów noclegowych</title>',
    `    <link>${SITE_URL}/blog</link>`,
    `    <atom:link href="${SITE_URL}/rss.xml" rel="self" type="application/rss+xml" />`,
    '    <description>Praktyczne poradniki dla właścicieli pensjonatów, willi, domków i apartamentów o rezerwacjach bezpośrednich, synchronizacji portali i SEO.</description>',
    '    <language>pl-PL</language>',
    itemsXml,
    '  </channel>',
    '</rss>',
    '',
  ].join('\n');

  writeFileEnsureDir(path.join(DIST_DIR, 'rss.xml'), rss);
  writeFileEnsureDir(path.join(PUBLIC_DIR, 'rss.xml'), rss);
  console.log(`[seo-postbuild] Generated rss.xml with ${latest.length} items.`);
}

function run() {
  if (!fs.existsSync(DIST_DIR) || !fs.existsSync(path.join(DIST_DIR, 'index.html'))) {
    throw new Error('dist/index.html not found. Run vite build first.');
  }

  const template = fs.readFileSync(path.join(DIST_DIR, 'index.html'), 'utf8');
  const posts = JSON.parse(fs.readFileSync(BLOG_INDEX_PATH, 'utf8'));
  const postBySlug = new Map(posts.map((p) => [p.slug, p]));

  generateSitemap(posts);
  generateRss(posts);

  const orgRef = {
    '@type': 'Organization',
    '@id': `${SITE_URL}/#organization`,
    name: 'BroSystems — Krzysztof Żebrowski BROSYSTEMS',
    url: SITE_URL,
    logo: {
      '@type': 'ImageObject',
      url: `${SITE_URL}/logo.png`,
    },
  };

  // 1. Prerender /blog -> dist/blog.html
  const blogIndexHtml = buildPageHtml(template, {
    title: 'Blog dla właścicieli noclegów — rezerwacje bezpośrednie i SEO | BroSystems',
    description:
      'Poradniki dla właścicieli pensjonatów, willi, domków i apartamentów w Zakopanem, na Podhalu, w Szczyrku i całej Polsce. Rezerwacje bezpośrednie, SEO i automatyzacja.',
    canonical: `${SITE_URL}/blog`,
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': [
        orgRef,
        {
          '@type': 'CollectionPage',
          '@id': `${SITE_URL}/blog#webpage`,
          url: `${SITE_URL}/blog`,
          name: 'Blog dla właścicieli obiektów noclegowych | BroSystems',
          inLanguage: 'pl-PL',
        },
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Strona Główna', item: `${SITE_URL}/` },
            { '@type': 'ListItem', position: 2, name: 'Blog', item: `${SITE_URL}/blog` },
          ],
        },
      ],
    },
    rootHtml: `<main><header><h1>Poradniki dla właścicieli pensjonatów, willi, domków i apartamentów</h1><p>Praktyczne artykuły o rezerwacjach bezpośrednich, SEO lokalnym i automatyzacji obsługi obiektu noclegowego.</p></header><section><ul>${posts
      .map(
        (p) =>
          `<li><a href="${escapeHtml(p.path)}">${escapeHtml(p.title)}</a> — ${escapeHtml(p.excerpt)}</li>`
      )
      .join('')}</ul></section></main>`,
  });
  writeFileEnsureDir(path.join(DIST_DIR, 'blog.html'), blogIndexHtml);

  // 2. Prerender /oferta -> dist/oferta.html
  const ofertaHtml = buildPageHtml(template, {
    title: 'Oferta i wycena systemu rezerwacji | BroSystems',
    description:
      'Pakiet Start iCal od 130 zł/msc (do 5 pokoi) oraz indywidualna wycena pełnego systemu rezerwacji, Channel Managera API i stron WWW dla obiektów noclegowych.',
    canonical: `${SITE_URL}/oferta`,
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': [
        orgRef,
        {
          '@type': 'WebPage',
          '@id': `${SITE_URL}/oferta#webpage`,
          url: `${SITE_URL}/oferta`,
          name: 'Oferta i wycena systemu rezerwacji | BroSystems',
          inLanguage: 'pl-PL',
        },
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Strona Główna', item: `${SITE_URL}/` },
            { '@type': 'ListItem', position: 2, name: 'Oferta i wycena', item: `${SITE_URL}/oferta` },
          ],
        },
      ],
    },
    rootHtml: `<main><h1>Oferta i wycena systemu rezerwacji BroSystems</h1><p>Pakiet Start z dwukierunkową synchronizacją iCal od 130 zł/msc (do 5 pokoi) oraz indywidualna wycena pełnego systemu rezerwacji, Channel Managera API i dedykowanych stron WWW dla obiektów noclegowych.</p><nav><a href="/">Strona Główna</a> | <a href="/strony-dla-pensjonatow">Strony dla pensjonatów</a> | <a href="/strony-dla-apartamentow">Strony dla apartamentów</a> | <a href="/blog">Blog</a></nav></main>`,
  });
  writeFileEnsureDir(path.join(DIST_DIR, 'oferta.html'), ofertaHtml);

  // 3. Prerender active service pages
  for (const page of servicePages.filter((p) => p.slug !== 'wdrozenia-hotres')) {
    const pageHtml = buildPageHtml(template, {
      title: page.metaTitle,
      description: page.metaDescription,
      canonical: `${SITE_URL}${page.path}`,
      jsonLd: {
        '@context': 'https://schema.org',
        '@graph': [
          orgRef,
          {
            '@type': 'Service',
            name: page.title,
            description: page.metaDescription,
            provider: { '@id': `${SITE_URL}/#organization` },
            areaServed: ['Zakopane', 'Podhale', 'Szczyrk', 'Polska'],
            url: `${SITE_URL}${page.path}`,
          },
          {
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Strona Główna', item: `${SITE_URL}/` },
              { '@type': 'ListItem', position: 2, name: 'Oferta', item: `${SITE_URL}/oferta` },
              { '@type': 'ListItem', position: 3, name: page.title, item: `${SITE_URL}${page.path}` },
            ],
          },
        ],
      },
      rootHtml: `<main><h1>${escapeHtml(page.title)}</h1><p>${escapeHtml(page.intro)}</p><h2>Co wchodzi w zakres wdrożenia</h2><ul>${page.deliverables
        .map((d) => `<li>${escapeHtml(d)}</li>`)
        .join('')}</ul><p><a href="/oferta">Zobacz ofertę</a> · <a href="/blog">Przejdź do bloga</a></p></main>`,
    });
    writeFileEnsureDir(path.join(DIST_DIR, `${page.slug}.html`), pageHtml);
  }

  // 4. Prerender /demo -> dist/demo.html
  const demoHtml = buildPageHtml(template, {
    title: 'Demo systemu rezerwacji | BroSystems',
    description:
      'Zobacz jak działa nowoczesny system rezerwacji dla pensjonatów i apartamentów. 0% prowizji, automatyczne zadatki, synchronizacja z Booking i Airbnb.',
    canonical: `${SITE_URL}/demo`,
    rootHtml: `<main><h1>Demo systemu rezerwacji BroSystems</h1><p>Zobacz jak goście rezerwują pobyt i opłacają zadatek bezpośrednio na Twojej stronie bez prowizji OTA.</p><p><a href="/oferta">Sprawdź ofertę</a></p></main>`,
  });
  writeFileEnsureDir(path.join(DIST_DIR, 'demo.html'), demoHtml);

  // 5. Prerender every blog post -> dist/blog/<slug>.html
  for (const post of posts) {
    const mdRaw = fs.readFileSync(path.join(BLOG_DIR, post.fileName), 'utf8');
    const { body } = frontMatter(mdRaw);
    const bodyHtml = markdownToSemanticHtml(body);
    const related = (post.relatedSlugs || []).map((s) => postBySlug.get(s)).filter(Boolean);
    const postUrl = `${SITE_URL}${post.path}`;

    const postHtml = buildPageHtml(template, {
      title: post.metaTitle,
      description: post.metaDescription,
      canonical: postUrl,
      ogType: 'article',
      jsonLd: {
        '@context': 'https://schema.org',
        '@graph': [
          orgRef,
          {
            '@type': 'BlogPosting',
            '@id': `${postUrl}#article`,
            mainEntityOfPage: { '@type': 'WebPage', '@id': postUrl },
            headline: post.title,
            description: post.metaDescription,
            datePublished: post.dateIso,
            dateModified: post.dateIso,
            articleSection: post.category,
            inLanguage: 'pl-PL',
            wordCount: post.wordCount,
            image: `${SITE_URL}/mlynowka-screen.webp`,
            author: {
              '@type': 'Person',
              name: 'Krzysztof Żebrowski',
              url: SITE_URL,
            },
            publisher: { '@id': `${SITE_URL}/#organization` },
          },
          {
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Strona Główna', item: `${SITE_URL}/` },
              { '@type': 'ListItem', position: 2, name: 'Blog', item: `${SITE_URL}/blog` },
              { '@type': 'ListItem', position: 3, name: post.title, item: postUrl },
            ],
          },
        ],
      },
      rootHtml: `<main><nav aria-label="breadcrumb"><a href="/">Strona Główna</a> / <a href="/blog">Blog</a> / <span>${escapeHtml(post.title)}</span></nav><article><header><p>${escapeHtml(post.category)} · ${escapeHtml(post.updatedAt)} · ${escapeHtml(post.readTime)}</p><h1>${escapeHtml(post.title)}</h1><p>${escapeHtml(post.excerpt)}</p></header>${bodyHtml}<footer><p><a href="${escapeHtml(post.ctaHref)}">${escapeHtml(post.ctaLabel)}</a></p>${
        related.length
          ? `<h3>Powiązane artykuły</h3><ul>${related
              .map((r) => `<li><a href="${escapeHtml(r.path)}">${escapeHtml(r.title)}</a></li>`)
              .join('')}</ul>`
          : ''
      }</footer></article></main>`,
    });

    writeFileEnsureDir(path.join(DIST_DIR, 'blog', `${post.slug}.html`), postHtml);
  }

  // 6. Prerender 404.html with noindex
  const notFoundHtml = buildPageHtml(template, {
    title: 'Strona nie znaleziona (404) | BroSystems',
    description: 'Strona, której szukasz, nie istnieje lub została przeniesiona.',
    canonical: '',
    robots: 'noindex, nofollow',
    rootHtml: '<main><h1>Błąd 404</h1><p>Strona, której szukasz, nie istnieje.</p><p><a href="/">Wróć na stronę główną</a></p></main>',
  });
  writeFileEnsureDir(path.join(DIST_DIR, '404.html'), notFoundHtml);

  console.log(`[seo-postbuild] Prerendered ${posts.length + 5} static HTML routes into dist/.`);
}

run();
