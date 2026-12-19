import { Link } from 'react-router-dom';
import { categories, categoryPath } from '@/data/categories';
import { cities, cityPath } from '@/data/cities';

type Props = {
  /** Leave this category or city out (the page the block sits on). */
  exclude?: string;
  heading?: string;
};

const pill =
  'inline-flex min-h-11 items-center rounded-full border-2 border-foreground/80 px-5 font-semibold transition-colors duration-200 hover:border-primary hover:bg-primary/10';

/** Links to every category and city page, so each page is a click away from the others. */
const ExploreLinks = ({ exclude, heading = 'Explore AANGAN' }: Props) => (
  <section className="page-wrap py-14 md:py-20" aria-labelledby="explore-heading">
    <h2 id="explore-heading" className="text-3xl md:text-4xl">
      {heading}
    </h2>
    <div className="mt-8 grid gap-10 md:grid-cols-2">
      <div>
        <h3 className="text-xl text-madder">Shop by category</h3>
        <ul className="mt-4 flex flex-wrap gap-3">
          {categories
            .filter((category) => category.slug !== exclude)
            .map((category) => (
              <li key={category.slug}>
                <Link to={categoryPath(category)} className={pill}>
                  {category.name}
                </Link>
              </li>
            ))}
        </ul>
      </div>
      <div>
        <h3 className="text-xl text-madder">Exhibitions by city</h3>
        <ul className="mt-4 flex flex-wrap gap-3">
          {cities
            .filter((city) => city.slug !== exclude)
            .map((city) => (
              <li key={city.slug}>
                <Link to={cityPath(city)} className={pill}>
                  Exhibitions in {city.name}
                </Link>
              </li>
            ))}
          <li>
            <Link to="/exhibitions" className={pill}>
              All upcoming exhibitions
            </Link>
          </li>
          <li>
            <Link to="/faq" className={pill}>
              FAQ
            </Link>
          </li>
        </ul>
      </div>
    </div>
  </section>
);

export default ExploreLinks;
