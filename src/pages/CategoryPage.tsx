import Seo from '@/components/Seo';
import WhatsAppButton from '@/components/WhatsAppButton';
import PageHero from '@/components/site/PageHero';
import EditionList from '@/components/site/EditionList';
import ExploreLinks from '@/components/site/ExploreLinks';
import StallCta from '@/components/site/StallCta';
import { categoryPath, type Category } from '@/data/categories';
import { getUpcomingEditions } from '@/data/editions';
import { site } from '@/data/site';
import { breadcrumbSchema, organizationSchema } from '@/lib/structuredData';
import { useNow } from '@/lib/useNow';

/** /sarees, /jewellery, /dresses, /home-decor, /handmade. */
const CategoryPage = ({ category }: { category: Category }) => {
  const upcoming = getUpcomingEditions(useNow());
  const crumbs = [
    { name: 'Home', path: '/' },
    { name: category.name, path: categoryPath(category) },
  ];
  const askOnWhatsApp = `${site.whatsapp}?text=${encodeURIComponent(
    `Hi Aangan! I'm looking for ${category.name.toLowerCase()} at the next exhibition. Which stalls are bringing them?`,
  )}`;

  return (
    <>
      <Seo
        title={category.title}
        description={category.description}
        path={categoryPath(category)}
        structuredData={[organizationSchema, breadcrumbSchema(crumbs)]}
      />

      <PageHero crumbs={crumbs} title={category.h1} intro={category.summary} />

      <section className="page-wrap grid gap-12 py-14 md:grid-cols-2 md:gap-16 md:py-20" aria-labelledby="category-about-heading">
        <div>
          <h2 id="category-about-heading" className="text-3xl md:text-4xl">
            Shop {category.name.toLowerCase()} from women entrepreneurs
          </h2>
          <div className="mt-6 max-w-prose space-y-4 text-lg">
            {category.body.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>
        <div>
          <h2 className="text-3xl md:text-4xl">{category.askHeading}</h2>
          <p className="mt-4 text-lg">
            Stallholders change every edition. Message us before you visit and we’ll tell you who is bringing:
          </p>
          <ul className="mt-4">
            {category.askAbout.map((item) => (
              <li key={item} className="border-b border-border py-3 text-lg">
                {item}
              </li>
            ))}
          </ul>
          <WhatsAppButton label="Ask on WhatsApp" href={askOnWhatsApp} className="mt-6" />
        </div>
      </section>

      <section className="page-wrap pb-14 md:pb-20" aria-labelledby="category-where-heading">
        <h2 id="category-where-heading" className="text-3xl md:text-4xl">
          Where to shop {category.name.toLowerCase()} next
        </h2>
        <EditionList
          editions={upcoming}
          empty="The next dates will be announced soon. Message us on WhatsApp to hear first."
        />
      </section>

      <StallCta heading={category.sellerHeading} text={category.sellerText} />
      <ExploreLinks exclude={category.slug} heading="More to shop at AANGAN" />
    </>
  );
};

export default CategoryPage;
