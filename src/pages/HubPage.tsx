import { Link, Navigate } from "react-router-dom";
import { MotionConfig } from "framer-motion";
import { ArrowUpRight, MessageCircle, Plus } from "lucide-react";
import Layout from "@/components/Layout";
import { SEO } from "@/components/SEO";
import { ThoughtMark } from "@/components/guide/ThoughtKnot";
import { GuideToc, ReadingProgress } from "@/components/guide/GuideMotion";
import { hubPages, type HubPageData } from "@/data/hubPages";

const SITE_URL = "https://www.genmyo.ai";

function buildSchema(page: HubPageData) {
  const url = `${SITE_URL}${page.path}`;
  const items = page.groups.flatMap((g) => g.items);

  const schemas: Record<string, unknown>[] = [
    {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      "@id": `${url}#collection`,
      name: page.metaTitle,
      description: page.metaDescription,
      url,
      inLanguage: "en",
      dateModified: page.dateModified,
      keywords: page.keywords.join(", "),
      isPartOf: { "@type": "WebSite", "@id": `${SITE_URL}/#website`, url: `${SITE_URL}/` },
      publisher: { "@type": "Organization", "@id": `${SITE_URL}/#organization`, name: "GenMyo" },
      ...(page.answer ? { abstract: page.answer } : {}),
      mainEntity: {
        "@type": "ItemList",
        numberOfItems: items.length,
        itemListElement: items.map((item, i) => ({
          "@type": "ListItem",
          position: i + 1,
          name: item.title,
          url: `${SITE_URL}${item.href}`,
        })),
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
        { "@type": "ListItem", position: 2, name: page.breadcrumb, item: url },
      ],
    },
  ];

  if (page.faqs.length) {
    schemas.push({
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "@id": `${url}#faq`,
      mainEntity: page.faqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    });
  }

  return schemas;
}

const sectionHeading =
  "mb-3 font-serif text-[1.9rem] font-medium leading-[1.15] text-foreground md:text-[2.35rem]";

interface HubPageProps {
  path: string;
}

