import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

export type Crumb = { name: string; path: string };

type Props = {
  title: ReactNode;
  /** Plain-language summary under the heading. */
  intro?: ReactNode;
  /** Small line above the heading, e.g. the edition name. */
  eyebrow?: ReactNode;
  /** Trail from Home to this page; the last crumb is the current page. */
  crumbs?: Crumb[];
  children?: ReactNode;
};

/** The dark header band at the top of content pages, with an optional visible breadcrumb trail. */
const PageHero = ({ title, intro, eyebrow, crumbs, children }: Props) => (
  <section className="ink-band on-ink">
    <div className="page-wrap py-14 md:py-20">
      {crumbs && crumbs.length > 1 ? (
        <nav aria-label="Breadcrumb" className="mb-6">
          <ol className="flex flex-wrap items-center gap-x-2 text-sm text-white/75">
            {crumbs.map((crumb, index) => {
              const last = index === crumbs.length - 1;
              return (
                <li key={crumb.path} className="flex items-center gap-2">
                  {last ? (
                    <span aria-current="page" className="text-white">
                      {crumb.name}
                    </span>
                  ) : (
                    <>
                      <Link to={crumb.path} className="inline-flex min-h-11 items-center hover:text-primary">
                        {crumb.name}
                      </Link>
                      <ChevronRight className="h-4 w-4" aria-hidden="true" />
                    </>
                  )}
                </li>
              );
            })}
          </ol>
        </nav>
      ) : null}
      {eyebrow ? <p className="font-display text-xl text-primary">{eyebrow}</p> : null}
      <h1 className="mt-2 max-w-3xl text-4xl text-primary md:text-6xl">{title}</h1>
      {intro ? <p className="mt-5 max-w-2xl text-lg text-white/85 md:text-xl">{intro}</p> : null}
      {children}
    </div>
    <div className="dot-rule" aria-hidden="true" />
  </section>
);

export default PageHero;
