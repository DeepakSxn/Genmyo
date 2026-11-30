import { useLocation, Link } from "react-router-dom";
import { useEffect } from "react";
import { SEO } from "@/components/SEO";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-muted">
      <SEO
        title="Page not found"
        description="This page does not exist on GenMyo."
        canonical="/404"
        noindex
      />
      <div className="text-center px-6 max-w-md">
        <h1 className="mb-4 font-serif text-4xl font-medium text-foreground">404</h1>
        <p className="mb-8 text-xl text-muted-foreground">This page could not be found.</p>
        <nav className="flex flex-col gap-3 text-base" aria-label="Helpful links">
          <Link to="/" className="text-primary underline hover:text-primary/90">
            Home
          </Link>
          <Link to="/how-it-works" className="text-primary underline hover:text-primary/90">
            How it works
          </Link>
          <Link to="/join" className="text-primary underline hover:text-primary/90">
            Join on WhatsApp
          </Link>
          {/* /guides hub ships in P4; FAQ is the interim indexable help surface */}
          <Link to="/faq" className="text-primary underline hover:text-primary/90">
            FAQ
          </Link>
        </nav>
      </div>
    </div>
  );
};

export default NotFound;
