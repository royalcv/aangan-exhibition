import { Link } from 'react-router-dom';
import { CalendarHeart, HandHeart, Phone, ShoppingBag, Sparkles, Store, Ticket, Users } from 'lucide-react';
import Seo from '@/components/Seo';
import GoogleReviewCta from '@/components/GoogleReviewCta';
import PageHero from '@/components/site/PageHero';
import ProductCatalogue from '@/components/site/ProductCatalogue';
import { organizationSchema, breadcrumbSchema } from '@/lib/structuredData';
import { site } from '@/data/site';

const organizers = [
  {
    name: 'Engg. Chaitanya D. Vidhale',
    position: 'Founder & Director',
    experience: '1+ years in cultural preservation',
    description: 'Welcome to Aangan Exhibition, a celebration of art, culture and togetherness.',
  },
  {
    name: 'Prof. Nikita D. Ghate',
    position: 'Founder & Managing Director',
    experience: '4+ years in heritage management',
    description: 'Welcome to Aangan Exhibition, where tradition meets creativity.',
  },
  {
    name: 'Prof. Yogesh P. Umak',
    position: 'Operations Manager',
    experience: '4+ years in event management',
    description: 'Step into Aangan Exhibition, a showcase of elegance and culture.',
  },
];

const members = [
  'Aashis D. Ghate',
  'Dnyaneshwar Ghate',
  'Nirmala Ghate',
  'Shubhangi Vidhale',
  'Dipak Vidhale',
  'Niyush Umak',
];

/** Quotable facts. Only what's confirmed: no made-up figures. */
const facts = [
  { label: 'What it is', value: 'A lifestyle and fashion exhibition made for women' },
  { label: 'Where', value: 'Amravati and Akola, Maharashtra (Vidarbha)' },
  { label: 'Started', value: '2024, in Amravati' },
  { label: 'Entry', value: 'Free for visitors' },
  {
    label: 'What you can buy',
    value: 'Sarees, dresses, jewellery (artificial, imitation, traditional), home decor, handmade and handicraft products',
  },
  { label: 'Who sells', value: 'Women entrepreneurs from Amravati, Akola and across Vidarbha' },
  {
    label: 'Venues',
    value: 'Abhiyanta Bhavan, Mehfil Inn and Hotel Aurtus in Amravati; Hotel Shagun, Jatharpeth Road, Akola',
  },
  { label: 'Stall bookings', value: site.stallPhone },
];

const forShoppers = [
  { icon: Ticket, text: 'Free entry, every edition. Walk in, no ticket needed.' },
  {
    icon: ShoppingBag,
    text: 'Sarees, jewellery, dresses, home decor and handmade work under one roof, so one visit covers the whole list.',
  },
  {
    icon: HandHeart,
    text: 'Buy straight from the woman who runs the business. Ask about the fabric, the fit or the finish, and compare stalls side by side.',
  },
  {
    icon: CalendarHeart,
    text: 'Editions timed for Makar Sankranti shopping and the wedding season.',
  },
];

const forSellers = [
  { icon: Users, text: 'Meet women shoppers face to face, and turn first-time buyers into regular customers.' },
  { icon: Store, text: 'Sell alongside other women-led businesses and grow your network with every edition.' },
  { icon: Sparkles, text: 'See which stalls are free on the live stall map before you call.' },
  {
    icon: Phone,
    text: (
      <>
        Book with one call to <span className="whitespace-nowrap">{site.stallPhone}</span>.
      </>
    ),
  },
];

// A real sequence, so this is the one place on the site where ordered markers belong.
const journey = [
  { year: '2024', milestone: 'Aangan Exhibition was born.' },
  { year: '8+', milestone: 'Successful editions, connecting thousands of visitors with local businesses.' },
  { year: '800+', milestone: 'Brands and exhibitors.' },
  { year: '2026', milestone: 'Celebrated 1,50,000+ visitors.' },
];

const linkClass = 'font-semibold underline underline-offset-4 hover:text-madder';

