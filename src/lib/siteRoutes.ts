import { categories, categoryPath } from '@/data/categories';
import { cities, cityPath } from '@/data/cities';
import { editionPath, editions, fullVenue, getUpcomingEditions } from '@/data/editions';
import { site } from '@/data/site';
import { pageUrl, SITE_URL } from '@/lib/seoConfig';

export type SiteRoute = {
  path: string;
  /** Pre-rendered file under dist/. */
  file: string;
  /** Left out of sitemap.xml when false (e.g. the 404 page). */
  sitemap: boolean;
  changefreq?: 'daily' | 'weekly' | 'monthly';
  priority?: number;
};

const page = (path: string, changefreq: SiteRoute['changefreq'], priority: number): SiteRoute => ({
  path,
  file: path === '/' ? 'index.html' : `${path.slice(1)}/index.html`,
  sitemap: true,
  changefreq,
  priority,
});

/**
 * Every page the build writes as static HTML (scripts/prerender.mjs) and lists in sitemap.xml.
 * Edition, city and category pages come from their data files, so adding an edition there is
 * enough to give it a page, a sitemap entry and an llms.txt line.
 */
export const siteRoutes: SiteRoute[] = [
  page('/', 'weekly', 1.0),
  page('/exhibitions', 'weekly', 0.9),
  ...editions.map((edition) => page(editionPath(edition), 'weekly', 0.9)),
  ...cities.map((city) => page(cityPath(city), 'weekly', 0.8)),
  ...categories.map((category) => page(categoryPath(category), 'monthly', 0.7)),
  page('/book-a-stall', 'weekly', 0.8),
  page('/stalls', 'daily', 0.8),
  page('/stalls/akola', 'daily', 0.8),
  page('/stalls/amravati', 'daily', 0.8),
  page('/faq', 'monthly', 0.7),
  page('/about', 'monthly', 0.8),
  page('/contact', 'monthly', 0.7),
  page('/videos', 'weekly', 0.8),
  { path: '/404', file: '404.html', sitemap: false },
];

const xmlEscape = (value: string) =>
  value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/** sitemap.xml for every indexable route; lastmod is the build date. */
export const buildSitemap = (buildDate: Date) => {
  const lastmod = buildDate.toISOString().slice(0, 10);
  const urls = siteRoutes
    .filter((route) => route.sitemap)
    .map(
      (route) =>
        `  <url>\n    <loc>${xmlEscape(pageUrl(route.path))}</loc>\n    <lastmod>${lastmod}</lastmod>\n    <changefreq>${route.changefreq}</changefreq>\n    <priority>${route.priority?.toFixed(1)}</priority>\n  </url>`,
    )
    .join('\n');
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
};

/** /llms.txt: a short, plain summary of AANGAN for AI assistants, with links to the key pages. */
export const buildLlmsTxt = (buildDate: Date) => {
  const upcoming = getUpcomingEditions(buildDate);
  const line = (label: string, path: string, note: string) => `- [${label}](${pageUrl(path)}): ${note}`;
  return [
    '# AANGAN – The Grand Exhibition',
    '',
    '> AANGAN – The Grand Exhibition (Aangan Exhibition, आंगण) is a women-only lifestyle and fashion exhibition held in Amravati and Akola, Maharashtra, India. Women entrepreneurs sell sarees, dresses, jewellery (artificial, imitation and traditional), home decor, and handmade and handicraft products. Entry is free for visitors.',
    '',
    `- Website: ${SITE_URL}/`,
    '- Started: 2024, in Amravati',
    '- Venues: Abhiyanta Bhavan (Shegaon Naka), Mehfil Inn and Hotel Aurtus in Amravati; Hotel Shagun (Jatharpeth Road) in Akola',
    `- Stall bookings for women entrepreneurs: ${site.stallPhone}`,
    `- General enquiries: ${site.phones.join(', ')}; ${site.email}`,
    `- Office: ${site.address}`,
    '',
    '## Upcoming exhibitions',
    '',
    ...(upcoming.length > 0
      ? upcoming.map((edition) =>
          line(
            `${edition.name}, ${edition.city}`,
            editionPath(edition),
            `${edition.dateLabel} at ${fullVenue(edition)}. Free entry.`,
          ),
        )
      : ['- Dates for the next editions will be announced soon.']),
    '',
    '## Key pages',
    '',
    line('Home', '/', 'what AANGAN is and the next editions'),
    line('All exhibitions', '/exhibitions', 'every upcoming edition, plus past editions'),
    ...cities.map((city) => line(`Exhibitions in ${city.name}`, cityPath(city), `AANGAN in ${city.name}: dates and venues`)),
    line('Book a stall', '/book-a-stall', 'how women entrepreneurs book a stall'),
    line('Stall availability', '/stalls', 'which stalls are still free at each edition'),
    line('FAQ', '/faq', 'dates, free entry, what you can buy, venues, stall booking'),
    line('About', '/about', 'the organisers and the story of AANGAN'),
    line('Contact', '/contact', 'phone, email, WhatsApp and office address'),
    '',
    '## What you can shop',
    '',
    ...categories.map((category) => line(category.name, categoryPath(category), category.summary)),
    '',
  ].join('\n');
};
