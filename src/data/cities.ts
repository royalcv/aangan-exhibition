/**
 * The cities AANGAN is held in, one entry per city page (/amravati, /akola). Upcoming and past
 * editions on each page come from src/data/editions.ts, matched on `city`.
 */
export type City = {
  slug: string;
  /** Must match `Edition.city`. */
  name: string;
  /** Devanagari name, used once in the copy for Marathi searches. */
  marathiName: string;
  /** <title>, at most 60 characters. "{year}" becomes the upcoming editions' year(s), or is dropped. */
  title: string;
  /** Meta description, at most 155 characters. */
  description: string;
  h1: string;
  /** Paragraphs under the summary line. */
  body: string[];
  /** Venues AANGAN has used or will use in this city. */
  venues: { name: string; area: string }[];
};

export const cities: City[] = [
  {
    slug: 'amravati',
    name: 'Amravati',
    marathiName: 'अमरावती',
    title: 'Exhibition in Amravati {year} | AANGAN Women’s Exhibition',
    description:
      'Upcoming AANGAN exhibitions in Amravati: free entry, with sarees, jewellery, dresses, home decor and handmade products from women entrepreneurs.',
    h1: 'AANGAN exhibitions in Amravati',
    body: [
      'AANGAN – The Grand Exhibition started in Amravati in 2024, and Amravati is still home to most of its editions. Each one is a two-day lifestyle and fashion exhibition where women entrepreneurs sell sarees, dresses, jewellery, home decor, and handmade and handicraft products.',
      'Editions follow the festival calendar, with a Makar Sankranti Special in January and Gudi Padwa Specials for the wedding season. Entry is free, so come for an hour or for the day.',
    ],
    venues: [
      { name: 'Abhiyanta Bhavan', area: 'Shegaon Naka, Amravati' },
      { name: 'Mehfil Inn', area: 'Amravati' },
      { name: 'Hotel Aurtus', area: 'Amravati' },
    ],
  },
  {
    slug: 'akola',
    name: 'Akola',
    marathiName: 'अकोला',
    title: 'Exhibition in Akola {year} | AANGAN at Hotel Shagun',
    description:
      'AANGAN comes to Akola: a free-entry women’s exhibition at Hotel Shagun, Jatharpeth, with sarees, jewellery, dresses and handmade products.',
    h1: 'AANGAN exhibition in Akola',
    body: [
      'AANGAN – The Grand Exhibition is held in Akola as well as Amravati. It’s a two-day lifestyle and fashion exhibition where women entrepreneurs sell sarees, dresses, jewellery, home decor, and handmade and handicraft products.',
      'The Akola edition is held at Hotel Shagun on Jatharpeth Road. Entry is free.',
    ],
    venues: [{ name: 'Hotel Shagun', area: 'Jatharpeth Road, Akola' }],
  },
];

export const cityPath = (city: City) => `/${city.slug}`;
