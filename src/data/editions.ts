import { mapsLink, site } from './site';

/**
 * Every Aangan edition, in date order. This is the one place to edit event details: the home hero,
 * the edition cards, the footer, the stall availability page and the search-engine event data all
 * read from here.
 */
export type Edition = {
  id: string;
  /**
   * The edition's own page: /exhibitions/<slug>. Once published, never change a slug: search
   * engines and shared links point at it. Past editions keep their page as an archive.
   */
  slug: string;
  /** Which edition this is, e.g. "Makar Sankranti Special Edition". */
  name: string;
  /** Short form for page titles, e.g. "Makar Sankranti Exhibition". */
  shortName: string;
  /** City shown next to the name, e.g. "Akola". Also used in the search-engine event address. */
  city: string;
  /** Short date for tight spaces, e.g. "2–3 Jan". */
  shortDate: string;
  /** Full date line, e.g. "2nd & 3rd January 2027". */
  dateLabel: string;
  startDate: string;
  endDate: string;
  /** Opening hours shown to visitors, e.g. "10 AM – 9 PM"; leave out until they're confirmed. */
  hours?: string;
  /**
   * Opening and closing time in 24-hour India time, e.g. "10:00" and "21:00". Leave out until
   * confirmed: the search-engine event data then gives the calendar dates only.
   * TODO(owner): fill in hours, opensAt and closesAt for each edition once timings are fixed.
   */
  opensAt?: string;
  closesAt?: string;
  venue: string;
  area: string;
  /** Visitor estimate; leave out until there's one to share. */
  expected?: string;
  description: string;
  /** What's on sale and what else is on; empty lists are simply not shown. */
  shop: string[];
  experience: string[];
  /** Google Maps link for "Get directions". Opens in a new tab. */
  directions: string;
  /** What the embedded map on the edition page searches for. */
  mapQuery: string;
  /** Link to the stall availability page for this edition. */
  stallsPage?: string;
  /** The live stall feed that page reads (netlify/functions/stalls.mts picks the sheet from it). */
  stallsFeed?: string;
  /**
   * Flip to true when this edition's stall availability is live. While false, the
   * "Check stall availability" button shows as a disabled "coming soon" button.
   */
  stallAvailabilityEnabled: boolean;
  schemaName: string;
  schemaDescription: string;
};