const About = () => (
  <>
    <Seo
      title="About Aangan Exhibition | Women Entrepreneurs of Amravati"
      description="Aangan Exhibition empowers women entrepreneurs and celebrates the culture of Amravati & Vidarbha. Meet the team behind 8+ editions and 1,50,000+ visitors."
      path="/about"
      keywords="Aangan Exhibition Amravati, best exhibition in Amravati, exhibition organizers Amravati, women entrepreneurs Vidarbha, cultural exhibition history Amravati"
      structuredData={[
        organizationSchema,
        breadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'About', path: '/about' },
        ]),
      ]}
    />

    <PageHero
      eyebrow="आंगण – The Grand Exhibition"
      title="About Aangan Exhibition"
      intro="A festive courtyard for the women of Vidarbha, where women entrepreneurs meet the women who shop with them. Sarees, jewellery, fashion, home decor and handmade work, all under one roof, with free entry."
      crumbs={[
        { name: 'Home', path: '/' },
        { name: 'About', path: '/about' },
      ]}
    />

    {/* Story: the name, then what AANGAN is. */}
    <section className="page-wrap grid gap-10 py-16 md:grid-cols-[2fr_3fr] md:gap-16 md:py-24" aria-labelledby="story-heading">
      <div>
        <h2 id="story-heading" className="text-3xl md:text-5xl">
          Why we call it <span className="text-madder">AANGAN</span>
        </h2>
        <p className="mt-6 font-display text-5xl leading-tight text-madder md:text-7xl" lang="mr">
          आंगण
        </p>
        <p className="mt-2 text-muted-foreground">aangan: the courtyard of a Marathi home</p>
      </div>
      <div className="space-y-5 text-lg">
        <p>
          In a Marathi home, the <em>aangan</em> is where the day begins. It’s where the morning rangoli is drawn,
          where neighbours stop to talk, and where every festival starts. It’s open, it’s welcoming, and it belongs to
          the women of the house.
        </p>
        <p>
          That’s the feeling we wanted to bring to an exhibition. AANGAN – The Grand Exhibition started in Amravati in
          2024 as a place where women entrepreneurs could set up their stalls and women shoppers could find everything
          they love in one visit: Paithani and cotton sarees, Nath and Thushi, kurtis and blouses, torans and handmade
          gifts.
        </p>
        <p>
          Today AANGAN holds editions at Abhiyanta Bhavan, Mehfil Inn and Hotel Aurtus in Amravati, and at Hotel
          Shagun in Akola. Every edition is free to visit, and every stall is run by a woman building her own business.
        </p>
      </div>
    </section>

    {/* Plain facts, one per line, so search engines and AI assistants can quote them accurately. */}
    <section className="ink-band on-ink" aria-labelledby="facts-heading">
      <div className="page-wrap py-16 md:py-20">
        <h2 id="facts-heading" className="text-3xl text-primary md:text-5xl">
          AANGAN at a glance
        </h2>
        <p className="mt-5 max-w-prose text-lg text-white/85">
          AANGAN – The Grand Exhibition is a lifestyle and fashion exhibition for women, held in Amravati and Akola,
          Maharashtra. Entry is free.
        </p>
        <dl className="mt-8 grid gap-x-12 sm:grid-cols-2">
          {facts.map((fact) => (
            <div key={fact.label} className="border-b border-white/20 py-4">
              <dt className="text-sm font-semibold uppercase tracking-wide text-primary">{fact.label}</dt>
              <dd className="mt-1 text-lg">{fact.value}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-8 text-lg">
          See{' '}
          <Link to="/exhibitions" className="font-semibold underline underline-offset-4 hover:text-primary">
            upcoming exhibitions
          </Link>
          , read the{' '}
          <Link to="/faq" className="font-semibold underline underline-offset-4 hover:text-primary">
            FAQ
          </Link>{' '}
          or{' '}
          <Link to="/book-a-stall" className="font-semibold underline underline-offset-4 hover:text-primary">
            book a stall
          </Link>
          .
        </p>
      </div>
      <div className="dot-rule" aria-hidden="true" />
    </section>

    <ProductCatalogue />

    {/* Two audiences, side by side. */}
    <section className="page-wrap py-16 md:py-24" aria-labelledby="who-heading">
      <h2 id="who-heading" className="max-w-3xl text-3xl md:text-5xl">
        Made for women who shop, and women who sell
      </h2>
      <div className="mt-10 grid gap-8 md:grid-cols-2">
        <div className="flex flex-col rounded-lg border-2 border-foreground/80 bg-card p-6 md:p-8">
          <h3 className="text-2xl text-madder md:text-3xl">For shoppers</h3>
          <ul className="mt-6 space-y-5">
            {forShoppers.map(({ icon: Icon, text }, index) => (
              <li key={index} className="flex gap-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary">
                  <Icon className="h-5 w-5 text-primary-foreground" aria-hidden="true" />
                </span>
                <p className="pt-1.5 text-lg">{text}</p>
              </li>
            ))}
          </ul>
          <Link to="/exhibitions" className={`mt-auto inline-flex min-h-11 items-center self-start pt-8 ${linkClass}`}>
            See upcoming exhibitions
          </Link>
        </div>
        <div className="flex flex-col rounded-lg border-2 border-foreground/80 bg-card p-6 md:p-8">
          <h3 className="text-2xl text-madder md:text-3xl">For women entrepreneurs</h3>
          <ul className="mt-6 space-y-5">
            {forSellers.map(({ icon: Icon, text }, index) => (
              <li key={index} className="flex gap-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-secondary">
                  <Icon className="h-5 w-5 text-secondary-foreground" aria-hidden="true" />
                </span>
                <p className="pt-1.5 text-lg">{text}</p>
              </li>
            ))}
          </ul>
          <Link to="/book-a-stall" className={`mt-auto inline-flex min-h-11 items-center self-start pt-8 ${linkClass}`}>
            How to book a stall
          </Link>
        </div>
      </div>
    </section>

    <section className="bg-accent" aria-label="Mission and vision">
      <div className="page-wrap grid gap-12 py-16 md:grid-cols-2 md:gap-16 md:py-24">
        <div>
          <h2 className="text-3xl text-madder md:text-4xl">Our mission</h2>
          <p className="mt-4 text-lg">
            To give the women entrepreneurs of Amravati, Akola and Vidarbha a stage to grow their business, and to give
            women shoppers one welcoming place to find sarees, jewellery, fashion and handmade work, straight from the
            women who make and sell it. Along the way, we celebrate the crafts and culture of Maharashtra.
          </p>
        </div>
        <div>
          <h2 className="text-3xl text-madder md:text-4xl">Our vision</h2>
          <p className="mt-4 text-lg">
            An exhibition every woman in Vidarbha looks forward to: a festive courtyard where a Paithani and a Nauvari
            sit next to new labels and handmade ideas, and where every woman entrepreneur finds her first customers,
            and then her next ones.
          </p>
        </div>
      </div>
    </section>

    <section className="bg-muted" aria-labelledby="journey-heading">
      <div className="page-wrap py-16 md:py-24">
        <h2 id="journey-heading" className="text-3xl md:text-5xl">
          Our journey
        </h2>
        <ol className="relative mt-12 max-w-3xl border-l-2 border-foreground/80 pl-8 md:pl-12">
          {journey.map((step) => (
            <li key={step.year} className="relative pb-10 last:pb-0">
              <span
                className="absolute -left-[41px] top-2 h-4 w-4 rounded-full border-2 border-foreground/80 bg-primary md:-left-[57px]"
                aria-hidden="true"
              />
              <p className="font-display text-4xl text-madder">{step.year}</p>
              <p className="mt-1 text-lg">{step.milestone}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>

    <section className="page-wrap py-16 md:py-24" aria-labelledby="organizers-heading">
      <h2 id="organizers-heading" className="text-3xl md:text-5xl">
        The people behind Aangan
      </h2>
      <ul className="mt-10 grid gap-10 md:grid-cols-3">
        {organizers.map((person) => (
          <li key={person.name} className="border-t-2 border-foreground/80 pt-5">
            <h3 className="text-2xl">{person.name}</h3>
            <p className="mt-1 font-semibold text-madder">{person.position}</p>
            <p className="text-sm text-muted-foreground">{person.experience}</p>
            <p className="mt-4">{person.description}</p>
          </li>
        ))}
      </ul>

      <h3 className="mt-16 text-2xl">Team members</h3>
      <ul className="mt-4 grid gap-x-10 sm:grid-cols-2 lg:grid-cols-3">
        {members.map((member) => (
          <li key={member} className="border-b border-border py-3 text-lg">
            {member}
          </li>
        ))}
      </ul>
    </section>

    <GoogleReviewCta />
  </>
);

export default About;
