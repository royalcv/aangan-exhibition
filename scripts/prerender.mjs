// Writes a fully rendered HTML file for every route, so search engines, AI crawlers and link
// previews (WhatsApp, Facebook, X) see each page's real content, title and social tags without
// running JavaScript. Runs after both Vite builds: `dist/` (browser) and `dist-ssr/` (server renderer).
// Also writes sitemap.xml and llms.txt from the same route list, then checks every page's
// title, description and H1 so problems show up in the build log, not in Search Console.
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const dist = join(root, 'dist');
const ssrDir = join(root, 'dist-ssr');

const template = await readFile(join(dist, 'index.html'), 'utf8');
if (!template.includes('<!--app-head-->') || !template.includes('<!--app-html-->')) {
  throw new Error('dist/index.html is missing the <!--app-head--> or <!--app-html--> placeholder.');
}

const { render, siteRoutes, buildSitemap, buildLlmsTxt } = await import(pathToFileURL(join(ssrDir, 'entry-server.js')).href);

const decode = (value) =>
  value.replace(/&amp;/g, '&').replace(/&#x27;|&#39;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>');
const warnings = [];
const seen = { title: new Map(), description: new Map() };

for (const { path, file, sitemap } of siteRoutes) {
  const { html, head } = await render(path);
  if (!head.includes('<title')) throw new Error(`Pre-render of ${path} produced no <title>; is <Seo> missing?`);

  const page = template.replace('<!--app-head-->', head).replace('<!--app-html-->', html);
  const target = join(dist, file);
  await mkdir(dirname(target), { recursive: true });
  await writeFile(target, page);
  console.log(`prerendered ${path.padEnd(36)} -> dist/${file}`);

  // SEO checks. Lengths are what search results show before cutting off.
  if (!sitemap) continue;
  const title = decode(head.match(/<title[^>]*>([^<]*)<\/title>/)?.[1] ?? '');
  const description = decode(head.match(/<meta[^>]*name="description"[^>]*content="([^"]*)"/)?.[1] ?? '');
  const h1s = (html.match(/<h1[\s>]/g) ?? []).length;
  if (title.length > 60) warnings.push(`${path}: title is ${title.length} characters (max 60): ${title}`);
  if (!description) warnings.push(`${path}: no meta description`);
  if (description.length > 155) warnings.push(`${path}: description is ${description.length} characters (max 155)`);
  if (h1s !== 1) warnings.push(`${path}: ${h1s} <h1> elements (want exactly 1)`);
  for (const [kind, value] of [['title', title], ['description', description]]) {
    if (seen[kind].has(value)) warnings.push(`${path}: same ${kind} as ${seen[kind].get(value)}`);
    seen[kind].set(value, path);
  }
}

const buildDate = new Date();
await writeFile(join(dist, 'sitemap.xml'), buildSitemap(buildDate));
await writeFile(join(dist, 'llms.txt'), buildLlmsTxt(buildDate));
console.log(`wrote dist/sitemap.xml (${siteRoutes.filter((route) => route.sitemap).length} URLs) and dist/llms.txt`);

if (warnings.length > 0) {
  console.warn(`\nSEO check: ${warnings.length} warning(s)`);
  for (const warning of warnings) console.warn(`  - ${warning}`);
} else {
  console.log('SEO check: every page has one H1 and a unique title (≤ 60) and description (≤ 155).');
}

await rm(ssrDir, { recursive: true, force: true });