const HubPage = ({ path }: HubPageProps) => {
  const page = hubPages[path];
  if (!page) return <Navigate to="/404" replace />;

  const itemCount = page.groups.reduce((n, g) => n + g.items.length, 0);
  const questionCount = page.questionSets?.sets.reduce((n, s) => n + s.questions.length, 0) ?? 0;
  const tocItems = [
    ...(page.howTo ? [{ id: "how-to-use", label: page.howTo.title }] : []),
    ...(page.questionSets ? [{ id: page.questionSets.id, label: page.questionSets.title }] : []),
    ...page.groups.map((g) => ({ id: g.id, label: g.title })),
    ...(page.faqs.length ? [{ id: "faq", label: "Frequently asked questions" }] : []),
  ];

  return (
    <Layout showFAQ={false}>
      <SEO title={page.metaTitle} description={page.metaDescription} jsonSchema={buildSchema(page)} />

      <MotionConfig reducedMotion="user">
        <ReadingProgress />

        {/* ------------------------------------------------------------ Hero */}
        <header className="relative -mt-[var(--site-nav-h)] overflow-hidden bg-hero-dark text-primary-foreground">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0"
            style={{ background: "radial-gradient(45% 60% at 82% 40%, hsl(var(--gold) / 0.10), transparent 70%)" }}
          />
          <div
            className={`relative mx-auto max-w-6xl px-6 pt-32 md:px-12 xl:pt-28 ${page.answer ? "pb-32" : "pb-20"}`}
          >
            <nav aria-label="Breadcrumb" className="mb-8 text-sm text-primary-foreground/55">
              <ol className="flex flex-wrap items-center gap-2">
                <li>
                  <Link to="/" className="transition-colors hover:text-primary-foreground">
                    Home
                  </Link>
                </li>
                <li aria-hidden className="text-primary-foreground/30">
                  /
                </li>
                <li aria-current="page" className="text-primary-foreground/80">
                  {page.breadcrumb}
                </li>
              </ol>
            </nav>

            <div className="grid items-end gap-10 lg:grid-cols-12">
              <div className="lg:col-span-8">
                <h1 className="font-serif text-[2.8rem] font-medium leading-[1.02] tracking-[-0.01em] sm:text-6xl lg:text-[4.4rem]">
                  {page.h1}
                </h1>
                {page.deck && (
                  <p className="mt-3 font-serif text-2xl font-light italic leading-snug text-primary-foreground/75 sm:text-3xl">
                    {page.deck}
                  </p>
                )}
                <p className="mt-7 max-w-xl text-base leading-relaxed text-primary-foreground/70 md:text-lg">
                  {page.subtitle}
                </p>
              </div>

              {/* Quiet inventory: what's in this hub */}
              <dl className="flex gap-10 lg:col-span-4 lg:justify-end">
                {questionCount > 0 && (
                  <div>
                    <dd className="font-serif text-5xl text-gold">{questionCount}</dd>
                    <dt className="mt-1 text-sm text-primary-foreground/55">questions on this page</dt>
                  </div>
                )}
                <div>
                  <dd className="font-serif text-5xl text-gold">{itemCount}</dd>
                  <dt className="mt-1 text-sm text-primary-foreground/55">
                    {questionCount > 0 ? "sets and guided reflections" : `pages in ${page.groups.length} topics`}
                  </dt>
                </div>
              </dl>
            </div>
          </div>
        </header>

        {/* ---------------------------------------------------- Short answer */}
        {page.answer && (
          <div className="relative z-10 mx-auto -mt-20 max-w-4xl px-4 sm:px-6">
            <section
              aria-label="The short answer"
              className="rounded-[1.75rem] border border-border/80 bg-background p-7 shadow-[0_30px_60px_-30px_hsl(30_25%_15%/0.35)] md:p-10"
            >
              <p className="mb-4 font-serif text-lg italic text-[#B0703E]">The short answer</p>
              <p className="font-serif text-[1.35rem] leading-[1.5] text-foreground md:text-[1.6rem]">{page.answer}</p>
            </section>
          </div>
        )}

        {/* ------------------------------------------------------------ Body */}
        <div className="mx-auto grid max-w-6xl gap-12 px-6 pb-24 pt-16 md:px-12 lg:grid-cols-[14rem_minmax(0,1fr)] lg:gap-16 lg:pt-20">
          <aside className="hidden lg:block">
            <div className="sticky top-28">
              <GuideToc items={tocItems} title="On this page" />
            </div>
          </aside>

          <div className="min-w-0">
            {page.howTo && (
              <section id="how-to-use" className="mb-16 max-w-[42rem] scroll-mt-28">
                <h2 className={sectionHeading}>{page.howTo.title}</h2>
                <ol className="mt-6 space-y-4">
                  {page.howTo.steps.map((s, i) => (
                    <li key={s} className="grid grid-cols-[32px_1fr] gap-4">
                      <span
                        aria-hidden
                        className="flex h-8 w-8 items-center justify-center rounded-full border border-gold/60 font-serif text-base text-foreground"
                      >
                        {i + 1}
                      </span>
                      <p className="pt-1 leading-relaxed text-muted-foreground">{s}</p>
                    </li>
                  ))}
                </ol>
              </section>
            )}

            {page.questionSets && (
              <section id={page.questionSets.id} className="mb-20 scroll-mt-28">
                <h2 className={sectionHeading}>{page.questionSets.title}</h2>
                <p className="mb-10 max-w-[42rem] text-muted-foreground">{page.questionSets.intro}</p>
                <div className="grid gap-x-12 gap-y-12 md:grid-cols-2">
                  {page.questionSets.sets.map((set) => (
                    <div key={set.title}>
                      <h3 className="mb-4 border-b border-foreground/80 pb-2 font-serif text-2xl font-medium text-foreground">
                        {set.title}
                      </h3>
                      <ol className="space-y-3">
                        {set.questions.map((q) => (
                          <li key={q} className="font-serif text-[1.15rem] leading-snug text-foreground/90">
                            {q}
                          </li>
                        ))}
                      </ol>
                    </div>
                  ))}

                  {/* Prompt to be asked instead of reading */}
                  <aside className="flex flex-col justify-between rounded-[1.75rem] bg-hero-dark p-8 text-primary-foreground">
                    <div>
                      <ThoughtMark className="mb-6 h-6 w-16 text-primary-foreground" />
                      <p className="font-serif text-2xl leading-snug">Rather be asked than read a list?</p>
                      <p className="mt-3 leading-relaxed text-primary-foreground/70">
                        The Mirror asks one of these at a time inside WhatsApp, and waits for your answer.
                      </p>
                    </div>
                    <Link
                      to="/join?context=self-reflection-questions"
                      data-cta-location="hub_inline"
                      className="mt-8 inline-flex w-fit items-center gap-2 rounded-full bg-gold px-6 py-3 text-sm font-medium text-gold-foreground transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-black"
                    >
                      <MessageCircle size={16} aria-hidden />
                      Try a 2-minute guided reflection
                    </Link>
                  </aside>
                </div>
              </section>
            )}

            {page.groups.map((group) => (
              <section key={group.id} id={group.id} className="mb-16 scroll-mt-28">
                <div className="mb-6 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                  <h2 className={sectionHeading}>{group.title}</h2>
                  <span className="font-serif text-lg italic text-muted-foreground">
                    {group.items.length} {group.items.length === 1 ? "page" : "pages"}
                  </span>
                </div>
                {group.description && <p className="-mt-3 mb-6 max-w-[42rem] text-muted-foreground">{group.description}</p>}
                <ul className="grid border-t border-border md:grid-cols-2 md:gap-x-10">
                  {group.items.map((item) => (
                    <li key={item.href} className="border-b border-border">
                      <Link
                        to={item.href}
                        className="group flex h-full items-start justify-between gap-4 py-5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/60"
                      >
                        <span>
                          <span className="block font-serif text-xl leading-snug text-foreground transition-colors group-hover:text-[#B0703E]">
                            {item.title}
                          </span>
                          <span className="mt-1.5 block text-sm leading-relaxed text-muted-foreground">
                            {item.description}
                          </span>
                        </span>
                        <ArrowUpRight
                          size={18}
                          aria-hidden
                          className="mt-1 shrink-0 text-muted-foreground transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#B0703E]"
                        />
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>
            ))}

            {page.note && (
              <p className="mb-16 max-w-[42rem] border-l-2 border-gold pl-5 font-serif text-lg italic leading-relaxed text-foreground/80">
                {page.note}
              </p>
            )}

            {page.faqs.length > 0 && (
              <section id="faq" aria-labelledby="faq-title" className="mb-16 max-w-[42rem] scroll-mt-28">
                <h2 id="faq-title" className={`${sectionHeading} mb-6`}>
                  Frequently asked questions
                </h2>
                <div className="border-t border-border">
                  {page.faqs.map((f, i) => (
                    <details key={f.q} className="guide-disclosure border-b border-border" open={i === 0}>
                      <summary className="flex cursor-pointer list-none items-start justify-between gap-6 py-5 font-serif text-xl leading-snug text-foreground transition-colors hover:text-[#B0703E] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/60">
                        <h3 className="font-medium">{f.q}</h3>
                        <Plus
                          size={20}
                          aria-hidden
                          className="guide-disclosure-icon mt-1 shrink-0 text-[#B0703E] transition-transform duration-300"
                        />
                      </summary>
                      <p className="pb-6 pr-10 leading-[1.75] text-muted-foreground">{f.a}</p>
                    </details>
                  ))}
                </div>
              </section>
            )}

            <nav aria-label="More from GenMyo" className="flex flex-wrap gap-x-8 gap-y-3 border-t border-border pt-8">
              {page.crossLinks.map((l) => (
                <Link
                  key={l.href}
                  to={l.href}
                  className="group inline-flex items-center gap-1.5 font-serif text-xl text-foreground hover:text-[#B0703E]"
                >
                  {l.label}
                  <ArrowUpRight
                    size={18}
                    aria-hidden
                    className="transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                </Link>
              ))}
            </nav>

            <p className="mt-10 max-w-[42rem] text-sm leading-relaxed text-muted-foreground">
              GenMyo is not therapy, not a diagnostic tool and not a crisis service. If you feel unsafe or overwhelmed,
              please contact local emergency services or a crisis line.{" "}
              <Link to="/crisis" className="font-medium text-foreground underline underline-offset-4">
                Crisis support
              </Link>
            </p>
          </div>
        </div>
      </MotionConfig>
    </Layout>
  );
};

export default HubPage;
