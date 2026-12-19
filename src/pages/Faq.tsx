import { Link } from 'react-router-dom';
import Seo from '@/components/Seo';
import PageHero from '@/components/site/PageHero';
import ExploreLinks from '@/components/site/ExploreLinks';
import { getFaqs } from '@/data/faq';
import { breadcrumbSchema, faqSchema, organizationSchema } from '@/lib/structuredData';
import { useNow } from '@/lib/useNow';

/** /faq: direct answers to what people ask Google and AI assistants about AANGAN. */
const Faq = () => {
  const faqs = getFaqs(useNow());
  const crumbs = [
    { name: 'Home', path: '/' },
    { name: 'FAQ', path: '/faq' },
  ];

  return (
    <>
      <Seo
        title="AANGAN Exhibition FAQ: Dates, Entry, Stalls | Amravati"
        description="Answers about AANGAN, the women’s exhibition in Amravati and Akola: next dates, free entry, what you can buy, venues and how to book a stall."
        path="/faq"
        structuredData={[organizationSchema, breadcrumbSchema(crumbs), faqSchema(faqs)]}
      />

      <PageHero
        crumbs={crumbs}
        title="Frequently asked questions"
        intro="Quick answers about AANGAN – The Grand Exhibition: when and where it’s on, entry, what you can buy and how to book a stall."
      />

      <section className="page-wrap py-14 md:py-20" aria-label="Questions and answers">
        <div className="max-w-3xl">
          {faqs.map((faq) => (
            <article key={faq.question} className="border-b border-border py-8 first:pt-0">
              <h2 className="text-2xl md:text-3xl">{faq.question}</h2>
              <p className="mt-3 text-lg">{faq.answer}</p>
              {faq.link ? (
                <p className="mt-3">
                  <Link to={faq.link.to} className="inline-flex min-h-11 items-center font-semibold underline underline-offset-4 hover:text-madder">
                    {faq.link.label}
                  </Link>
                </p>
              ) : null}
            </article>
          ))}
        </div>
      </section>

      <ExploreLinks />
    </>
  );
};

export default Faq;
