import { Link } from 'react-router-dom';
import Seo from '@/components/Seo';
import PageHero from '@/components/site/PageHero';
import EditionList from '@/components/site/EditionList';
import ExploreLinks from '@/components/site/ExploreLinks';
import StallCta from '@/components/site/StallCta';
import { categories, categoryPath } from '@/data/categories';
import { cityPath, type City } from '@/data/cities';
import { editionWhen, editionsInCity, fullVenue, hasEnded, yearsLabel } from '@/data/editions';
import { breadcrumbSchema, organizationSchema } from '@/lib/structuredData';
import { useNow } from '@/lib/useNow';

/** /amravati and /akola: what AANGAN is in this city, the next editions, venues and what to shop. */
const CityPage = ({ city }: { city: City }) => {
  const now = useNow();
  const all = editionsInCity(city.name);
  const upcoming = all.filter((edition) => !hasEnded(edition, now));
  const past = all.filter((edition) => hasEnded(edition, now)).reverse();
  const next = upcoming[0];
  const years = yearsLabel(upcoming);
  const crumbs = [
    { name: 'Home', path: '/' },
    { name: city.name, path: cityPath(city) },
  ];

  return (
    <>
      <Seo
        title={city.title.replace(' {year}', years ? ` ${years}` : '')}
        description={city.description}
        path={cityPath(city)}
        structuredData={[organizationSchema, breadcrumbSchema(crumbs)]}
      />

      <PageHero
        crumbs={crumbs}
        eyebrow={`आंगण प्रदर्शन, ${city.marathiName}`}
        title={city.h1}
        intro={
          next
            ? `The next AANGAN exhibition in ${city.name} is the ${next.name} on ${editionWhen(next)} at ${fullVenue(next)}. Entry is free.`
            : `The dates of the next AANGAN exhibition in ${city.name} will be announced soon. Entry is always free.`
        }
      />

      <section className="page-wrap py-14 md:py-20" aria-labelledby="city-about-heading">
        <h2 id="city-about-heading" className="text-3xl md:text-4xl">
          A women’s lifestyle and fashion exhibition in {city.name}
        </h2>
        <div className="mt-6 max-w-prose space-y-4 text-lg">
          {city.body.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </section>

      <section className="page-wrap pb-14 md:pb-20" aria-labelledby="city-upcoming-heading">
        <h2 id="city-upcoming-heading" className="text-3xl md:text-4xl">
          Upcoming exhibitions in {city.name}
        </h2>
        <EditionList
          editions={upcoming}
          empty={`No ${city.name} dates are announced yet. Message us on WhatsApp to hear first.`}
        />
        <p className="mt-6 text-lg">
          <Link to="/exhibitions" className="font-semibold underline underline-offset-4 hover:text-madder">
            See all AANGAN exhibitions
          </Link>
        </p>
      </section>

      <section className="bg-muted" aria-labelledby="city-venues-heading">
        <div className="page-wrap grid gap-12 py-14 md:grid-cols-2 md:py-20">
          <div>
            <h2 id="city-venues-heading" className="text-3xl md:text-4xl">
              Venues in {city.name}
            </h2>
            <ul className="mt-6">
              {city.venues.map((venue) => (
                <li key={venue.name} className="border-b border-border py-3 text-lg">
                  <span className="font-semibold">{venue.name}</span>, {venue.area}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="text-3xl md:text-4xl">What you can shop</h2>
            <ul className="mt-6">
              {categories.map((category) => (
                <li key={category.slug} className="border-b border-border py-1 text-lg">
                  <Link to={categoryPath(category)} className="inline-flex min-h-11 items-center underline underline-offset-4 hover:text-madder">
                    {category.name} in {city.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {past.length > 0 ? (
        <section className="page-wrap py-14 md:py-20" aria-labelledby="city-past-heading">
          <h2 id="city-past-heading" className="text-3xl md:text-4xl">
            Past exhibitions in {city.name}
          </h2>
          <EditionList editions={past} ended />
        </section>
      ) : null}

      <StallCta heading={`Women entrepreneurs in ${city.name}: book a stall`} />
      <ExploreLinks exclude={city.slug} />
    </>
  );
};

export default CityPage;
