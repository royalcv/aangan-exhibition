import { pageUrl, SITE_URL } from '@/lib/seoConfig';
import { editionPath, fullVenue, type Edition } from '@/data/editions';
import type { Faq } from '@/data/faq';
import { site } from '@/data/site';

/** "+91 7507374575" -> "+91-7507374575" */
const schemaPhone = (phone: string) => `+91-${phone.replace(/\D/g, '').slice(-10)}`;

export const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'AANGAN – The Grand Exhibition',
  alternateName: ['Aangan Exhibition', 'आंगण Exhibition'],
  url: `${SITE_URL}/`,
  logo: `${SITE_URL}/aangan-logo.png`,
  description:
    'Aangan Exhibition is one of the best exhibitions in Amravati and the Vidarbha region, celebrating Indian culture, handicrafts, fashion, and women entrepreneurs.',
  foundingDate: '2024',
  foundingLocation: { '@type': 'Place', name: 'Amravati, Maharashtra, India' },
  areaServed: ['Amravati', 'Akola', 'Vidarbha', 'Maharashtra'],
  knowsAbout: [
    'Sarees',
    'Women’s fashion',
    'Jewellery',
    'Home decor',
    'Handmade and handicraft products',
    'Exhibitions for women entrepreneurs',
  ],
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Lig 64, 8/2, Near SSC Board Office, Tope Nagar',
    addressLocality: 'Amravati',
    addressRegion: 'Maharashtra',
    postalCode: '444602',
    addressCountry: 'IN',
  },
  contactPoint: [
    {
      '@type': 'ContactPoint',
      telephone: '+91-9270135692',
      contactType: 'customer service',
      email: 'aanganexhibition@gmail.com',
      areaServed: 'IN',
    },
    {
      '@type': 'ContactPoint',
      telephone: schemaPhone(site.stallPhone),
      contactType: 'sales',
      description: 'Stall bookings for women entrepreneurs',
      areaServed: 'IN',
    },
  ],
  sameAs: [
    'https://www.facebook.com/share/1CN89HaZ7V/?mibextid=wwXIfr',
    'https://www.instagram.com/aangan_exhibition?igsh=YnQzN2w4cTE4MHZu&utm_source=qr',
  ],
};

/** Tells Google which name to show for the site in search results. Homepage only. */
export const websiteSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: 'AANGAN Exhibition',
  alternateName: ['Aangan Exhibition', 'आंगण – The Grand Exhibition'],
  url: `${SITE_URL}/`,
};

interface EventInput {
  name: string;
  /** The event's own page. Defaults to the homepage. */
  path?: string;
  startDate: string;
  endDate: string;
  /** Full ISO times with the +05:30 offset, once the opening hours are known. */
  startDateTime?: string;
  endDateTime?: string;
  location: string;
  /** Street or area shown on the site, e.g. "Jatharpeth Road". */
  streetAddress?: string;
  /** City for the address; defaults to Amravati. */
  locality?: string;
  description: string;
}

/**
 * Opening hours aren't published, so unless full times are given the event data carries the
 * calendar date only (YYYY-MM-DD) rather than the internal times editions.ts uses to decide when
 * an edition is over.
 */
const dateOnly = (iso: string) => iso.slice(0, 10);

export function eventSchema(event: EventInput) {
  const url = event.path ? pageUrl(event.path) : `${SITE_URL}/`;
  return {
    '@context': 'https://schema.org',
    '@type': 'Event',
    name: event.name,
    startDate: event.startDateTime ?? dateOnly(event.startDate),
    endDate: event.endDateTime ?? dateOnly(event.endDate),
    eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
    eventStatus: 'https://schema.org/EventScheduled',
    isAccessibleForFree: true,
    location: {
      '@type': 'Place',
      name: event.location,
      address: {
        '@type': 'PostalAddress',
        ...(event.streetAddress ? { streetAddress: event.streetAddress } : {}),
        addressLocality: event.locality ?? 'Amravati',
        addressRegion: 'Maharashtra',
        addressCountry: 'IN',
      },
    },
    description: event.description,
    organizer: {
      '@type': 'Organization',
      name: 'AANGAN – The Grand Exhibition',
      url: `${SITE_URL}/`,
    },
    offers: {
      '@type': 'Offer',
      name: 'Free entry',
      price: 0,
      priceCurrency: 'INR',
      availability: 'https://schema.org/InStock',
      url,
    },
    url,
    // TODO(owner): a real photo or poster for each edition (at least 1200 px wide) would be a better image.
    image: `${SITE_URL}/preview.jpg`,
  };
}

/**
 * The Event for one edition, built from the same record its page shows, so the page and the
 * search-engine data can't drift apart. Times (India offset) are included only once the edition's
 * opensAt/closesAt are filled in; until then the calendar dates alone are given.
 */
export function editionEventSchema(edition: Edition) {
  return eventSchema({
    name: edition.schemaName,
    path: editionPath(edition),
    startDate: edition.startDate,
    endDate: edition.endDate,
    startDateTime: edition.opensAt ? `${dateOnly(edition.startDate)}T${edition.opensAt}:00+05:30` : undefined,
    endDateTime: edition.closesAt ? `${dateOnly(edition.endDate)}T${edition.closesAt}:00+05:30` : undefined,
    location: fullVenue(edition),
    // No street to give when the area is just the city.
    streetAddress: edition.area === edition.city ? undefined : edition.area.replace(`, ${edition.city}`, ''),
    locality: edition.city,
    description: edition.schemaDescription,
  });
}

/** FAQPage built from the same questions and answers the page shows. */
export function faqSchema(faqs: Faq[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: { '@type': 'Answer', text: faq.answer },
    })),
  };
}

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: pageUrl(item.path),
    })),
  };
}
