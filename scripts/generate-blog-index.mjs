import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import frontMatter from 'front-matter';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');
const BLOG_DIR = path.join(ROOT_DIR, 'src', 'content', 'blog');
const OUT_DIR = path.join(ROOT_DIR, 'src', 'generated');
const OUT_FILE = path.join(OUT_DIR, 'blogIndex.json');

const POLISH_MONTHS_GENITIVE = [
  'stycznia', 'lutego', 'marca', 'kwietnia', 'maja', 'czerwca',
  'lipca', 'sierpnia', 'września', 'października', 'listopada', 'grudnia',
];

const POLISH_MONTHS_MAP = {
  stycznia: 0, lutego: 1, marca: 2, kwietnia: 3, maja: 4, czerwca: 5,
  lipca: 6, sierpnia: 7, września: 8, października: 9, listopada: 10, grudnia: 11,
  styczeń: 0, luty: 1, marzec: 2, kwiecień: 3, maj: 4, czerwiec: 5,
  lipiec: 6, sierpień: 7, wrzesień: 8, październik: 9, listopad: 10, grudzień: 11,
};

const STOP_WORDS = new Set([
  'dla', 'jak', 'czy', 'nie', 'sie', 'oraz', 'przez', 'przy', 'pod', 'nad', 'bez',
  'jest', 'jako', 'ktory', 'ktore', 'ktora', 'twoj', 'twoja', 'twoje', 'warto',
  'mozna', 'przed', 'poza', 'rok', 'roku', '2025', '2026', '2027', 'obiekt',
  'obiektu', 'obiektow', 'noclegowy', 'noclegi', 'nocleg', 'pensjonat', 'pensjonatu',
  'poradnik', 'przewodnik', 'praktyczny', 'krok', 'kroku', 'strona', 'strony',
]);

function pad2(n) {
  return String(n).padStart(2, '0');
}

function isoToPolishDate(isoStr) {
  if (!isoStr) return '';
  const m = String(isoStr).trim().match(/^(\d{4})-(\d{2})-(\d{2})/);
  if (!m) return '';
  const year = Number(m[1]);
  const monthIdx = Number(m[2]) - 1;
  const day = Number(m[3]);
  if (monthIdx < 0 || monthIdx > 11) return '';
  return `${day} ${POLISH_MONTHS_GENITIVE[monthIdx]} ${year}`;
}

function polishDateToIso(dateStr) {
  if (!dateStr) return '';
  const isoMatch = String(dateStr).trim().match(/^(\d{4})-(\d{2})-(\d{2})/);
  if (isoMatch) return `${isoMatch[1]}-${isoMatch[2]}-${isoMatch[3]}`;

  const parts = String(dateStr).trim().split(/\s+/);
  if (parts.length === 3) {
    const day = parseInt(parts[0], 10);
    const monthIdx = POLISH_MONTHS_MAP[parts[1].toLowerCase()];
    const year = parseInt(parts[2], 10);
    if (!Number.isNaN(day) && monthIdx !== undefined && !Number.isNaN(year)) {
      return `${year}-${pad2(monthIdx + 1)}-${pad2(day)}`;
    }
  }
  return '';
}

