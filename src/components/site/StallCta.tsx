import { Link } from 'react-router-dom';
import { Phone } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { site } from '@/data/site';

type Props = {
  heading?: string;
  text?: string;
};

/** The yellow band inviting women entrepreneurs to book a stall. */
const StallCta = ({
  heading = 'Women entrepreneurs: book a stall',
  text = 'Sell sarees, dresses, jewellery, home decor or handmade products? Book a stall at the next AANGAN.',
}: Props) => (
  <section className="bg-primary text-primary-foreground">
    <div className="page-wrap flex flex-col items-start justify-between gap-8 py-14 md:flex-row md:items-center">
      <div className="max-w-xl">
        <h2 className="text-3xl md:text-4xl">{heading}</h2>
        <p className="mt-3 text-lg">{text}</p>
      </div>
      <div className="flex flex-col gap-3 sm:flex-row">
        <Button asChild variant="ink">
          <Link to="/book-a-stall">How to book a stall</Link>
        </Button>
        <Button asChild variant="outline" className="border-foreground/80 bg-transparent">
          <a href={`tel:${site.stallPhone.replace(/\s/g, '')}`}>
            <Phone aria-hidden="true" />
            Call {site.stallPhone}
          </a>
        </Button>
      </div>
    </div>
  </section>
);

export default StallCta;
