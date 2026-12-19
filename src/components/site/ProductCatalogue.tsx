import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Search } from 'lucide-react';
import { productLines, countItems, type ProductItem } from '@/data/products';
import { site } from '@/data/site';

const matches = (item: ProductItem, query: string) =>
  [item.name, item.marathi].some((text) => text?.toLowerCase().includes(query));

/**
 * The shopping guide on the About page. Every item is in the pre-rendered HTML; the search box
 * only filters what's already on the page.
 */
const ProductCatalogue = () => {
  const [query, setQuery] = useState('');
  const q = query.trim().toLowerCase();

  const lines = useMemo(
    () =>
      productLines
        .map((line) => ({
          ...line,
          total: countItems(line),
          groups: line.groups
            .map((group) => ({
              ...group,
              items: q && !group.heading.toLowerCase().includes(q) ? group.items.filter((i) => matches(i, q)) : group.items,
            }))
            .filter((group) => group.items.length > 0),
        }))
        .filter((line) => line.groups.length > 0 || (q && line.name.toLowerCase().includes(q))),
    [q],
  );

  const shown = lines.reduce((sum, line) => sum + line.groups.reduce((s, g) => s + g.items.length, 0), 0);
  const total = productLines.reduce((sum, line) => sum + countItems(line), 0);

  return (
    <section className="bg-muted" aria-labelledby="shop-heading">
      <div className="page-wrap py-16 md:py-24">
        <p className="font-display text-xl text-madder">The AANGAN shopping guide</p>
        <h2 id="shop-heading" className="mt-1 text-3xl md:text-5xl">
          What you can shop at AANGAN
        </h2>
        <p className="mt-5 max-w-prose text-lg">
          {total}+ styles across sarees, jewellery, dresses, home decor and handmade work, the kind women in
          Maharashtra look for. Every edition brings its own mix of stalls, so{' '}
          <a
            href={site.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold underline underline-offset-4 hover:text-madder"
          >
            ask us on WhatsApp
          </a>{' '}
          which styles are coming to the next one.
        </p>

        <div className="mt-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <nav aria-label="Product lines" className="-mx-5 overflow-x-auto px-5 [scrollbar-width:none] sm:mx-0 sm:px-0 [&::-webkit-scrollbar]:hidden">
            <ul className="flex gap-2 whitespace-nowrap">
              {productLines.map((line) => (
                <li key={line.id}>
                  <a
                    href={`#${line.id}`}
                    className="inline-flex min-h-11 items-center gap-2 rounded-full border-2 border-foreground/80 bg-card px-4 text-sm font-semibold transition-colors hover:bg-primary"
                  >
                    {line.name}
                    <span className="rounded-full bg-foreground px-2 py-0.5 text-xs text-background">
                      {countItems(line)}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="relative w-full lg:max-w-xs">
            <label htmlFor="product-search" className="sr-only">
              Search styles, e.g. Paithani or नथ
            </label>
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground"
              aria-hidden="true"
            />
            <input
              id="product-search"
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search: Paithani, नथ, kurti…"
              className="h-12 w-full rounded-full border-2 border-foreground/80 bg-card pl-10 pr-4 text-base outline-none focus-visible:ring-2 focus-visible:ring-ring"
            />
          </div>
        </div>
        <p className="sr-only" aria-live="polite">
          {q ? `${shown} styles match “${query}”` : ''}
        </p>

        {lines.length === 0 ? (
          <div className="mt-10 rounded-lg border-2 border-dashed border-foreground/40 bg-card p-8 text-center">
            <p className="text-lg">Can’t see “{query}” here?</p>
            <p className="mt-2 text-muted-foreground">
              Stallholders bring new things every edition.{' '}
              <a
                href={site.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-foreground underline underline-offset-4 hover:text-madder"
              >
                Ask us on WhatsApp
              </a>{' '}
              and we’ll tell you.
            </p>
          </div>
        ) : null}

        <div className="mt-6 space-y-14">
          {lines.map((line) => (
            <article key={line.id} id={line.id} className="scroll-mt-24 border-t-2 border-foreground/80 pt-8">
              <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
                <h3 className="text-3xl md:text-4xl">
                  {line.name} <span className="font-display text-2xl text-madder md:text-3xl">{line.marathi}</span>
                </h3>
                <p className="text-sm font-semibold uppercase tracking-wide text-muted-foreground">
                  {line.total} styles
                </p>
              </div>
              <p className="mt-3 max-w-prose text-lg">{line.intro}</p>

              {line.groups.map((group) => (
                <div key={group.heading} className="mt-8">
                  <h4 className="font-sans text-base font-bold uppercase tracking-wide text-madder">
                    {group.heading}
                  </h4>
                  {/* One small card per style: name and Marathi name only. */}
                  <ul className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-3 sm:gap-3 lg:grid-cols-5">
                    {group.items.map((item) => (
                      <li key={item.name} className="rounded-md border-l-4 border-primary bg-card px-3 py-2 shadow-sm">
                        <p className="text-sm font-semibold leading-snug">{item.name}</p>
                        {item.marathi ? <p className="font-display text-base leading-snug text-madder">{item.marathi}</p> : null}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}

              <Link
                to={`/${line.categorySlug}`}
                className="mt-8 inline-flex min-h-11 items-center gap-2 font-semibold underline underline-offset-4 hover:text-madder"
              >
                {line.name} at AANGAN
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductCatalogue;
