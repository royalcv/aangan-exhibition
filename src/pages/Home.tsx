import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import Seo from '@/components/Seo';
import WhatsAppButton from '@/components/WhatsAppButton';
import Reviews from '@/components/Reviews';
import GoogleReviewCta from '@/components/GoogleReviewCta';
import { GalleryPreview, UpcomingPreview } from '@/features/gallery';
import SankrantiHero from '@/features/sankranti/SankrantiHero';
import Rangoli from '@/design/Rangoli';
import StallAvailabilityButton from '@/components/StallAvailabilityButton';
import {
  editionPath,
  editions,
  getPastEditions,
  getUpcomingEditions,
  liveStallEditions,
  stallBookingWhatsApp,
  stallsEdition,
  type Edition,
} from '@/data/editions';
import { site, stats } from '@/data/site';
import { useNow } from '@/lib/useNow';
import { cn } from '@/lib/utils';
import { categories, categoryPath } from '@/data/categories';
import { cities, cityPath } from '@/data/cities';
import { organizationSchema, editionEventSchema, breadcrumbSchema, websiteSchema } from '@/lib/structuredData';

const unique = (lists: string[][]) => Array.from(new Set(lists.flat()));
const shopItems = unique(editions.map((edition) => edition.shop));
const experienceItems = unique(editions.map((edition) => edition.experience));

/** One edition: dates on the left, venue and details on the right. */
const EditionCard = ({ edition, ended }: { edition: Edition; ended: boolean }) => (
  <article className="grid gap-6 border-t-2 border-foreground/80 py-10 last:border-b-2 md:grid-cols-[2fr_3fr] md:gap-12">
    <div>
      <p className="text-lg font-semibold text-muted-foreground">
        {edition.name}, {edition.city}
      </p>
      <h3 className="mt-1 font-display text-5xl leading-tight text-madder md:text-6xl">{edition.shortDate}</h3>
      <p className="mt-1 text-lg text-muted-foreground">
        {new Date(edition.startDate).getFullYear()}
        {edition.hours ? `, ${edition.hours}` : ''}
      </p>
    </div>
    <div>
      <p className="text-2xl font-semibold">{edition.venue}</p>
      <p className="text-lg text-muted-foreground">{edition.area}</p>
      <p className="mt-4 max-w-prose">{edition.description}</p>
      {edition.shop.length > 0 ? (
        <p className="mt-4 max-w-prose">
          <span className="font-semibold">Shop: </span>
          {edition.shop.join(', ')}.
        </p>
      ) : null}
      {edition.experience.length > 0 ? (
        <p className="mt-2 max-w-prose">
          <span className="font-semibold">Also: </span>
          {edition.experience.join(', ')}.
        </p>
      ) : null}
      <p className="mt-4">
        <Link to={editionPath(edition)} className="inline-flex min-h-11 items-center font-semibold underline underline-offset-4 hover:text-madder">
          {ended ? 'About this exhibition' : 'Dates, venue and map'}
          <span className="sr-only">: {edition.name}, {edition.city}, {edition.shortDate}</span>
        </Link>
      </p>
      {ended ? (
        <p className="mt-4 text-muted-foreground">This exhibition has ended.</p>
      ) : (
        <>
          {edition.expected ? <p className="mt-4 text-muted-foreground">{edition.expected}</p> : null}
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <Button asChild variant="outline">
              <a href={edition.directions} target="_blank" rel="noopener noreferrer">
                Get directions
                <span className="sr-only"> to {edition.venue}, {edition.city} (opens Google Maps in a new tab)</span>
              </a>
            </Button>
            {edition.stallAvailabilityEnabled && edition.stallsPage ? (
              <StallAvailabilityButton edition={edition} />
            ) : (
              <WhatsAppButton
                label="Book a stall on WhatsApp"
                href={stallBookingWhatsApp(edition)}
                srDetail={`at ${edition.venue}, ${edition.city}, ${edition.shortDate}`}
              />
            )}
          </div>
        </>
      )}
    </div>
  </article>
);

