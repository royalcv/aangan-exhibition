import type { ReactNode } from 'react';
import { Link, useParams } from 'react-router-dom';
import { CalendarDays, Clock, IndianRupee, MapPin, ShoppingBag } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Seo from '@/components/Seo';
import WhatsAppButton from '@/components/WhatsAppButton';
import StallAvailabilityButton from '@/components/StallAvailabilityButton';
import PageHero from '@/components/site/PageHero';
import MapEmbed from '@/components/site/MapEmbed';
import EditionList from '@/components/site/EditionList';
import ExploreLinks from '@/components/site/ExploreLinks';
import StallCta from '@/components/site/StallCta';
import NotFound from '@/pages/NotFound';
import {
  editionPath,
  editionWhen,
  findEditionBySlug,
  fullVenue,
  getUpcomingEditions,
  hasEnded,
  stallBookingWhatsApp,
  type Edition,
} from '@/data/editions';
import { categories, categoryPath } from '@/data/categories';
import { cities, cityPath } from '@/data/cities';
import { breadcrumbSchema, editionEventSchema, organizationSchema } from '@/lib/structuredData';
import { useNow } from '@/lib/useNow';

/** The first candidate that fits, so titles and descriptions stay within search-result limits. */
const firstThatFits = (limit: number, candidates: string[]) =>
  candidates.find((candidate) => candidate.length <= limit) ?? candidates[candidates.length - 1];

const pageTitle = (edition: Edition) =>
  firstThatFits(60, [
    `${edition.shortName} ${edition.city}, ${editionWhen(edition)} | AANGAN`,
    `${edition.shortName} ${edition.city} | AANGAN`,
  ]);

const pageDescription = (edition: Edition, ended: boolean) => {
  const verb = ended ? 'was held' : 'is';
  return firstThatFits(155, [
    `AANGAN’s ${edition.shortName} ${verb} at ${edition.venue}, ${edition.city} on ${editionWhen(edition)}. Free entry. Sarees, jewellery, dresses and handmade products by women entrepreneurs.`,
    `AANGAN’s ${edition.shortName} ${verb} at ${edition.venue}, ${edition.city} on ${editionWhen(edition)}. Free entry. Shop from women entrepreneurs.`,
    `AANGAN ${edition.shortName}, ${edition.venue}, ${edition.city}, ${editionWhen(edition)}. Free entry.`,
  ]);
};

const Detail = ({ icon: Icon, label, children }: { icon: typeof CalendarDays; label: string; children: ReactNode }) => (
  // dt and dd sit directly in the wrapper div so screen readers announce them as a label/value pair.
  <div className="relative border-b border-border py-4 pl-9">
    <dt className="font-semibold">
      <Icon className="absolute left-0 top-5 h-5 w-5 text-madder" aria-hidden="true" />
      {label}
    </dt>
    <dd className="text-lg">{children}</dd>
  </div>
);

const EditionDetails = ({ edition }: { edition: Edition }) => {
  const now = useNow();
  const ended = hasEnded(edition, now);
  const city = cities.find((entry) => entry.name === edition.city);
  const others = getUpcomingEditions(now).filter((other) => other.id !== edition.id);
  const crumbs = [
    { name: 'Home', path: '/' },
    { name: 'Exhibitions', path: '/exhibitions' },
    { name: `${edition.city}, ${editionWhen(edition)}`, path: editionPath(edition) },
  ];
  // The one-line summary: event, dates, venue, city, free entry.
  const summary = ended
    ? `AANGAN’s ${edition.name} was held on ${edition.dateLabel} at ${fullVenue(edition)}. Entry was free.`
    : `AANGAN’s ${edition.name} is on ${edition.dateLabel} at ${fullVenue(edition)}. Entry is free.`;

  return (
    <>
      <Seo
        title={pageTitle(edition)}
        description={pageDescription(edition, ended)}
        path={editionPath(edition)}
        structuredData={[organizationSchema, breadcrumbSchema(crumbs), editionEventSchema(edition)]}
      />

      <PageHero crumbs={crumbs} eyebrow="AANGAN – The Grand Exhibition" title={`${edition.name}, ${edition.city}`} intro={summary} />

      {ended ? (
        <div className="border-b border-border bg-muted">
          <p className="page-wrap py-5 text-lg">
            This exhibition has ended. Thank you to everyone who came!{' '}
            {others.length > 0 ? (
              <Link to={editionPath(others[0])} className="font-semibold underline underline-offset-4 hover:text-madder">
                See the next exhibition: {others[0].city}, {editionWhen(others[0])}
              </Link>
            ) : null}
          </p>
        </div>
      ) : null}

      <div className="page-wrap grid gap-12 py-14 md:py-20 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
        <section aria-labelledby="details-heading">
          <h2 id="details-heading" className="text-3xl md:text-4xl">
            Exhibition details
          </h2>
          <dl className="mt-6">
            <Detail icon={CalendarDays} label="Dates">
              <time dateTime={edition.startDate.slice(0, 10)}>{edition.dateLabel}</time>
            </Detail>
            <Detail icon={Clock} label="Timings">
              {edition.hours ?? 'Announced closer to the date. Ask us on WhatsApp.'}
            </Detail>
            <Detail icon={MapPin} label="Venue">
              {edition.venue}, {edition.area}
            </Detail>
            <Detail icon={IndianRupee} label="Entry">
              Free for all visitors
            </Detail>
            <Detail icon={ShoppingBag} label="What’s on sale">
              {categories.map((category, index) => (
                <span key={category.slug}>
                  {index > 0 ? ', ' : ''}
                  <Link to={categoryPath(category)} className="underline underline-offset-4 hover:text-madder">
                    {category.name.toLowerCase()}
                  </Link>
                </span>
              ))}
              , all from women entrepreneurs.
            </Detail>
          </dl>
          <p className="mt-6 max-w-prose text-lg">{edition.description}</p>

          {!ended ? (
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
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
          ) : null}
        </section>

        <section aria-labelledby="map-heading">
          <h2 id="map-heading" className="text-3xl md:text-4xl">
            How to get there
          </h2>
          <p className="mt-4 text-lg">
            {edition.venue}, {edition.area}.
          </p>
          <div className="mt-6">
            <MapEmbed query={edition.mapQuery} title={`Map: ${edition.venue}, ${edition.city}`} />
          </div>
          {city ? (
            <p className="mt-6 text-lg">
              More about{' '}
              <Link to={cityPath(city)} className="font-semibold underline underline-offset-4 hover:text-madder">
                AANGAN exhibitions in {city.name}
              </Link>
              .
            </p>
          ) : null}
        </section>
      </div>

      {others.length > 0 ? (
        <section className="page-wrap pb-14 md:pb-20" aria-labelledby="other-editions-heading">
          <h2 id="other-editions-heading" className="text-3xl md:text-4xl">
            {ended ? 'Upcoming exhibitions' : 'Other upcoming exhibitions'}
          </h2>
          <EditionList editions={others} />
        </section>
      ) : null}

      {!ended ? <StallCta heading={`Book a stall in ${edition.city}`} /> : null}
      <ExploreLinks />
    </>
  );
};

/** /exhibitions/<slug>: one edition's dates, venue, map and what's on sale. */
const EditionPage = () => {
  const { slug = '' } = useParams();
  const edition = findEditionBySlug(slug);
  return edition ? <EditionDetails edition={edition} /> : <NotFound />;
};

export default EditionPage;
