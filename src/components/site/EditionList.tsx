import { Link } from 'react-router-dom';
import { ArrowRight, CalendarDays, MapPin } from 'lucide-react';
import { editionPath, fullVenue, type Edition } from '@/data/editions';

type Props = {
  editions: Edition[];
  /** Shown instead of the list when there are no editions. */
  empty?: string;
  ended?: boolean;
};

/** A list of editions, each linking to its own page. Used on the exhibitions, city and category pages. */
const EditionList = ({ editions, empty, ended = false }: Props) => {
  if (editions.length === 0) return empty ? <p className="mt-6 max-w-xl text-lg">{empty}</p> : null;

  return (
    <ul className="mt-8 grid gap-6 md:grid-cols-2">
      {editions.map((edition) => (
        <li key={edition.id}>
          <Link
            to={editionPath(edition)}
            className="group flex h-full flex-col rounded-2xl border-2 border-foreground/80 p-6 transition-colors duration-200 hover:border-primary hover:bg-primary/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 md:p-8"
          >
            <span className="font-display text-3xl leading-tight text-madder md:text-4xl">{edition.city}</span>
            <span className="mt-1 text-lg font-semibold">{edition.name}</span>
            <span className="mt-4 flex items-start gap-3 text-muted-foreground">
              <CalendarDays className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
              <span className="sr-only">Dates: </span>
              <time dateTime={edition.startDate.slice(0, 10)}>{edition.dateLabel}</time>
            </span>
            <span className="mt-2 flex items-start gap-3 text-muted-foreground">
              <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
              <span className="sr-only">Venue: </span>
              <span>{fullVenue(edition)}</span>
            </span>
            <span className="mt-auto inline-flex items-center gap-2 pt-6 font-semibold">
              {ended ? 'See this past exhibition' : 'Dates, venue and map'}
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
};

export default EditionList;
