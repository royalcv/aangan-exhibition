import { Link } from 'react-router-dom';
import { Phone } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Seo from '@/components/Seo';
import WhatsAppButton from '@/components/WhatsAppButton';
import StallAvailabilityButton from '@/components/StallAvailabilityButton';
import PageHero from '@/components/site/PageHero';
import ExploreLinks from '@/components/site/ExploreLinks';
import { categories, categoryPath } from '@/data/categories';
import { editionPath, editionWhen, fullVenue, getUpcomingEditions, stallBookingWhatsApp } from '@/data/editions';
import { site } from '@/data/site';
import { breadcrumbSchema, organizationSchema } from '@/lib/structuredData';
import { useNow } from '@/lib/useNow';

const tel = `tel:${site.stallPhone.replace(/\s/g, '')}`;

const steps = [
  { title: 'Pick an exhibition', text: 'Choose the edition and city that suit you from the list below.' },
  {
    title: 'Check which stalls are free',
    text: 'Where stall availability is live, you can see free and booked stalls before you call.',
  },
  {
    title: 'Call or WhatsApp us',
    text: `Call ${site.stallPhone} or message us on WhatsApp. We’ll share the stall sizes, prices and what’s included.`,
  },
  { title: 'Confirm your stall', text: 'We confirm your stall and send you the details for the exhibition days.' },
];

/** /book-a-stall: how women entrepreneurs book a stall at AANGAN. */
const BookStall = () => {
  const upcoming = getUpcomingEditions(useNow());
  const crumbs = [
    { name: 'Home', path: '/' },
    { name: 'Book a stall', path: '/book-a-stall' },
  ];

  return (
    <>
      <Seo
        title="Book a Stall for Women Entrepreneurs | AANGAN Amravati"
        description={`Women entrepreneurs: book a stall at AANGAN, the women’s lifestyle and fashion exhibition in Amravati and Akola. Call ${site.stallPhone} to book.`}
        path="/book-a-stall"
        structuredData={[organizationSchema, breadcrumbSchema(crumbs)]}
      />

      <PageHero
        crumbs={crumbs}
        title="Book a stall at AANGAN"
        intro={`Women entrepreneurs can book a stall at AANGAN – The Grand Exhibition in Amravati and Akola. Call ${site.stallPhone} or message us on WhatsApp to book.`}
      >
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Button asChild variant="light">
            <a href={tel}>
              <Phone aria-hidden="true" />
              Call {site.stallPhone}
            </a>
          </Button>
          <WhatsAppButton label="Book a stall on WhatsApp" />
        </div>
      </PageHero>

      <section className="page-wrap grid gap-12 py-14 md:grid-cols-2 md:gap-16 md:py-20" aria-label="Who can book and how">
        <div>
          <h2 className="text-3xl md:text-4xl">Who can book a stall</h2>
          <p className="mt-4 max-w-prose text-lg">
            AANGAN is a platform for women entrepreneurs, and every product on sale is for women. Stalls are open to
            women-run businesses selling:
          </p>
          <ul className="mt-4">
            {categories.map((category) => (
              <li key={category.slug} className="border-b border-border py-1 text-lg">
                <Link to={categoryPath(category)} className="inline-flex min-h-11 items-center underline underline-offset-4 hover:text-madder">
                  {category.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="text-3xl md:text-4xl">How booking works</h2>
          <ol className="mt-6 space-y-6">
            {steps.map((step, index) => (
              <li key={step.title} className="flex gap-4">
                <span className="w-7 shrink-0 text-center font-display text-3xl leading-none text-madder" aria-hidden="true">
                  {index + 1}
                </span>
                <div>
                  <p className="text-xl font-semibold">{step.title}</p>
                  <p className="mt-1 text-lg">{step.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-muted" aria-labelledby="book-editions-heading">
        <div className="page-wrap py-14 md:py-20">
          <h2 id="book-editions-heading" className="text-3xl md:text-4xl">
            Exhibitions you can book a stall at
          </h2>
          {upcoming.length > 0 ? (
            <ul className="mt-8 grid gap-6 md:grid-cols-2">
              {upcoming.map((edition) => (
                <li key={edition.id} className="flex flex-col rounded-2xl border-2 border-foreground/80 bg-background p-6 md:p-8">
                  <p className="font-display text-3xl text-madder">{edition.city}</p>
                  <p className="mt-1 text-lg font-semibold">{edition.name}</p>
                  <p className="mt-3 text-muted-foreground">
                    {editionWhen(edition)} · {fullVenue(edition)}
                  </p>
                  <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                    {edition.stallAvailabilityEnabled && edition.stallsPage ? (
                      <StallAvailabilityButton edition={edition} />
                    ) : (
                      <WhatsAppButton
                        label="Book a stall on WhatsApp"
                        // Wraps to two lines on the narrowest phones instead of pushing the card wider.
                        className="h-auto min-h-11 whitespace-normal py-2 text-center"
                        href={stallBookingWhatsApp(edition)}
                        srDetail={`at ${edition.venue}, ${edition.city}, ${edition.shortDate}`}
                      />
                    )}
                    <Button asChild variant="link" className="h-11 justify-start px-0">
                      <Link to={editionPath(edition)}>
                        Exhibition details
                        <span className="sr-only">: {edition.city}, {editionWhen(edition)}</span>
                      </Link>
                    </Button>
                  </div>
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-6 max-w-xl text-lg">
              The next dates will be announced soon. Call {site.stallPhone} to be first in line for a stall.
            </p>
          )}
        </div>
      </section>

      <section className="page-wrap py-14 md:py-20" aria-labelledby="prices-heading">
        <h2 id="prices-heading" className="text-3xl md:text-4xl">
          Stall sizes and prices
        </h2>
        {/* TODO(owner): list stall sizes and prices here once they're fixed for the season. */}
        <p className="mt-4 max-w-prose text-lg">
          Stall sizes and prices depend on the venue and the edition. Call{' '}
          <a href={tel} className="font-semibold underline underline-offset-4 hover:text-madder">
            {site.stallPhone}
          </a>{' '}
          or message us on WhatsApp and we’ll send you the current options.
        </p>
        <p className="mt-4 max-w-prose text-lg">
          Want to see free stalls first?{' '}
          <Link to="/stalls" className="font-semibold underline underline-offset-4 hover:text-madder">
            Check stall availability
          </Link>
          .
        </p>
      </section>

      <ExploreLinks />
    </>
  );
};

export default BookStall;
