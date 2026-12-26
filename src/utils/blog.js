import frontMatter from 'front-matter';
import blogIndex from '../generated/blogIndex.json';

// Lazy-load raw markdown files on demand so all 100+ article bodies are NOT bundled into the main JS chunk
const markdownLoaders = import.meta.glob('/src/content/blog/*.md', {
  query: '?raw',
  import: 'default',
});

const postsBySlug = new Map(blogIndex.map((post) => [post.slug, post]));
const contentCache = new Map();

export function getBlogPosts() {
  return blogIndex;
}

export function getBlogPost(slug) {
  return postsBySlug.get(slug) || null;
}

export function getBlogCategories() {
  const counts = new Map();
  for (const post of blogIndex) {
    const cat = post.category || 'Inne';
    counts.set(cat, (counts.get(cat) || 0) + 1);
  }
  return Array.from(counts.entries())
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name, 'pl'));
}

export async function loadBlogPostContent(slug) {
  if (contentCache.has(slug)) {
    return contentCache.get(slug);
  }

  const meta = postsBySlug.get(slug);
  if (!meta) return null;

  const loaderPath = `/src/content/blog/${meta.fileName}`;
  const loader = markdownLoaders[loaderPath];
  if (!loader) return null;

  const rawModule = await loader();
  const rawContent = typeof rawModule === 'string' ? rawModule : rawModule?.default || '';
  const parsed = frontMatter(rawContent);
  const body = parsed.body || '';
  contentCache.set(slug, body);
  return body;
}

export function getRelatedPosts(relatedSlugs = []) {
  if (!relatedSlugs || !relatedSlugs.length) return [];
  return relatedSlugs.map((slug) => postsBySlug.get(slug)).filter(Boolean);
}
