/**
 * The product guide on the About page: styles women in Maharashtra shop for, grouped by product line.
 *
 * This is a guide to what exists, not a stock list. Stallholders change from one edition to the next,
 * so the page says "ask us what's at the next edition" rather than promising any one item.
 * Keep `detail` short and only write what is well established about a style.
 */
export type ProductItem = {
  name: string;
  /** Marathi name, where it's commonly used. */
  marathi?: string;
  /** One short line: where it comes from or what makes it distinct. */
  detail?: string;
};

export type ProductGroup = {
  heading: string;
  /** Shown as larger cards with details when true; otherwise as compact chips. */
  featured?: boolean;
  items: ProductItem[];
};

export type ProductLine = {
  id: string;
  name: string;
  marathi: string;
  /** Slug of the matching category page, e.g. "sarees" → /sarees. */
  categorySlug: string;
  intro: string;
  groups: ProductGroup[];
};

const chips = (names: string[]): ProductItem[] => names.map((name) => ({ name }));

export const productLines: ProductLine[] = [
  {
    id: 'saree-styles',
    name: 'Sarees',
    marathi: 'साड्या',
    categorySlug: 'sarees',
    intro:
      'From the Paithani a Maharashtrian bride treasures to the cotton saree you wear every day: these are the saree styles women across Maharashtra love.',
    groups: [
      {
        heading: 'Maharashtra’s own',
        featured: true,
        items: [
          { name: 'Paithani', marathi: 'पैठणी', detail: 'Silk with a rich zari border and pallu, from Paithan and Yeola' },
          { name: 'Yeola Paithani', marathi: 'येवला पैठणी', detail: 'Handwoven in Yeola, Nashik district' },
          { name: 'Muniya Paithani', marathi: 'मुनिया पैठणी', detail: 'Parrot motifs woven into the border' },
          { name: 'Mor Paithani', marathi: 'मोर पैठणी', detail: 'The classic peacock pallu' },
          { name: 'Kamal Paithani', marathi: 'कमळ पैठणी', detail: 'Lotus motifs on the pallu' },
          { name: 'Asavali Paithani', marathi: 'असावली पैठणी', detail: 'A flowering-vine pattern' },
          { name: 'Kadiyal Paithani', marathi: 'कडियाल पैठणी', detail: 'Border in a contrast colour' },
          { name: 'Brocade Paithani', marathi: 'ब्रोकेड पैठणी', detail: 'Zari woven all over the body' },
          { name: 'Semi-Paithani', marathi: 'सेमी पैठणी', detail: 'The Paithani look in a lighter weave' },
          { name: 'Nauvari', marathi: 'नऊवारी', detail: 'The nine-yard Maharashtrian drape' },
          { name: 'Readymade Nauvari', marathi: 'रेडिमेड नऊवारी', detail: 'Pre-stitched and ready to wear' },
          { name: 'Peshwai Nauvari', marathi: 'पेशवाई नऊवारी', detail: 'The regal Peshwa-era drape' },
          { name: 'Brahmani Nauvari', marathi: 'ब्राह्मणी नऊवारी', detail: 'A traditional nine-yard drape style' },
          { name: 'Shalu', marathi: 'शालू', detail: 'The bridal silk saree' },
          { name: 'Karvati Tussar', marathi: 'करवती टसर', detail: 'Vidarbha’s tussar silk with a saw-tooth border' },
          { name: 'Karvati Kathi', marathi: 'करवती काठी', detail: 'Cotton with the Vidarbha karvat border' },
          { name: 'Himroo silk', marathi: 'हिमरू', detail: 'The woven pattern of Chhatrapati Sambhajinagar' },
          { name: 'Solapuri cotton', marathi: 'सोलापुरी', detail: 'Cotton from Solapur’s weaving town' },
          { name: 'Nagpuri cotton', marathi: 'नागपुरी', detail: 'A Vidarbha everyday cotton' },
          { name: 'Sankranti black saree', marathi: 'संक्रांतीची काळी साडी', detail: 'Worn for Makar Sankranti haldi-kunku' },
        ],
      },
      {
        heading: 'Neighbouring weaves Maharashtra loves',
        items: [
          { name: 'Khun (Khana)', marathi: 'खण', detail: 'Guledgudd, Karnataka' },
          { name: 'Ilkal', marathi: 'इरकल', detail: 'Karnataka' },
          { name: 'Narayanpet', marathi: 'नारायणपेठ', detail: 'Telangana' },
          { name: 'Gadwal', detail: 'Telangana' },
          { name: 'Pochampally Ikat', detail: 'Telangana' },
          { name: 'Telia Rumal', detail: 'Telangana' },
          { name: 'Kosa silk', marathi: 'कोसा', detail: 'Chhattisgarh' },
          { name: 'Chanderi', marathi: 'चंदेरी', detail: 'Madhya Pradesh' },
          { name: 'Maheshwari', marathi: 'महेश्वरी', detail: 'Madhya Pradesh' },
          { name: 'Patola', marathi: 'पटोला', detail: 'Patan, Gujarat' },
          { name: 'Bandhani', marathi: 'बांधणी', detail: 'Gujarat and Rajasthan' },
          { name: 'Gharchola', detail: 'Gujarat' },
          { name: 'Gajji silk', detail: 'Gujarat' },
          { name: 'Mysore silk', detail: 'Karnataka' },
          { name: 'Mysore crepe', detail: 'Karnataka' },
          { name: 'Molakalmuru', detail: 'Karnataka' },
          { name: 'Kunbi', detail: 'Goa' },
          { name: 'Uppada', detail: 'Andhra Pradesh' },
          { name: 'Mangalagiri', detail: 'Andhra Pradesh' },
          { name: 'Venkatagiri', detail: 'Andhra Pradesh' },
          { name: 'Dharmavaram', detail: 'Andhra Pradesh' },
        ],
      },
      {
        heading: 'Silks and weaves from across India',
        items: [
          { name: 'Kanjeevaram', detail: 'Tamil Nadu' },
          { name: 'Arani silk', detail: 'Tamil Nadu' },
          { name: 'Chettinad cotton', detail: 'Tamil Nadu' },
          { name: 'Kovai cotton', detail: 'Tamil Nadu' },
          { name: 'Kerala Kasavu', detail: 'Kerala' },
          { name: 'Banarasi Katan silk', detail: 'Varanasi' },
          { name: 'Banarasi Organza', detail: 'Varanasi' },
          { name: 'Banarasi Georgette', detail: 'Varanasi' },
          { name: 'Tanchoi', detail: 'Varanasi' },
          { name: 'Jamdani', detail: 'Bengal' },
          { name: 'Baluchari', detail: 'Bengal' },
          { name: 'Tant', detail: 'Bengal' },
          { name: 'Garad', detail: 'Bengal' },
          { name: 'Bishnupuri silk', detail: 'Bengal' },
          { name: 'Kantha stitch', detail: 'Bengal' },
          { name: 'Sambalpuri', detail: 'Odisha' },
          { name: 'Bomkai', detail: 'Odisha' },
          { name: 'Kotpad', detail: 'Odisha' },
          { name: 'Bhagalpuri Tussar', detail: 'Bihar' },
          { name: 'Muga silk', detail: 'Assam' },
          { name: 'Kota Doria', detail: 'Rajasthan' },
          { name: 'Leheriya', detail: 'Rajasthan' },
          { name: 'Bagru print', detail: 'Rajasthan' },
          { name: 'Sanganeri print', detail: 'Rajasthan' },
          { name: 'Ajrakh', detail: 'Gujarat and Rajasthan' },
          { name: 'Kalamkari', detail: 'Andhra Pradesh' },
          { name: 'Chikankari', detail: 'Lucknow' },
          { name: 'Phulkari', detail: 'Punjab' },
          { name: 'Kashmiri embroidered', detail: 'Kashmir' },
        ],
      },
      {
        heading: 'By fabric',
        items: chips([
          'Pure cotton',
          'Mul cotton',
          'Linen',
          'Khadi',
          'Cotton silk',
          'Soft silk',
          'Art silk',
          'Tussar silk',
          'Chiffon',
          'Georgette',
          'Crepe',
          'Organza',
          'Tissue',
          'Satin',
          'Net',
          'Velvet',
        ]),
      },
      {
        heading: 'Prints, work and occasion',
        items: chips([
          'Block print',
          'Digital print',
          'Batik',
          'Shibori',
          'Zari work',
          'Hand embroidery',
          'Mirror work',
          'Sequin work',
          'Stone work',
          'Hand-painted',
          'Ready-to-wear (pre-pleated)',
          'Half-and-half',
          'Lehenga saree',
          'Ruffle saree',
          'Bridal saree',
        ]),
      },
    ],
  },
  {
    id: 'jewellery-styles',
    name: 'Jewellery',
    marathi: 'दागिने',
    categorySlug: 'jewellery',
    intro:
      'Traditional Maharashtrian pieces in artificial, imitation and traditional styles, next to everyday and bridal designs from across India.',
    groups: [
      {
        heading: 'Traditional Maharashtrian jewellery',
        featured: true,
        items: [
          { name: 'Nath', marathi: 'नथ', detail: 'The Maharashtrian pearl nose ring' },
          { name: 'Thushi', marathi: 'ठुशी', detail: 'A close-fitting choker of small beads' },
          { name: 'Kolhapuri Saaj', marathi: 'कोल्हापुरी साज', detail: 'A necklace of small charms, from Kolhapur' },
          { name: 'Mangalsutra', marathi: 'मंगळसूत्र', detail: 'Black-bead necklace for married women' },
          { name: 'Vajratik', marathi: 'वज्रटीक', detail: 'A short, studded choker' },
          { name: 'Chinchpeti', marathi: 'चिंचपेटी', detail: 'A pearl-and-stone choker' },
          { name: 'Bormal', marathi: 'बोरमाळ', detail: 'A long chain of round beads' },
          { name: 'Putali haar', marathi: 'पुतळी हार', detail: 'A necklace of coin pendants' },
          { name: 'Laxmi haar', marathi: 'लक्ष्मी हार', detail: 'Coins with the image of Lakshmi' },
          { name: 'Mohanmal', marathi: 'मोहनमाळ', detail: 'Layers of round beads' },
          { name: 'Ekdani', marathi: 'एकदाणी', detail: 'A single string of beads' },
          { name: 'Tanmani', marathi: 'तन्मणी', detail: 'Pearls with a pendant' },
          { name: 'Shindeshahi tode', marathi: 'शिंदेशाही तोडे', detail: 'Heavy traditional bangles' },
          { name: 'Patlya', marathi: 'पाटल्या', detail: 'Flat, broad bangles' },
          { name: 'Got', marathi: 'गोठ', detail: 'Plain round bangles worn with patlya' },
          { name: 'Vaki', marathi: 'वाकी', detail: 'An armlet for the upper arm' },
          { name: 'Bugadi', marathi: 'बुगडी', detail: 'Worn on the upper ear' },
          { name: 'Kudi', marathi: 'कुडी', detail: 'Clustered stone earrings' },
          { name: 'Karanphul', marathi: 'कर्णफुले', detail: 'Flower-shaped earrings' },
          { name: 'Kambarpatta', marathi: 'कंबरपट्टा', detail: 'A waist belt for the saree' },
          { name: 'Jodvi', marathi: 'जोडवी', detail: 'Toe rings' },
          { name: 'Painjan', marathi: 'पैंजण', detail: 'Anklets' },
          { name: 'Mundavalya', marathi: 'मुंडावळ्या', detail: 'Bridal strings worn on the forehead' },
          { name: 'Ambada pin', marathi: 'आंबाडा पिन', detail: 'An ornament for the hair bun' },
          { name: 'Halwyache dagine', marathi: 'हलव्याचे दागिने', detail: 'Sugar-bead jewellery for Sankranti' },
        ],
      },
      {
        heading: 'Styles and finishes',
        items: chips([
          'Temple jewellery',
          'Kundan',
          'Polki',
          'Meenakari',
          'Oxidised',
          'Pearl',
          'American diamond',
          'Antique gold-plated',
          'Kemp',
          'German silver',
          'Terracotta',
          'Silk thread',
          'Beaded',
          'Bridal sets',
        ]),
      },
      {
        heading: 'Pieces',
        items: chips([
          'Jhumka',
          'Chandbali',
          'Studs',
          'Maang tikka',
          'Matha patti',
          'Choker',
          'Long haar',
          'Bangles',
          'Kada',
          'Bajuband',
          'Rings',
          'Hair accessories',
          'Saree pins and brooches',
        ]),
      },
    ],
  },
  {
    id: 'dress-styles',
    name: 'Dresses and blouses',
    marathi: 'ड्रेस आणि ब्लाउज',
    categorySlug: 'dresses',
    intro: 'Ethnic, Indo-western and everyday wear, plus the blouse that finishes your saree.',
    groups: [
      {
        heading: 'Ethnic wear',
        items: chips([
          'Kurti',
          'Anarkali',
          'Straight kurta set',
          'A-line kurti',
          'Salwar suit',
          'Patiala suit',
          'Churidar set',
          'Palazzo set',
          'Sharara',
          'Gharara',
          'Lehenga choli',
          'Dhoti-pant set',
          'Dress material (unstitched)',
          'Dupatta',
          'Stole',
          'Shawl',
          'Ethnic jacket',
        ]),
      },
      {
        heading: 'Indo-western and everyday',
        items: chips([
          'Co-ord set',
          'Indo-western',
          'Gown',
          'Kaftan',
          'Tunic',
          'Tops',
          'Western dresses',
          'Shrug',
          'Jumpsuit',
          'Nightwear',
        ]),
      },
      {
        heading: 'Blouses',
        items: chips([
          'Readymade blouse',
          'Designer blouse',
          'Paithani blouse',
          'Khun blouse',
          'Maggam work blouse',
          'Mirror work blouse',
          'Embroidered blouse',
        ]),
      },
    ],
  },
  {
    id: 'home-decor-styles',
    name: 'Home decor',
    marathi: 'गृहसजावट',
    categorySlug: 'home-decor',
    intro: 'Everything for a festive Maharashtrian home, from the toran on the door to the cushions on the sofa.',
    groups: [
      {
        heading: 'For festivals and pooja',
        items: [
          { name: 'Toran', marathi: 'तोरण' },
          { name: 'Rangoli colours and stencils', marathi: 'रांगोळी' },
          { name: 'Diyas', marathi: 'पणती' },
          { name: 'Akash kandil', marathi: 'आकाशकंदील' },
          { name: 'Pooja thali', marathi: 'पूजा थाळी' },
          { name: 'Brass decor' },
          { name: 'Kalash decor', marathi: 'कलश' },
          { name: 'Urli' },
          { name: 'Artificial flowers and garlands' },
        ],
      },
      {
        heading: 'Walls and living room',
        items: chips([
          'Warli wall art',
          'Wall hangings',
          'Wall clocks',
          'Photo frames',
          'Mirrors',
          'Showpieces',
          'Lamps',
          'Candle stands',
          'Dreamcatchers',
          'Macramé',
          'Planters',
        ]),
      },
      {
        heading: 'Linen and kitchen',
        items: chips([
          'Bedsheets',
          'Cushion covers',
          'Table runners',
          'Curtains',
          'Doormats',
          'Storage baskets',
          'Serveware',
          'Jute decor',
        ]),
      },
    ],
  },
  {
    id: 'handmade-styles',
    name: 'Handmade and handicraft',
    marathi: 'हस्तकला',
    categorySlug: 'handmade',
    intro: 'Work made by hand, often by the woman behind the stall: gifts, art and everyday pieces.',
    groups: [
      {
        heading: 'Art',
        items: chips([
          'Warli painting',
          'Madhubani',
          'Mandala art',
          'Lippan art',
          'Resin art',
          'Quilling',
          'Hand-painted décor',
        ]),
      },
      {
        heading: 'Craft',
        items: chips([
          'Crochet',
          'Hand embroidery',
          'Clay and terracotta craft',
          'Bamboo craft',
          'Beadwork',
          'Fabric dolls',
          'Handmade paper products',
          'Greeting cards',
        ]),
      },
      {
        heading: 'Bags and gifts',
        items: chips([
          'Potli bags',
          'Clutches',
          'Handbags',
          'Jute bags',
          'Tote bags',
          'Handmade soaps',
          'Scented candles',
          'Keychains and fridge magnets',
          'Gift hampers',
          'Return gifts',
          'Rakhis',
        ]),
      },
    ],
  },
];

export const countItems = (line: ProductLine) => line.groups.reduce((sum, group) => sum + group.items.length, 0);
