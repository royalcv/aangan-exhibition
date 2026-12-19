import Seo from '@/components/Seo';
import PageHero from '@/components/site/PageHero';
import EditionList from '@/components/site/EditionList';
import ExploreLinks from '@/components/site/ExploreLinks';
import StallCta from '@/components/site/StallCta';
import { getPastEditions, getUpcomingEditions, yearsLabel } from '@/data/editions';
import { breadcrumbSchema, editionEventSchema, organizationSchema } from '@/lib/structuredData';
import { useNow } from '@/lib/useNow';

/** /exhibitions: every upcoming edition, then the archive of past ones. */
const ExhibitionsIndex = () => {
  const now = useNow();
  const upcoming = getUpcomingEditions(now);
  const past = getPastEditions(now);
  const years = yearsLabel(upcoming);
  const crumbs = [
    { name: 'Home', path: '/' },
    { name: 'Exhibitions', path: '/exhibitions' },
  ];

  return (
    <>
      <Seo
        title={`Upcoming Exhibitions in Amravati & Akola${years ? ` ${years}` : ''} | AANGAN`}
        description="Every upcoming AANGAN exhibition in Amravati and Akola, with dates, venues and maps. Free entry. Past editions stay listed here too."
        path="/exhibitions"
        structuredData={[organizationSchema, breadcrumbSchema(crumbs), ...upcoming.map(editionEventSchema)]}
      />

      <PageHero
        crumbs={crumbs}
        title="Upcoming exhibitions in Amravati and Akola"
        intro="AANGAN – The Grand Exhibition is a free-entry lifestyle and fashion exhibition for women, held in Amravati and Akola. Here is every edition, with dates, venue and map."
      />

      <section className="page-wrap py-14 md:py-20" aria-labelledby="upcoming-heading">
        <h2 id="upcoming-heading" className="text-3xl md:text-4xl">
          Coming up{years ? ` in ${years}` : ''}
        </h2>
        <EditionList
          editions={upcoming}
          empty="The next dates will be announced soon. Follow AANGAN on Instagram or message us on WhatsApp to hear first."
        />
      </section>

      {past.length > 0 ? (
        <section className="page-wrap pb-14 md:pb-20" aria-labelledby="past-heading">
          <h2 id="past-heading" className="text-3xl md:text-4xl">
            Past exhibitions
          </h2>
          <EditionList editions={past} ended />
        </section>
      ) : null}

      <StallCta />
      <ExploreLinks />
    </>
  );
};

export default ExhibitionsIndex;