function estimateReadTime(body) {
  if (!body) return '3 min';
  const words = body.trim().split(/\s+/).filter(Boolean).length;
  const minutes = Math.max(2, Math.ceil(words / 200));
  return `${minutes} min`;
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

function tokenize(text) {
  return new Set(
    normalizePolish(text)
      .split(' ')
      .filter((t) => t.length >= 3 && !STOP_WORDS.has(t))
  );
}

function normalizeCtaHref(href) {
  if (!href) return '/oferta';
  const clean = String(href).trim();
  if (clean === '/wdrozenia-hotres') return '/oferta';
  if (clean === '/kontakt') return '/#kontakt';
  if (clean === '/realizacje') return '/#portfolio';
  return clean;
}

export function buildBlogIndex() {
  const files = fs
    .readdirSync(BLOG_DIR)
    .filter((f) => f.endsWith('.md'))
    .sort();

  const rawPosts = files.map((fileName) => {
    const fullPath = path.join(BLOG_DIR, fileName);
    const raw = fs.readFileSync(fullPath, 'utf8');
    const parsed = frontMatter(raw);
    const a = parsed.attributes || {};
    const body = parsed.body || '';
    const fileSlug = fileName.replace(/\.md$/, '');
    const slug = a.slug || fileSlug;

    const dateIso = polishDateToIso(a.date) || polishDateToIso(a.updatedAt) || '2026-08-12';
    const updatedAt = a.updatedAt || isoToPolishDate(dateIso);
    const excerpt = a.excerpt || a.description || a.metaDescription || '';
    const metaDescription = a.metaDescription || a.description || excerpt;
    const title = a.title || fileSlug.replace(/-/g, ' ');
    const metaTitle = a.metaTitle || `${title} | BroSystems`;
    const category = a.category || 'Rezerwacje i Prowizje';
    const wordCount = body.trim().split(/\s+/).filter(Boolean).length;
    const readTime = a.readTime || estimateReadTime(body);

    return {
      fileName,
      slug,
      path: `/blog/${slug}`,
      title,
      metaTitle,
      metaDescription,
      excerpt,
      category,
      readTime,
      dateIso,
      updatedAt,
      wordCount,
      relatedSlugs: Array.isArray(a.relatedSlugs) ? a.relatedSlugs : [],
      ctaTitle: a.ctaTitle || 'Chcesz zdobywać więcej rezerwacji bezpośrednio?',
      ctaDescription:
        a.ctaDescription ||
        'Sprawdź system rezerwacji BroSystems z synchronizacją Booking.com, Airbnb i Nocowanie.pl bez prowizji.',
      ctaLabel: a.ctaLabel || 'Poznaj ofertę',
      ctaHref: normalizeCtaHref(a.ctaHref),
      _tokens: tokenize(`${title} ${slug} ${category} ${excerpt}`),
    };
  });

  // Sort newest first, stable by slug
  rawPosts.sort((a, b) => {
    if (b.dateIso !== a.dateIso) return b.dateIso.localeCompare(a.dateIso);
    return a.slug.localeCompare(b.slug);
  });

  const slugSet = new Set(rawPosts.map((p) => p.slug));

  // Ensure every post has 4 strong related posts (curated valid slugs first, then auto-matched)
  const finalPosts = rawPosts.map((post) => {
    const validCurated = post.relatedSlugs.filter((s) => s !== post.slug && slugSet.has(s));
    const chosen = new Set(validCurated);

    if (chosen.size < 4) {
      const scored = rawPosts
        .filter((candidate) => candidate.slug !== post.slug && !chosen.has(candidate.slug))
        .map((candidate) => {
          let overlap = 0;
          for (const tok of post._tokens) {
            if (candidate._tokens.has(tok)) overlap += 1;
          }
          const sameCategory = candidate.category === post.category ? 1.5 : 0;
          const lengthBonus = candidate.wordCount >= 800 ? 0.5 : 0;
          return {
            slug: candidate.slug,
            score: overlap * 2 + sameCategory + lengthBonus,
            dateIso: candidate.dateIso,
          };
        })
        .sort((a, b) => b.score - a.score || b.dateIso.localeCompare(a.dateIso));

      for (const item of scored) {
        if (chosen.size >= 4) break;
        chosen.add(item.slug);
      }
    }

    const { _tokens, ...cleanPost } = post;
    void _tokens;
    return {
      ...cleanPost,
      relatedSlugs: Array.from(chosen).slice(0, 4),
    };
  });

  fs.mkdirSync(OUT_DIR, { recursive: true });
  fs.writeFileSync(OUT_FILE, JSON.stringify(finalPosts) + '\n', 'utf8');
  console.log(`[blog-index] Generated ${finalPosts.length} posts -> src/generated/blogIndex.json`);
  return finalPosts;
}

if (process.argv[1] && path.resolve(process.argv[1]) === __filename) {
  buildBlogIndex();
}