const Home = () => {
  const now = useNow();
  const upcoming = getUpcomingEditions(now);
  const past = getPastEditions(now);
  // "2027", or "2027–2028" if the upcoming editions span two years; empty once none are left.
  const years = upcoming.map((edition) => new Date(edition.startDate).getFullYear());
  const upcomingYears =
    years.length === 0
      ? ''
      : Math.min(...years) === Math.max(...years)
        ? String(years[0])
        : `${Math.min(...years)}–${Math.max(...years)}`;

  return (
    <>
      <Seo
        title="Aangan Exhibition | Best Exhibition in Amravati & Vidarbha"
        description="Shop handicrafts, fashion and jewellery from Vidarbha's women entrepreneurs at Aangan’s Makar Sankranti Special: Akola 2–3 Jan, Amravati 9–10 Jan 2027."
        path="/"
        keywords="best exhibition in Amravati, Makar Sankranti exhibition Akola, exhibition in Akola, Makar Sankranti exhibition Amravati, exhibition in Vidarbha, Amravati exhibition, best shopping platform in Amravati, women entrepreneurs Amravati, handicraft exhibition Amravati, cultural exhibition Vidarbha"
        structuredData={[
          websiteSchema,
          organizationSchema,
          breadcrumbSchema([{ name: 'Home', path: '/' }]),
          ...upcoming.map(editionEventSchema),
        ]}
      />

      <SankrantiHero />

      {/* Numbers: equal, centred cells split by thin rules, so figures of very different widths
          still sit symmetrically. One column on phones, 2 × 2 on tablets, four across on wide screens.
          A faint rangoli at each edge fills the margins without competing with the figures. */}
      <section className="ink-band on-ink relative isolate overflow-hidden" aria-label="Aangan in numbers">
        <Rangoli className="pointer-events-none absolute -left-24 top-1/2 -z-10 hidden h-72 w-72 -translate-y-1/2 text-primary opacity-[0.14] md:block xl:-left-16 xl:h-80 xl:w-80" />
        <Rangoli className="pointer-events-none absolute -right-24 top-1/2 -z-10 hidden h-72 w-72 -translate-y-1/2 text-primary opacity-[0.14] md:block xl:-right-16 xl:h-80 xl:w-80" />
        <dl className="page-wrap grid grid-cols-1 py-6 text-center sm:grid-cols-2 sm:py-10 xl:grid-cols-4 xl:py-14">
          {stats.map((stat, index) => (
            <div
              key={stat.label}
              className={cn(
                'flex flex-col-reverse items-center gap-2 border-white/15 px-4 py-6 xl:py-2',
                index > 0 && 'border-t', // phones: a rule above every figure but the first
                index === 1 && 'sm:border-t-0', // tablets: top row has no rule above
                index >= 2 && 'xl:border-t-0', // wide: one row, no rules above
                index % 2 === 1 && 'sm:border-l', // tablets: rule between the two columns
                index === 2 && 'xl:border-l', // wide: rules between all four
              )}
            >
              <dt className="text-lg text-white/80">{stat.label}</dt>
              <dd className="whitespace-nowrap font-display text-5xl leading-none text-primary md:text-6xl xl:text-[2.75rem]">
                {stat.value}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      {/* What AANGAN is, in plain words that search engines and AI assistants can quote, with links
          to the category and city pages. */}
      <section className="page-wrap py-16 md:py-24" aria-labelledby="what-heading">
        <h2 id="what-heading" className="max-w-3xl text-3xl md:text-5xl">
          A lifestyle and fashion exhibition in Amravati
        </h2>
        <div className="mt-8 grid gap-10 md:grid-cols-2 md:gap-16">
          <div className="space-y-5 text-lg">
            <p>
              AANGAN – The Grand Exhibition is a women-only lifestyle and fashion exhibition held in Amravati and
              Akola, Maharashtra. Entry is free.
            </p>
            <p>
              At every edition, women entrepreneurs from across Vidarbha sell sarees, dresses, jewellery, home decor,
              and handmade and handicraft products. Women entrepreneurs who want to sell can{' '}
              <Link to="/book-a-stall" className="font-semibold underline underline-offset-4 hover:text-madder">
                book a stall
              </Link>
              .
            </p>
            <p>
              Have a question?{' '}
              <Link to="/faq" className="font-semibold underline underline-offset-4 hover:text-madder">
                Read the FAQ
              </Link>{' '}
              or see{' '}
              <Link to="/exhibitions" className="font-semibold underline underline-offset-4 hover:text-madder">
                all upcoming exhibitions
              </Link>
              .
            </p>
          </div>
          <div className="grid gap-8 sm:grid-cols-2">
            <div>
              <h3 className="text-2xl text-madder">Shop</h3>
              <ul className="mt-3">
                {categories.map((category) => (
                  <li key={category.slug} className="border-b border-border">
                    <Link to={categoryPath(category)} className="flex min-h-11 items-center text-lg hover:text-madder">
                      {category.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-2xl text-madder">Cities</h3>
              <ul className="mt-3">
                {cities.map((city) => (
                  <li key={city.slug} className="border-b border-border">
                    <Link to={cityPath(city)} className="flex min-h-11 items-center text-lg hover:text-madder">
                      Exhibitions in {city.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* What you'll find: built from the editions' shop/experience lists, so it stays hidden
          until at least one edition lists something. */}
      {shopItems.length + experienceItems.length > 0 ? (
      <section className="page-wrap py-16 md:py-24" aria-labelledby="inside-heading">
        <h2 id="inside-heading" className="max-w-2xl text-3xl md:text-5xl">
          Shop, taste and watch, all under one roof
        </h2>
        <div className="mt-12 grid gap-12 md:grid-cols-2">
          <div>
            <h3 className="text-2xl text-madder">Shop</h3>
            <ul className="mt-4">
              {shopItems.map((item) => (
                <li key={item} className="border-b border-border py-3 text-xl">
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-2xl text-madder">Experience</h3>
            <ul className="mt-4">
              {experienceItems.map((item) => (
                <li key={item} className="border-b border-border py-3 text-xl">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
      ) : null}

      {/* Mission */}
      <section className="ink-band on-ink">
        <div className="page-wrap grid gap-10 py-16 md:grid-cols-2 md:gap-16 md:py-24">
          <h2 className="text-3xl text-primary md:text-5xl">Empowering women, enriching communities</h2>
          <div className="space-y-5 text-lg text-white/90">
            <p>
              Aangan is more than an event; it’s a movement. We give women entrepreneurs, artisans and innovators a
              stage where passion becomes recognition: unique crafts, homegrown businesses and stories of resilience.
            </p>
            <p>
              Our mission is to give women entrepreneurs the platform, confidence and market they deserve, turning
              their skills into identity, independence and lasting success.
            </p>
            <Button asChild variant="light">
              <Link to="/about">About Aangan</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Editions: what's coming up first, then the ones that just happened. */}
      <section id="editions" className="page-wrap scroll-mt-24 pb-16 pt-10 md:pb-24 md:pt-14" aria-labelledby="editions-heading">
        <h2 id="editions-heading" className="max-w-2xl text-3xl md:text-5xl">
          {upcoming.length > 1 ? 'Our next exhibitions' : upcoming.length === 1 ? 'Our next exhibition' : 'Thank you, Vidarbha'}
          {upcomingYears ? <span className="text-madder"> {upcomingYears}</span> : null}
        </h2>
        {upcoming.length > 0 ? (
          <div className="mt-10">
            {upcoming.map((edition) => (
              <EditionCard key={edition.id} edition={edition} ended={false} />
            ))}
          </div>
        ) : null}
        {past.length > 0 ? (
          <>
            {upcoming.length > 0 ? <h3 className="mt-16 text-2xl md:text-3xl">Recent exhibitions</h3> : null}
            <div className="mt-10">
              {past.map((edition) => (
                <EditionCard key={edition.id} edition={edition} ended />
              ))}
            </div>
          </>
        ) : null}
      </section>

      <UpcomingPreview />
      <GalleryPreview />
      <Reviews />
      <GoogleReviewCta />

      {/* Stall CTA */}
      <section className="bg-primary text-primary-foreground">
        <div className="page-wrap flex flex-col items-start gap-8 py-14">
          <div className="max-w-xl">
            <h2 className="text-3xl md:text-4xl">Want a stall at the next Aangan?</h2>
            <p className="mt-3 text-lg">See which stalls are still free, then message us to book one.</p>
          </div>
          <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:flex-wrap">
            {/* One button per edition whose stall page is live; falls back to Amravati's once all have passed. */}
            {(liveStallEditions(now).length > 0 ? liveStallEditions(now) : [stallsEdition]).map((edition) => (
              <Button key={edition.id} asChild variant="ink" className="h-auto min-h-11 whitespace-normal py-2 text-center">
                <Link to={edition.stallsPage ?? '/stalls'}>
                  <span>
                    Check stall availability – {edition.city}{' '}
                    <span className="whitespace-nowrap">({edition.shortDate})</span>
                  </span>
                </Link>
              </Button>
            ))}
            <WhatsAppButton />
          </div>
        </div>
      </section>
    </>
  );
};

export default Home;
