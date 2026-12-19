import { Helmet } from 'react-helmet-async';
import { pageUrl, SITE_URL } from '@/lib/seoConfig';
// The two font files every page paints first: Yatra One for headings (the hero title is usually the
// largest element on screen) and Mukta for body text. Preloading them lets the browser fetch them
// alongside the CSS instead of after it. Same files as src/fonts.ts imports, so no extra download.
import headingFont from '@fontsource/yatra-one/files/yatra-one-latin-400-normal.woff2?url';
import bodyFont from '@fontsource/mukta/files/mukta-latin-400-normal.woff2?url';

const DEFAULT_IMAGE = `${SITE_URL}/preview.jpg`;
const DEFAULT_IMAGE_ALT = 'Aangan Exhibition - a celebration of culture, crafts, and women entrepreneurs';

interface SeoProps {
  title: string;
  description: string;
  path: string;
  keywords?: string;
  image?: string;
  imageAlt?: string;
  /** Open Graph type; "website" unless the page is better described otherwise (e.g. "article"). */
  ogType?: string;
  /** Set true for pages that should never appear in search results (404s, thank-you pages, etc.). */
  noindex?: boolean;
  /** One or more JSON-LD structured data objects to embed as <script type="application/ld+json"> tags. */
  structuredData?: object | object[];
}

const Seo = ({
  title,
  description,
  path,
  keywords,
  image = DEFAULT_IMAGE,
  imageAlt = DEFAULT_IMAGE_ALT,
  ogType = 'website',
  noindex,
  structuredData,
}: SeoProps) => {
  const url = pageUrl(path);
  const schemas = structuredData ? (Array.isArray(structuredData) ? structuredData : [structuredData]) : [];

  return (
    <Helmet>
      <title>{title}</title>
      <meta name="description" content={description} />
      {keywords && <meta name="keywords" content={keywords} />}
      <meta
        name="robots"
        content={noindex ? 'noindex, nofollow' : 'index, follow, max-image-preview:large, max-snippet:-1'}
      />
      {/* A page that asks not to be indexed has no canonical address to point to. */}
      {!noindex && <link rel="canonical" href={url} />}
      <link rel="preload" href={headingFont} as="font" type="font/woff2" crossOrigin="anonymous" />
      <link rel="preload" href={bodyFont} as="font" type="font/woff2" crossOrigin="anonymous" />

      <meta property="og:type" content={ogType} />
      <meta property="og:url" content={url} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={image} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta property="og:image:alt" content={imageAlt} />
      <meta property="og:site_name" content="AANGAN Exhibition" />
      <meta property="og:locale" content="en_IN" />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={image} />
      <meta name="twitter:image:alt" content={imageAlt} />

      {schemas.map((schema, index) => (
        <script key={index} type="application/ld+json">
          {JSON.stringify(schema)}
        </script>
      ))}
    </Helmet>
  );
};

export default Seo;