export const editions: Edition[] = [
  {
    id: 'makar-sankranti-2027-akola',
    slug: 'akola-january-2027',
    name: 'Makar Sankranti Special Exhibition',
    shortName: 'Makar Sankranti Exhibition',
    city: 'Akola',
    shortDate: '2–3 Jan',
    dateLabel: '2nd & 3rd January 2027',
    startDate: '2027-01-02T10:00:00+05:30',
    // End of the second day in India time, so it only counts as "ended" once the 3rd is over.
    endDate: '2027-01-03T23:59:00+05:30',
    venue: 'Hotel Shagun',
    area: 'Jatharpeth Road, Akola',
    description: 'Our Makar Sankranti Special Exhibition comes to Akola.',
    shop: [],
    experience: [],
    directions: 'https://maps.app.goo.gl/1Bus6L6PzvQsgHBg7',
    mapQuery: 'Hotel Shagun, Jatharpeth Road, Akola',
    stallsPage: '/stalls/akola',
    stallsFeed: '/api/stalls/akola',
    stallAvailabilityEnabled: true,
    schemaName: 'AANGAN Makar Sankranti Special – Akola',
    schemaDescription:
      'Makar Sankranti Special Exhibition of Aangan Exhibition at Hotel Shagun, Jatharpeth Road, Akola.',
  },
  {
    id: 'makar-sankranti-2027',
    slug: 'amravati-january-2027',
    name: 'Makar Sankranti Special Edition',
    shortName: 'Makar Sankranti Exhibition',
    city: 'Amravati',
    shortDate: '9–10 Jan',
    dateLabel: '9th & 10th January 2027',
    startDate: '2027-01-09',
    // End of the second day in Amravati time, so it only counts as "ended" once the 10th is over.
    endDate: '2027-01-10T23:59:00+05:30',
    venue: 'Abhiyanta Bhavan',
    area: 'Shegaon Naka, Amravati',
    description:
      'Our Makar Sankranti Special Edition: two festive days with Amravati’s women entrepreneurs, artisans and homegrown brands.',
    shop: [],
    experience: [],
    directions: mapsLink('Abhiyanta Bhavan, Shegaon Naka, Amravati'),
    mapQuery: 'Abhiyanta Bhavan, Shegaon Naka, Amravati',
    stallsPage: '/stalls/amravati',
    stallsFeed: '/api/stalls',
    stallAvailabilityEnabled: true,
    schemaName: 'AANGAN Makar Sankranti Special – Amravati',
    schemaDescription:
      'Makar Sankranti Special Edition of Aangan Exhibition at Abhiyanta Bhavan, Shegaon Naka, Amravati, with stalls from women entrepreneurs, artisans and homegrown brands.',
  },
  {
    id: 'womens-day-2027',
    slug: 'amravati-womens-day-2027',
    name: 'Women’s Day Special Exhibition',
    shortName: 'Women’s Day Exhibition',
    city: 'Amravati',
    shortDate: '6–7 Mar',
    dateLabel: '6th & 7th March 2027',
    startDate: '2027-03-06T10:00:00+05:30',
    // End of the second day in Amravati time, so it only counts as "ended" once the 7th is over.
    endDate: '2027-03-07T23:59:00+05:30',
    venue: 'Abhiyanta Bhavan',
    area: 'Shegaon Naka, Amravati',
    description:
      'Our Women’s Day Special: two days celebrating Amravati’s women entrepreneurs, artisans and homegrown brands.',
    shop: [],
    experience: [],
    directions: mapsLink('Abhiyanta Bhavan, Shegaon Naka, Amravati'),
    mapQuery: 'Abhiyanta Bhavan, Shegaon Naka, Amravati',
    stallAvailabilityEnabled: false,
    schemaName: 'AANGAN Women’s Day Special – Amravati',
    schemaDescription:
      'Women’s Day Special Exhibition of Aangan Exhibition at Abhiyanta Bhavan, Shegaon Naka, Amravati, with stalls from women entrepreneurs, artisans and homegrown brands.',
  },
  {
    id: 'gudi-padwa-2027-mehfil-inn',
    slug: 'amravati-march-2027',
    name: 'Gudi Padwa Special: Wedding Season Collection',
    shortName: 'Gudi Padwa Exhibition',
    city: 'Amravati',
    shortDate: '27–28 Mar',
    dateLabel: '27th & 28th March 2027',
    startDate: '2027-03-27T10:00:00+05:30',
    endDate: '2027-03-28T23:59:00+05:30',
    venue: 'Mehfil Inn',
    area: 'Amravati',
    description:
      'Our Gudi Padwa Special, timed for the wedding season: bridal wear, jewellery and festive collections from Amravati’s women entrepreneurs.',
    shop: [],
    experience: [],
    directions: mapsLink('Hotel Mehfil Inn, Amravati'),
    mapQuery: 'Hotel Mehfil Inn, Amravati',
    stallAvailabilityEnabled: false,
    schemaName: 'AANGAN Gudi Padwa Special – Wedding Season Collection, Mehfil Inn, Amravati',
    schemaDescription:
      'Gudi Padwa Special (Wedding Season Collection) of Aangan Exhibition at Mehfil Inn, Amravati, with stalls from women entrepreneurs, artisans and homegrown brands.',
  },
  {
    id: 'gudi-padwa-2027-aurtus',
    slug: 'amravati-april-2027',
    name: 'Gudi Padwa Special: Wedding Season Collection',
    shortName: 'Gudi Padwa Exhibition',
    city: 'Amravati',
    shortDate: '3–4 Apr',
    dateLabel: '3rd & 4th April 2027',
    startDate: '2027-04-03T10:00:00+05:30',
    endDate: '2027-04-04T23:59:00+05:30',
    venue: 'Hotel Aurtus',
    area: 'Amravati',
    description:
      'Our Gudi Padwa Special, timed for the wedding season: bridal wear, jewellery and festive collections from Amravati’s women entrepreneurs.',
    shop: [],
    experience: [],
    directions: mapsLink('Hotel Aurtus, Amravati'),
    mapQuery: 'Hotel Aurtus, Amravati',
    stallAvailabilityEnabled: false,
    schemaName: 'AANGAN Gudi Padwa Special – Wedding Season Collection, Hotel Aurtus, Amravati',
    schemaDescription:
      'Gudi Padwa Special (Wedding Season Collection) of Aangan Exhibition at Hotel Aurtus, Amravati, with stalls from women entrepreneurs, artisans and homegrown brands.',
  },
];

