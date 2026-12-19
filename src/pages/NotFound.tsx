import { useLocation, Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import Seo from "@/components/Seo";
import { editionPath, getNextEdition } from "@/data/editions";
import { useNow } from "@/lib/useNow";

const NotFound = () => {
  const location = useLocation();
  const next = getNextEdition(useNow());

  return (
    <div className="page-wrap flex min-h-[60vh] flex-col items-start justify-center py-20">
      <Seo
        title="Page Not Found | Aangan Exhibition, Amravati & Akola"
        description="The page you are looking for does not exist or has moved. Head back to the Aangan Exhibition home page to find the next edition in Akola or Amravati."
        path={location.pathname}
        noindex
      />
      <p className="font-display text-7xl text-madder md:text-9xl">404</p>
      <h1 className="mt-2 text-3xl md:text-4xl">We can't find that page</h1>
      <p className="mt-4 max-w-md text-lg text-muted-foreground">
        The link may be old, or the page has moved. Head back home to find the next exhibition.
      </p>
      {next ? (
        <p className="mt-6 max-w-md text-lg">
          The next exhibition is the{" "}
          <Link to={editionPath(next)} className="font-semibold underline underline-offset-4 hover:text-madder">
            {next.name}, {next.city} ({next.shortDate})
          </Link>
          .
        </p>
      ) : null}
      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <Button asChild>
          <Link to="/">Back to home</Link>
        </Button>
        <Button asChild variant="outline">
          <Link to="/exhibitions">All exhibitions</Link>
        </Button>
      </div>
    </div>
  );
};

export default NotFound;
