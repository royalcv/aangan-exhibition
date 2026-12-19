import { editionPath, fullVenue, getUpcomingEditions, type Edition } from './editions';
import { site } from './site';

/**
 * Questions people ask search engines and AI assistants about AANGAN. Each answer starts with the
 * direct answer. Answers that depend on the calendar are built from src/data/editions.ts, so they
 * change by themselves when an edition is added or ends (after the next build).
 */
export type Faq = {
  question: string;
  /** Plain text: this exact string also goes into the FAQPage structured data. */
  answer: string;
  /** Optional follow-up link shown under the answer. */
  link?: { label: string; to: string };
};

const year = (edition: Edition) => new Date(edition.startDate).getFullYear();
const when = (edition: Edition) => `${edition.shortDate} ${year(edition)}`;

const nextIn = (city: string, now: Date) => getUpcomingEditions(now).find((edition) => edition.city === city);

const nextInCityAnswer = (city: string, now: Date): Pick<Faq, 'answer' | 'link'> => {
  const edition = nextIn(city, now);
  if (!edition) {
    return {
      answer: `The dates of AANGAN’s next exhibition in ${city} haven’t been announced yet. Follow AANGAN on Instagram or message us on WhatsApp to hear first.`,
    };
  }
  return {
    answer: `AANGAN’s next exhibition in ${city} is the ${edition.name} on ${when(edition)} at ${fullVenue(edition)}. Entry is free. Timings are announced closer to the date.`,
    link: { label: `${edition.name}, ${city}: details and map`, to: editionPath(edition) },
  };
};

export const getFaqs = (now: Date): Faq[] => [
  {
    question: 'Which exhibition is happening in Amravati this weekend?',
    ...nextInCityAnswer('Amravati', now),
  },
  {
    question: 'Is there an exhibition in Akola soon?',
    ...nextInCityAnswer('Akola', now),
  },
  {
    question: 'Is entry free at AANGAN?',
    answer: 'Yes. Entry to every AANGAN exhibition is free for visitors.',
  },
  {
    question: 'What is AANGAN – The Grand Exhibition?',
    answer:
      'AANGAN – The Grand Exhibition is a women-only lifestyle and fashion exhibition held in Amravati and Akola, Maharashtra. Women entrepreneurs sell sarees, dresses, jewellery, home decor, and handmade and handicraft products. Entry is free.',
    link: { label: 'About AANGAN', to: '/about' },
  },
  {
    question: 'What can I buy at AANGAN?',
    answer:
      'Sarees, dresses, jewellery (artificial, imitation and traditional), home decor, and handmade and handicraft products, all sold by women entrepreneurs. AANGAN is a women’s exhibition, curated for women.',
  },
  {
    question: 'Where can I buy Paithani sarees in Amravati?',
    answer:
      'At AANGAN, saree stalls run by women entrepreneurs bring their collections to every exhibition in Amravati. The stallholders change each edition, so message us on WhatsApp before you visit and we’ll tell you who is bringing Paithani sarees.',
    link: { label: 'Sarees at AANGAN', to: '/sarees' },
  },
  {
    question: 'How do I book a stall at a women’s exhibition in Akola?',
    answer: `Call AANGAN on ${site.stallPhone} to book a stall at the Akola edition, or check which stalls are still free on the stall availability page first. Stalls are for women entrepreneurs selling products for women.`,
    link: { label: 'Book a stall', to: '/book-a-stall' },
  },
  {
    question: 'Who can book a stall at AANGAN?',
    answer:
      'Women entrepreneurs selling products for women: sarees, dresses, jewellery, home decor, and handmade and handicraft products.',
    link: { label: 'How stall booking works', to: '/book-a-stall' },
  },
  {
    question: 'Where is AANGAN held?',
    answer:
      'In Amravati at Abhiyanta Bhavan (Shegaon Naka), Mehfil Inn and Hotel Aurtus, and in Akola at Hotel Shagun, Jatharpeth Road. Each edition’s page has the venue and a map.',
    link: { label: 'All upcoming exhibitions', to: '/exhibitions' },
  },
  {
    question: 'What are the exhibition timings?',
    answer:
      'Timings for each edition are announced closer to the date on the edition’s page and on Instagram. You can also ask us on WhatsApp.',
  },
  {
    question: 'When did AANGAN start?',
    answer: 'AANGAN started in Amravati in 2024.',
  },
  {
    question: 'How do I contact AANGAN?',
    answer: `Call ${site.phones.join(' or ')}, email ${site.email}, or message us on WhatsApp. For stall bookings call ${site.stallPhone}.`,
    link: { label: 'Contact page', to: '/contact' },
  },
];