/** WhatsApp link with a stall booking message for this edition already typed in. */
export const stallBookingWhatsApp = (edition: Edition) =>
  `${site.whatsapp}?text=${encodeURIComponent(
    `Hi Aangan! I'd like to book a stall at the ${edition.name} at ${edition.venue}, ${edition.city} on ${edition.dateLabel}. Please share the stall sizes and prices.`,
  )}`;

/**
 * The Amravati edition: /stalls/amravati (live sheet: GET /api/stalls) and the home hero are about
 * it. Akola is on /stalls/akola (GET /api/stalls/akola); /stalls lets visitors pick one.
 */
export const stallsEdition: Edition = editions.find((edition) => edition.id === 'makar-sankranti-2027')!;

/** The Akola edition, shown on /stalls/akola. */
export const akolaStallsEdition: Edition = editions.find((edition) => edition.id === 'makar-sankranti-2027-akola')!;

/** Editions whose stall availability page is live, in date order. */
export const liveStallEditions = (now: Date = new Date()): Edition[] =>
  getUpcomingEditions(now).filter((edition) => edition.stallAvailabilityEnabled && edition.stallsPage);

/** "2–3 Jan 2027" */
export const editionWhen = (edition: Edition) =>
  `${edition.shortDate} ${new Date(edition.startDate).getFullYear()}`;

/** "2027", "2027–2028", or "" when the list is empty. */
export const yearsLabel = (list: Edition[]) => {
  const years = list.map((edition) => new Date(edition.startDate).getFullYear());
  if (years.length === 0) return '';
  const [min, max] = [Math.min(...years), Math.max(...years)];
  return min === max ? String(min) : `${min}–${max}`;
};

/** The edition's own page, e.g. "/exhibitions/akola-january-2027". */
export const editionPath = (edition: Edition) => `/exhibitions/${edition.slug}`;

export const findEditionBySlug = (slug: string): Edition | undefined => editions.find((edition) => edition.slug === slug);

/** Editions held in one city, in date order. */
export const editionsInCity = (city: string): Edition[] => editions.filter((edition) => edition.city === city);

/** "Abhiyanta Bhavan, Shegaon Naka, Amravati" */
export const fullVenue = (edition: Edition) => `${edition.venue}, ${edition.area}`;

/** True once the edition's last day is over. */
export const hasEnded = (edition: Edition, now: Date = new Date()): boolean => new Date(edition.endDate) <= now;

/** Editions that haven't finished yet, in date order. */
export const getUpcomingEditions = (now: Date = new Date()): Edition[] =>
  editions.filter((edition) => !hasEnded(edition, now));

/** Editions that are over, most recent first. */
export const getPastEditions = (now: Date = new Date()): Edition[] =>
  editions.filter((edition) => hasEnded(edition, now)).reverse();

/** The first edition that hasn't finished yet, or null once all have passed. */
export const getNextEdition = (now: Date = new Date()): Edition | null => getUpcomingEditions(now)[0] ?? null;
