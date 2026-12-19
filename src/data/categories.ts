/**
 * What visitors can shop at AANGAN, one entry per category page (/sarees, /jewellery, ...).
 *
 * Only write what is true for every edition. Stallholders change from one exhibition to the next,
 * so specific weaves, designs or brands go in `askAbout` ("ask us whether it's on show"), never
 * as a promise that they will be there.
 */
export type Category = {
  slug: string;
  /** Short label for links and lists, e.g. "Sarees". */
  name: string;
  /** <title>, at most 60 characters. */
  title: string;
  /** Meta description, at most 155 characters. */
  description: string;
  h1: string;
  /** First paragraph: a direct, quotable summary. */
  summary: string;
  body: string[];
  /** Heading for the askAbout list. */
  askHeading: string;
  askAbout: string[];
  /** Pitch to sellers in this category, shown in the stall booking band. */
  sellerHeading: string;
  sellerText: string;
};

export const categories: Category[] = [
  {
    slug: 'sarees',
    name: 'Sarees',
    title: 'Saree Exhibition in Amravati & Akola | AANGAN',
    description:
      'Shop sarees from women entrepreneurs at AANGAN, the free-entry women’s exhibition in Amravati and Akola. Ask us which weaves are at the next edition.',
    h1: 'Sarees at AANGAN, Amravati and Akola',
    summary:
      'At AANGAN – The Grand Exhibition, women entrepreneurs from Amravati, Akola and across Vidarbha bring their saree collections under one roof. Entry is free.',
    body: [
      'Saree shopping at AANGAN means buying straight from the women who run the business. You can ask about the fabric, the weave and the drape, compare stalls side by side and find something for daily wear, a festival or the wedding season, all in one visit.',
      'Every edition has its own mix of saree stalls, so the collection changes each time: साडी खरेदीसाठी एकाच छताखाली अनेक पर्याय.',
    ],
    askHeading: 'Looking for a particular weave?',
    askAbout: [
      'Paithani sarees',
      'Banarasi sarees',
      'Kanjivaram and other silk sarees',
      'Cotton sarees for daily wear',
      'Wedding and festive sarees',
    ],
    sellerHeading: 'Run a saree business?',
    sellerText: 'Book a stall and meet buyers from Amravati, Akola and across Vidarbha.',
  },
  {
    slug: 'jewellery',
    name: 'Jewellery',
    title: 'Jewellery Exhibition in Amravati & Akola | AANGAN',
    description:
      'Artificial, imitation and traditional jewellery from women entrepreneurs at AANGAN in Amravati and Akola. Free entry to every exhibition.',
    h1: 'Jewellery at AANGAN, Amravati and Akola',
    summary:
      'AANGAN – The Grand Exhibition brings artificial, imitation and traditional jewellery from women entrepreneurs to Amravati and Akola. Entry is free.',
    body: [
      'Jewellery stalls at AANGAN are run by women entrepreneurs, including homegrown brands from Vidarbha. You can try pieces on, match them with an outfit from the saree and dress stalls a few steps away, and buy directly from the person who chose or made them.',
      'Our Gudi Padwa Special editions are timed for the wedding season, with bridal wear, jewellery and festive collections.',
    ],
    askHeading: 'Looking for something specific?',
    askAbout: [
      'Traditional Maharashtrian jewellery such as nath and thushi',
      'Oxidised jewellery',
      'Bridal jewellery sets',
      'Imitation and artificial jewellery for everyday wear',
    ],
    sellerHeading: 'Sell jewellery?',
    sellerText: 'Book a stall at the next AANGAN and meet buyers looking for exactly that.',
  },
  {
    slug: 'dresses',
    name: 'Dresses',
    title: 'Women’s Dresses Exhibition in Amravati | AANGAN',
    description:
      'Dresses and contemporary women’s wear from women entrepreneurs at AANGAN, the free-entry lifestyle and fashion exhibition in Amravati and Akola.',
    h1: 'Dresses and women’s wear at AANGAN',
    summary:
      'AANGAN – The Grand Exhibition is where women entrepreneurs in Amravati and Akola sell dresses and contemporary women’s wear. Entry is free.',
    body: [
      'Dress stalls at AANGAN are run by women entrepreneurs from Amravati, Akola and across Vidarbha. Every stall is a small business, so you can talk to the person who designed or picked each piece before you buy.',
      'Each exhibition has a fresh line-up of stallholders, so there’s something new to see every edition.',
    ],
    askHeading: 'Looking for a particular style?',
    askAbout: ['Kurtis and kurta sets', 'Indo-western dresses', 'Festive and party wear', 'Everyday wear'],
    sellerHeading: 'Run a boutique or design women’s wear?',
    sellerText: 'Book a stall and reach shoppers from across Vidarbha.',
  },
  {
    slug: 'home-decor',
    name: 'Home decor',
    title: 'Home Decor Exhibition in Amravati & Akola | AANGAN',
    description:
      'Home decor and festive decor from women entrepreneurs at AANGAN, the free-entry exhibition in Amravati and Akola, Maharashtra.',
    h1: 'Home decor at AANGAN',
    summary:
      'Home decor stalls at AANGAN – The Grand Exhibition bring decorative and festive pieces from women entrepreneurs to Amravati and Akola. Entry is free.',
    body: [
      'AANGAN’s exhibitions follow the festival calendar, from Makar Sankranti to Gudi Padwa, so home decor stalls often bring pieces for the season ahead: ready rangoli, decorative items for the home and gifts.',
      'Every stallholder is a woman entrepreneur, so what you buy supports a local business directly.',
    ],
    askHeading: 'Looking for something specific?',
    askAbout: ['Ready rangoli', 'Festive decor', 'Decorative pieces for the home', 'Gifts'],
    sellerHeading: 'Make or sell home decor?',
    sellerText: 'Book a stall at the next AANGAN.',
  },
  {
    slug: 'handmade',
    name: 'Handmade',
    title: 'Handmade & Handicraft Products, Amravati | AANGAN',
    description:
      'Handmade and handicraft products from women entrepreneurs and artisans at AANGAN in Amravati and Akola. Free entry to every exhibition.',
    h1: 'Handmade and handicraft products at AANGAN',
    summary:
      'AANGAN – The Grand Exhibition gives women entrepreneurs and artisans in Amravati and Akola a stage for handmade and handicraft products. Entry is free.',
    body: [
      'AANGAN started in Amravati in 2024 as a stage for women entrepreneurs, artisans and homegrown brands. Handmade products are at the heart of that: things made in small batches by the women selling them.',
      'Because the stallholders change every edition, so do the crafts on show. Come to each exhibition and you’ll find something new.',
    ],
    askHeading: 'Looking for a particular craft?',
    askAbout: ['Handicrafts', 'Handmade gifts', 'Products from homegrown brands'],
    sellerHeading: 'Make something by hand?',
    sellerText: 'Book a stall and sell it to shoppers from across Vidarbha.',
  },
];

export const categoryPath = (category: Category) => `/${category.slug}`;
