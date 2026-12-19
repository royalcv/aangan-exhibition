type Props = {
  /** What Google Maps searches for, e.g. "Hotel Shagun, Jatharpeth Road, Akola". */
  query: string;
  /** Accessible name for the frame, e.g. "Map: Hotel Shagun, Akola". */
  title: string;
};

/**
 * An embedded Google Map of a venue. Loads only when scrolled near (loading="lazy"), so it costs
 * nothing on first paint. Needs frame-src https://www.google.com in the CSP (netlify.toml).
 */
const MapEmbed = ({ query, title }: Props) => (
  <div className="aspect-[4/3] w-full overflow-hidden rounded-2xl border-2 border-foreground/80 bg-muted sm:aspect-[16/9]">
    <iframe
      src={`https://www.google.com/maps?q=${encodeURIComponent(query)}&output=embed`}
      title={title}
      loading="lazy"
      referrerPolicy="no-referrer-when-downgrade"
      className="h-full w-full border-0"
      allowFullScreen
    />
  </div>
);

export default MapEmbed;
