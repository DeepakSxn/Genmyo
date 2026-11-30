import { Helmet } from "react-helmet-async";
import { useLocation } from "react-router-dom";

interface SEOProps {
  title: string;
  description: string;
  canonical?: string;
  ogType?: string;
  ogImage?: string;
  twitterCard?: string;
  /** When true, emit noindex (e.g. /crisis). */
  noindex?: boolean;
  jsonSchema?: Record<string, any> | Record<string, any>[];
  /** Page language (sets <html lang> and og:locale). Defaults to "en". */
  lang?: string;
  /** hreflang alternates, e.g. [{ hrefLang: "hi", path: "/hi/overthinking" }]. */
  alternates?: { hrefLang: string; path: string }[];
}

function buildDocumentTitle(title: string | undefined): string {
  if (!title) return "GenMyo";
  // Skip suffix when the page title already ends with the brand
  // ("… | GenMyo", "… - GenMyo", "… by GenMyo")
  if (/(?:[|-–-]\s*)?(?:by\s+)?GenMyo\s*$/i.test(title)) {
    return title;
  }
  return `${title} | GenMyo`;
}

export const SEO = ({
  title,
  description,
  canonical,
  ogType = "website",
  ogImage = "https://www.genmyo.ai/og-image.jpg",
  twitterCard = "summary_large_image",
  noindex = false,
  jsonSchema,
  lang = "en",
  alternates,
}: SEOProps) => {
  const location = useLocation();
  const siteUrl = "https://www.genmyo.ai";

  // Use the passed canonical route, or fall back to the current route path
  const routePath = canonical || location.pathname;
  const canonicalUrl = `${siteUrl}${routePath.startsWith("/") ? "" : "/"}${routePath}`;
  const documentTitle = buildDocumentTitle(title);
  const ogTitle = title || "GenMyo";

  return (
    <Helmet>
      <html lang={lang} />
      {/* Standard metadata tags */}
      <title>{documentTitle}</title>
      <meta name="description" content={description} />
      <meta name="robots" content={noindex ? "noindex, nofollow" : "index, follow"} />
      <link rel="canonical" href={canonicalUrl} />
      {alternates?.map((alt) => (
        <link
          key={alt.hrefLang}
          rel="alternate"
          hrefLang={alt.hrefLang}
          href={`${siteUrl}${alt.path}`}
        />
      ))}
      <meta property="og:locale" content={lang === "hi" ? "hi_IN" : "en_US"} />

      {/* Open Graph metadata */}
      <meta property="og:title" content={ogTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:type" content={ogType} />
      <meta property="og:image" content={ogImage} />
      <meta property="og:url" content={canonicalUrl} />
      <meta property="og:site_name" content="GenMyo" />

      {/* Twitter Card metadata */}
      <meta name="twitter:card" content={twitterCard} />
      <meta name="twitter:title" content={ogTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={ogImage} />

      {/* JSON-LD Schema */}
      {jsonSchema && (
        <script type="application/ld+json">
          {JSON.stringify(jsonSchema)}
        </script>
      )}
    </Helmet>
  );
};
