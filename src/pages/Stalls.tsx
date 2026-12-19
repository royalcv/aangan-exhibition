import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Bookmark, CalendarDays, CheckCircle2, Lock, MapPin, RefreshCw, TriangleAlert } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Seo from '@/components/Seo';
import WhatsAppButton, { WhatsAppIcon } from '@/components/WhatsAppButton';
import { fullVenue, stallsEdition, type Edition } from '@/data/editions';
import { site } from '@/data/site';
import { groupStalls, type Stall, type StallFeed } from '@/lib/stalls';
import { breadcrumbSchema, organizationSchema } from '@/lib/structuredData';
import { cn } from '@/lib/utils';

type Filter = 'all' | 'available' | 'booked' | 'reserved';
type State = { kind: 'loading' } | { kind: 'error' } | { kind: 'ready'; feed: StallFeed; checkedAt: Date };

/** Re-check when the visitor comes back to the tab after this long. */
const STALE_AFTER_MS = 60_000;

const bookingLink = (edition: Edition, stall: string) =>
  `${site.whatsapp}?text=${encodeURIComponent(
    `Hi Aangan! I'd like to book stall ${stall} at the ${edition.name} (${edition.dateLabel}). Is it still available?`,
  )}`;

const timeFormat = new Intl.DateTimeFormat('en-IN', { hour: 'numeric', minute: '2-digit' });

// "All" has no count: the total number of stalls isn't shown.
const filters: { value: Filter; label: string; count?: (feed: StallFeed) => number }[] = [
  { value: 'all', label: 'All' },
  { value: 'available', label: 'Available', count: (feed) => feed.available },
  { value: 'booked', label: 'Booked', count: (feed) => feed.booked },
  // Only shown when the sheet has a reserved stall (see visibleFilters).
  { value: 'reserved', label: 'Reserved', count: (feed) => feed.reserved ?? 0 },
];

const gridClass = 'grid grid-cols-2 gap-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 xl:grid-cols-8';

/**
 * A booked stall: the tile is sharp, only the number is blurred. The number is a stand-in sent by
 * the server (W1 arrives as W8), so the real one can't be read from the page or its source.
 */
const BookedTile = ({ stall }: { stall: Stall }) => (
  <li className="flex min-h-24 flex-col justify-between rounded-xl border-2 border-border bg-muted/60 p-3 text-muted-foreground">
    <span className="select-none font-display text-2xl leading-none blur-[3px]" aria-hidden="true">
      {stall.stall}
    </span>
    <span className="mt-3 inline-flex items-center gap-1.5 whitespace-nowrap text-sm font-semibold">
      <Lock className="h-4 w-4 shrink-0" aria-hidden="true" />
      Booked
      <span className="sr-only"> stall</span>
    </span>
  </li>
);

/**
 * A reserved stall: held for someone, so it can't be booked. Like a booked tile (number blurred,
 * masked on the server), with a dashed border and its own label.
 */
const ReservedTile = ({ stall }: { stall: Stall }) => (
  <li className="flex min-h-24 flex-col justify-between rounded-xl border-2 border-dashed border-foreground/40 bg-muted/40 p-3 text-muted-foreground">
    <span className="select-none font-display text-2xl leading-none blur-[3px]" aria-hidden="true">
      {stall.stall}
    </span>
    <span className="mt-3 inline-flex items-center gap-1.5 whitespace-nowrap text-sm font-semibold">
      <Bookmark className="h-4 w-4 shrink-0" aria-hidden="true" />
      Reserved
      <span className="sr-only"> stall</span>
    </span>
  </li>
);

const StallTile = ({ stall, edition }: { stall: Stall; edition: Edition }) =>
  stall.status === 'booked' ? (
    <BookedTile stall={stall} />
  ) : stall.status === 'reserved' ? (
    <ReservedTile stall={stall} />
  ) : (
    <li>
      <a
        href={bookingLink(edition, stall.stall)}
        target="_blank"
        rel="noopener noreferrer"
        className="group flex h-full min-h-24 flex-col justify-between rounded-xl border-2 border-primary bg-primary/15 p-3 transition-colors duration-200 hover:bg-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
      >
        <span className="font-display text-2xl leading-none">{stall.stall}</span>
        <span className="mt-3 inline-flex items-center gap-1.5 whitespace-nowrap text-sm font-semibold">
          <WhatsAppIcon className="h-4 w-4 shrink-0" />
          Book Now
          <span className="sr-only">
            {' '}
            stall {stall.stall}, available, on WhatsApp (opens in a new tab)
          </span>
        </span>
      </a>
    </li>
  );

const SkeletonGrid = () => (
  <ul className={cn(gridClass, 'mt-6')} aria-hidden="true">
    {Array.from({ length: 16 }, (_, index) => (
      <li key={index} className="min-h-24 animate-pulse rounded-xl bg-muted motion-reduce:animate-none" />
    ))}
  </ul>
);

/** The stall availability page for one edition: /stalls (Amravati) or /stalls/akola. */
const Stalls = ({ edition: EVENT = stallsEdition }: { edition?: Edition }) => {
  const [state, setState] = useState<State>({ kind: 'loading' });
  const [filter, setFilter] = useState<Filter | null>(null);
  const [refreshing, setRefreshing] = useState(false);
  const checkedAt = useRef(0);

  const load = useCallback(async () => {
    setRefreshing(true);
    try {
      const response = await fetch(EVENT.stallsFeed ?? '/api/stalls', { headers: { Accept: 'application/json' } });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      const feed = (await response.json()) as StallFeed;
      checkedAt.current = Date.now();
      setState({ kind: 'ready', feed, checkedAt: new Date() });
    } catch {
      // Keep showing the last good list if a refresh fails; only show the error when there's nothing.
      setState((previous) => (previous.kind === 'ready' ? previous : { kind: 'error' }));
    } finally {
      setRefreshing(false);
    }
  }, [EVENT.stallsFeed]);

  useEffect(() => {
    void load();
    const onVisible = () => {
      if (document.visibilityState === 'visible' && Date.now() - checkedAt.current > STALE_AFTER_MS) void load();
    };
    document.addEventListener('visibilitychange', onVisible);
    return () => document.removeEventListener('visibilitychange', onVisible);
  }, [load]);

  const feed = state.kind === 'ready' ? state.feed : null;
  const activeFilter: Filter = filter ?? 'all';
  const groups = useMemo(
    () =>
      feed
        ? groupStalls(feed.stalls)
            .map((group) => ({
              ...group,
              available: group.stalls.filter((stall) => stall.status === 'available').length,
              shown: group.stalls.filter((stall) => activeFilter === 'all' || stall.status === activeFilter),
            }))
            .filter((group) => group.shown.length > 0)
        : [],
    [feed, activeFilter],
  );
  const canBook = (activeFilter === 'all' || activeFilter === 'available') && (feed?.available ?? 0) > 0;
  const visibleFilters = filters.filter((option) => option.value !== 'reserved' || (feed?.reserved ?? 0) > 0);

  return (
    <>
      <Seo
        title={`Stall Availability | Aangan Makar Sankranti, ${EVENT.city}`}
        description={`See which exhibitor stalls are free at Aangan’s ${EVENT.name}, ${EVENT.dateLabel}, ${EVENT.venue}, ${EVENT.city}. Book on WhatsApp.`}
        path={EVENT.stallsPage ?? '/stalls'}
        keywords={`Aangan stall booking, exhibition stall ${EVENT.city}, book stall ${EVENT.city} exhibition, Makar Sankranti exhibition ${EVENT.city}, exhibitor stall Vidarbha`}
        structuredData={[
          organizationSchema,
          breadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Stall availability', path: '/stalls' },
            { name: EVENT.city, path: EVENT.stallsPage ?? '/stalls' },
          ]),
        ]}
      />

      {/* Header band */}
      <section className="ink-band on-ink" aria-labelledby="stalls-title">
        <div className="page-wrap grid gap-10 py-14 md:grid-cols-[3fr_2fr] md:items-end md:py-20">
          <div>
            <Link
              to="/stalls"
              className="mb-6 inline-flex min-h-11 items-center gap-2 font-semibold text-white/80 transition-colors hover:text-primary"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              Choose another exhibition
            </Link>
            <p className="font-display text-xl text-primary">
              {EVENT.name}, {EVENT.city}
            </p>
            <h1 id="stalls-title" className="mt-2 text-4xl text-white md:text-6xl">
              Stall availability
            </h1>
            <ul className="mt-6 space-y-2 text-lg text-white/90">
              <li className="flex items-start gap-3">
                <CalendarDays className="mt-1 h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
                <span className="sr-only">Dates: </span>
                <time dateTime={EVENT.startDate}>{EVENT.dateLabel}</time>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="mt-1 h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
                <span className="sr-only">Venue: </span>
                <span>{fullVenue(EVENT)}</span>
              </li>
            </ul>
          </div>

          {/* Live summary: announced to screen readers when it changes. */}
          <div aria-live="polite" aria-busy={state.kind === 'loading'} className="text-center">
            {feed ? (
              <>
                <p className="font-display text-6xl leading-none text-primary md:text-7xl">{feed.available}</p>
                <p className="mt-3 text-lg text-white">
                  {feed.available === 0
                    ? 'All stalls are booked.'
                    : `${feed.available === 1 ? 'stall' : 'stalls'} still available`}
                </p>
              </>
            ) : state.kind === 'loading' ? (
              <p className="text-lg text-white/80">Checking the booking sheet…</p>
            ) : null}
          </div>
        </div>
      </section>

      <section className="page-wrap py-12 md:py-16" aria-label="Stalls">
        {state.kind === 'error' ? (
          <div role="alert" className="max-w-xl rounded-2xl border-2 border-destructive/40 p-6">
            <p className="flex items-center gap-2 text-xl font-semibold">
              <TriangleAlert className="h-6 w-6 text-destructive" aria-hidden="true" />
              We couldn’t load the stall list
            </p>
            <p className="mt-2 text-muted-foreground">
              Please try again, or message us and we’ll tell you which stalls are free.
            </p>
            <div className="mt-5 flex flex-col gap-3 sm:flex-row">
              <Button variant="outline" onClick={() => void load()} disabled={refreshing}>
                <RefreshCw className={cn(refreshing && 'animate-spin motion-reduce:animate-none')} aria-hidden="true" />
                Try again
              </Button>
              <WhatsAppButton label="Ask on WhatsApp" />
            </div>
          </div>
        ) : (
          <>
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div role="group" aria-label="Show stalls" className="flex flex-wrap gap-2">
                {visibleFilters.map((option) => (
                  <button
                    key={option.value}
                    type="button"
                    aria-pressed={activeFilter === option.value}
                    disabled={!feed}
                    onClick={() => setFilter(option.value)}
                    className={cn(
                      'inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full border-2 px-4 font-semibold transition-colors duration-200 disabled:cursor-default disabled:opacity-50',
                      activeFilter === option.value
                        ? 'border-foreground bg-foreground text-background'
                        : 'border-border hover:border-foreground',
                    )}
                  >
                    {option.label}
                    {feed && option.count ? <span className="tabular-nums opacity-75">{option.count(feed)}</span> : null}
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-3 text-sm text-muted-foreground">
                {state.kind === 'ready' ? <span>Checked at {timeFormat.format(state.checkedAt)}</span> : null}
                <Button variant="ghost" size="sm" onClick={() => void load()} disabled={refreshing}>
                  <RefreshCw className={cn(refreshing && 'animate-spin motion-reduce:animate-none')} aria-hidden="true" />
                  Refresh
                </Button>
              </div>
            </div>

            {feed ? (
              <>
                {canBook ? (
                  <p className="mt-6 flex items-center gap-2 text-muted-foreground">
                    <CheckCircle2 className="h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
                    Tap an available stall to book it on WhatsApp. We’ll confirm it with you.
                  </p>
                ) : null}

                {(activeFilter === 'all' || activeFilter === 'available') && feed.available === 0 ? (
                  <p className="mt-10 text-lg">
                    Every stall is booked for this exhibition. Message us to join the waiting list.
                  </p>
                ) : null}
                {activeFilter === 'booked' && feed.booked === 0 ? (
                  <p className="mt-10 text-lg">No stalls are booked yet.</p>
                ) : null}

                {groups.map((group) => {
                  const headingId = `stalls-${group.prefix}`;
                  return (
                    <div key={group.prefix} className="mt-10" role="region" aria-labelledby={headingId}>
                      <h2 id={headingId} className="flex flex-wrap items-baseline gap-x-3 text-2xl">
                        {group.prefix} stalls
                        <span className="text-base font-normal text-muted-foreground">
                          {activeFilter === 'booked' || activeFilter === 'reserved'
                            ? `${group.shown.length} ${activeFilter}`
                            : `${group.available} available`}
                        </span>
                      </h2>
                      <ul className={cn(gridClass, 'mt-4')}>
                        {group.shown.map((stall, index) => (
                          // Index too: masked booked stalls share a label, and the sheet can repeat a number.
                          <StallTile key={`${stall.stall}-${index}`} stall={stall} edition={EVENT} />
                        ))}
                      </ul>
                    </div>
                  );
                })}
              </>
            ) : (
              <SkeletonGrid />
            )}
          </>
        )}
      </section>

      {/* Help band */}
      <section className="bg-primary text-primary-foreground">
        <div className="page-wrap flex flex-col items-start justify-between gap-8 py-14 md:flex-row md:items-center">
          <div className="max-w-xl">
            <h2 className="text-3xl md:text-4xl">Questions about a stall?</h2>
            <p className="mt-3 text-lg">Ask us about sizes, pricing and what you can sell.</p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Button asChild variant="ink">
              <Link to="/contact">Contact us</Link>
            </Button>
            <WhatsAppButton />
          </div>
        </div>
      </section>
    </>
  );
};

export default Stalls;
