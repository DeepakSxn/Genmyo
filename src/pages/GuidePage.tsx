import { Fragment } from "react";
import { Link, Navigate } from "react-router-dom";
import { MotionConfig } from "framer-motion";
import { ArrowUpRight, MessageCircle, Plus } from "lucide-react";
import Layout from "@/components/Layout";
import { SEO } from "@/components/SEO";
import { ThoughtMark } from "@/components/guide/ThoughtKnot";
import { HeroArt } from "@/components/guide/HeroArt";
import { GuideToc, ReadingProgress, StepTimeline } from "@/components/guide/GuideMotion";
import { joinWithContext } from "@/lib/joinContext";
import orb from "@/assets/genmyo-orb-gold.png";
import {
  DEFAULT_GUIDE_UI,
  guidePages,
  type GuidePageData,
  type GuideSection,
} from "@/data/guidePages";

const SITE_URL = "https://www.genmyo.ai";

function formatDate(iso: string, lang: string) {
  const d = new Date(`${iso}T00:00:00Z`);
  return d.toLocaleDateString(lang === "hi" ? "hi-IN" : "en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}

function buildSchema(page: GuidePageData) {
  const url = `${SITE_URL}${page.path}`;
  const inLanguage = page.lang === "hi" ? "hi-IN" : "en";
  const publisher = {
    "@type": "Organization",
    "@id": `${SITE_URL}/#organization`,
    name: "GenMyo",
    url: `${SITE_URL}/`,
    logo: { "@type": "ImageObject", url: `${SITE_URL}/favicon.png` },
  };

  const schemas: Record<string, unknown>[] = [
    {
      "@context": "https://schema.org",
      "@type": "Article",
      "@id": `${url}#article`,
      headline: page.h1,
      alternativeHeadline: page.metaTitle,
      description: page.metaDescription,
      inLanguage,
      datePublished: page.datePublished,
      dateModified: page.dateModified,
      mainEntityOfPage: { "@type": "WebPage", "@id": url },
      url,
      image: `${SITE_URL}/og-image.jpg`,
      author: { "@type": "Organization", name: "GenMyo", url: `${SITE_URL}/team` },
      publisher,
      keywords: page.keywords.join(", "),
      about: { "@type": "Thing", name: page.primaryKeyword },
      abstract: page.answer,
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "@id": `${url}#faq`,
      inLanguage,
      mainEntity: page.faqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
        { "@type": "ListItem", position: 2, name: "Guides", item: `${SITE_URL}/guides` },
        { "@type": "ListItem", position: 3, name: page.h1, item: url },
      ],
    },
  ];

  const howTo = page.sections.find((s) => s.id === page.howToSectionId);
  if (howTo?.steps?.length) {
    schemas.push({
      "@context": "https://schema.org",
      "@type": "HowTo",
      "@id": `${url}#howto`,
      name: howTo.heading,
      description: howTo.lead,
      inLanguage,
      step: howTo.steps.map((s, i) => ({
        "@type": "HowToStep",
        position: i + 1,
        name: s.name,
        text: s.text,
        url: `${url}#${howTo.id}`,
      })),
    });
  }

  return schemas;
}

/* -------------------------------------------------------------------------- */

const SectionBody = ({ section }: { section: GuideSection }) => (
  <>
    {section.lead && (
      <p className="mb-5 font-serif text-[1.3rem] leading-[1.55] text-foreground md:text-[1.45rem]">
        {section.lead}
      </p>
    )}

    {section.paragraphs?.map((p, i) => (
      <p key={i} className="mb-4 leading-[1.75] text-muted-foreground">
        {p}
      </p>
    ))}

    {section.bullets && (
      <ul className="mb-6 space-y-3">
        {section.bullets.map((b, i) => (
          <li key={i} className="grid grid-cols-[14px_1fr] gap-3 leading-relaxed text-muted-foreground">
            <span aria-hidden className="mt-[0.7em] h-px w-3 bg-gold" />
            <span>{b}</span>
          </li>
        ))}
      </ul>
    )}

    {section.steps && <StepTimeline steps={section.steps} />}

    {section.table && (
      <figure className="mb-6">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[520px] border-collapse text-left text-[0.95rem]">
            <thead>
              <tr className="border-b border-foreground/80">
                {section.table.headers.map((h, i) => (
                  <th key={i} scope="col" className="pb-3 pr-4 font-serif text-lg font-medium text-foreground">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {section.table.rows.map((row, r) => (
                <tr key={r} className="border-b border-border">
                  {row.map((cell, c) =>
                    c === 0 ? (
                      <th key={c} scope="row" className="py-3.5 pr-4 align-top font-medium text-foreground">
                        {cell}
                      </th>
                    ) : (
                      <td key={c} className="py-3.5 pr-4 align-top text-muted-foreground">
                        {cell}
                      </td>
                    ),
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {section.table.caption && (
          <figcaption className="mt-3 font-serif text-sm italic text-muted-foreground">
            {section.table.caption}
          </figcaption>
        )}
      </figure>
    )}

    {section.promptGroups && (
      <div className="mb-6 grid gap-x-10 gap-y-8 md:grid-cols-2">
        {section.promptGroups.map((g) => (
          <div key={g.title}>
            <h3 className="mb-3 border-b border-border pb-2 font-serif text-xl font-medium text-foreground">
              {g.title}
            </h3>
            <ul className="space-y-2 text-[0.95rem] leading-relaxed text-muted-foreground">
              {g.prompts.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    )}

    {section.links && (
      <ul className="mt-2 flex flex-wrap gap-x-6 gap-y-2 text-sm">
        {section.links.map((l) => (
          <li key={l.href}>
            <Link
              to={l.href}
              className="group inline-flex items-center gap-1 font-medium text-[#B0703E] underline decoration-[#B0703E]/30 underline-offset-4 transition-colors hover:decoration-[#B0703E]"
            >
              {l.label}
              <ArrowUpRight
                size={14}
                aria-hidden
                className="transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </Link>
          </li>
        ))}
      </ul>
    )}
  </>
);

/* -------------------------------------------------------------------------- */

interface GuidePageProps {
  path: string;
}

const GuidePage = ({ path }: GuidePageProps) => {
  const page = guidePages[path];
  if (!page) return <Navigate to="/404" replace />;

  const ui = { ...DEFAULT_GUIDE_UI, ...page.ui };
  const joinHref = joinWithContext(page.joinContext);
  const updated = formatDate(page.dateModified, page.lang);
  const tocItems = [
    ...page.sections.map((s) => ({ id: s.id, label: s.heading })),
    { id: "faq", label: ui.faqTitle },
  ];

  return (
    <Layout showFAQ={false}>
      <SEO
        title={page.metaTitle}
        description={page.metaDescription}
        ogType="article"
        noindex={Boolean(page.needsReview)}
        lang={page.lang}
        alternates={page.alternates}
        jsonSchema={buildSchema(page)}
      />

      <MotionConfig reducedMotion="user">
        <ReadingProgress />

        <article lang={page.lang}>
          {/* ------------------------------------------------------------ Hero */}
          <header className="relative -mt-[var(--site-nav-h)] overflow-hidden bg-hero-dark text-primary-foreground">
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0"
              style={{ background: "radial-gradient(50% 60% at 78% 45%, hsl(var(--gold) / 0.10), transparent 70%)" }}
            />
            <div className="relative mx-auto max-w-6xl px-6 pb-32 pt-32 md:px-12 lg:pb-32 xl:pt-28">
              <nav aria-label="Breadcrumb" className="mb-8 text-sm text-primary-foreground/55">
                <ol className="flex flex-wrap items-center gap-2">
                  <li>
                    <Link to="/" className="transition-colors hover:text-primary-foreground">
                      {ui.home}
                    </Link>
                  </li>
                  <li aria-hidden className="text-primary-foreground/30">/</li>
                  <li>
                    <Link to="/guides" className="transition-colors hover:text-primary-foreground">
                      Guides
                    </Link>
                  </li>
                  <li aria-hidden className="text-primary-foreground/30">/</li>
                  <li aria-current="page" className="text-primary-foreground/80">
                    {page.eyebrow}
                  </li>
                </ol>
              </nav>

              <div className="grid items-center gap-10 lg:grid-cols-12">
                <div className="lg:col-span-7">
                  <h1 className="font-serif text-[2.6rem] font-medium leading-[1.04] tracking-[-0.01em] sm:text-6xl lg:text-[4rem]">
                    {page.h1}
                  </h1>
                  {page.h1Accent && (
                    <p className="mt-3 font-serif text-2xl font-light italic leading-snug text-primary-foreground/75 sm:text-3xl">
                      {page.h1Accent.charAt(0).toUpperCase() + page.h1Accent.slice(1)}
                    </p>
                  )}
                  <p className="mt-7 max-w-xl text-base leading-relaxed text-primary-foreground/70 md:text-lg">
                    {page.subtitle}
                  </p>
                  <dl className="mt-8 flex flex-wrap gap-x-7 gap-y-2 text-sm text-primary-foreground/55">
                    <div>
                      <dt className="sr-only">Author</dt>
                      <dd>{ui.byline}</dd>
                    </div>
                    <div>
                      <dt className="sr-only">{ui.updated}</dt>
                      <dd>
                        {ui.updated} <time dateTime={page.dateModified}>{updated}</time>
                      </dd>
                    </div>
                    <div>
                      <dt className="sr-only">Reading time</dt>
                      <dd>
                        {page.readMinutes} {ui.readTime}
                      </dd>
                    </div>
                  </dl>
                </div>

                <div className="lg:col-span-5">
                  <HeroArt kind={page.heroArt} />
                </div>
              </div>
            </div>
          </header>

          {/* ---------------------------------------------------- Short answer */}
          <div className="relative z-10 mx-auto -mt-24 max-w-4xl px-4 sm:px-6">
            <section
              aria-label={ui.answerLabel}
              className="rounded-[1.75rem] border border-border/80 bg-background p-7 shadow-[0_30px_60px_-30px_hsl(30_25%_15%/0.35)] md:p-10"
            >
              <p className="mb-4 font-serif text-lg italic text-[#B0703E]">{ui.answerLabel}</p>
              <p className="font-serif text-[1.35rem] leading-[1.45] text-foreground md:text-[1.55rem]">{page.answer}</p>
              <ul className="mt-6 space-y-3 border-t border-border pt-6">
                {page.takeaways.map((t) => (
                  <li key={t} className="grid grid-cols-[14px_1fr] gap-3 text-[0.98rem] leading-relaxed text-foreground/90">
                    <span aria-hidden className="mt-[0.7em] h-px w-3 bg-gold" />
                    <span>{t}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-8 flex flex-col gap-3 border-t border-border pt-6 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-sm text-muted-foreground">{ui.ctaSub}</p>
                <Link
                  to={joinHref}
                  data-cta-location="guide_hero"
                  className="group inline-flex items-center justify-center gap-2 rounded-full bg-foreground px-6 py-3 text-sm font-medium text-background transition-colors hover:bg-[#3a2f24] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2"
                >
                  <MessageCircle size={16} aria-hidden />
                  {ui.ctaButton}
                </Link>
              </div>
            </section>
          </div>

          {/* ------------------------------------------------------------ Body */}
          <div className="mx-auto grid max-w-6xl gap-12 px-6 pb-24 pt-16 md:px-12 lg:grid-cols-[14rem_minmax(0,1fr)] lg:gap-16 lg:pt-20">
            <aside className="hidden lg:block">
              <div className="sticky top-28">
                <GuideToc items={tocItems} title={ui.onThisPage} />
              </div>
            </aside>

            <div className="min-w-0 max-w-[42rem]">
              {/* Mobile contents */}
              <details className="guide-disclosure mb-10 rounded-2xl border border-border px-5 py-4 lg:hidden">
                <summary className="flex cursor-pointer list-none items-center justify-between font-serif text-lg italic text-foreground/80">
                  {ui.onThisPage}
                  <Plus size={18} aria-hidden className="guide-disclosure-icon transition-transform duration-300" />
                </summary>
                <ol className="mt-3 space-y-1.5 text-sm">
                  {tocItems.map((t) => (
                    <li key={t.id}>
                      <a href={`#${t.id}`} className="text-muted-foreground hover:text-foreground">
                        {t.label}
                      </a>
                    </li>
                  ))}
                </ol>
              </details>

              {page.sections.map((section) => (
                <Fragment key={section.id}>
                  <section id={section.id} className="mb-16 scroll-mt-28">
                    <h2 className="mb-5 font-serif text-[1.9rem] font-medium leading-[1.15] text-foreground md:text-[2.35rem]">
                      {section.heading}
                    </h2>
                    <SectionBody section={section} />
                  </section>

                  {page.inlineCtaAfter === section.id && (
                    <aside className="relative mb-16 overflow-hidden rounded-[1.75rem] bg-hero-dark p-8 text-primary-foreground md:p-10">
                      <ThoughtMark className="mb-6 h-6 w-16 text-primary-foreground" />
                      <p className="font-serif text-2xl leading-snug md:text-3xl">{ui.inlineCtaTitle}</p>
                      <p className="mt-3 max-w-md leading-relaxed text-primary-foreground/70">{ui.inlineCtaText}</p>
                      <Link
                        to={joinHref}
                        data-cta-location="guide_inline"
                        className="mt-7 inline-flex items-center gap-2 rounded-full bg-gold px-6 py-3 text-sm font-medium text-gold-foreground transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-black"
                      >
                        <MessageCircle size={16} aria-hidden />
                        {ui.ctaButton}
                      </Link>
                    </aside>
                  )}
                </Fragment>
              ))}

              {/* Starter questions, shown the way The Mirror asks them */}
              <section aria-labelledby="starter-questions" className="mb-16">
                <h2 id="starter-questions" className="mb-2 font-serif text-[1.9rem] font-medium leading-tight text-foreground md:text-[2.35rem]">
                  {ui.starterTitle}
                </h2>
                <p className="mb-7 text-muted-foreground">{ui.starterIntro}</p>
                <div className="rounded-[1.75rem] bg-[#EFE7DC] p-5 sm:p-7">
                  <div className="mb-5 flex items-center gap-3">
                    <img src={orb} alt="" width={36} height={36} className="h-9 w-9 rounded-full bg-[#1C1A16] p-1.5" />
                    <div className="leading-tight">
                      <p className="text-sm font-medium text-foreground">The Mirror</p>
                      <p className="text-xs text-muted-foreground">asks one question at a time</p>
                    </div>
                  </div>
                  <ol className="space-y-2.5">
                    {page.starterQuestions.map((q) => (
                      <li
                        key={q}
                        className="w-fit max-w-[92%] rounded-2xl rounded-tl-md bg-white px-4 py-2.5 font-serif text-[1.15rem] leading-snug text-foreground shadow-[0_1px_0_hsl(30_25%_15%/0.06)]"
                      >
                        {q}
                      </li>
                    ))}
                  </ol>
                </div>
              </section>

              {/* FAQ: native disclosure, all answers in the HTML */}
              <section id="faq" aria-labelledby="faq-title" className="mb-16 scroll-mt-28">
                <h2 id="faq-title" className="mb-6 font-serif text-[1.9rem] font-medium leading-tight text-foreground md:text-[2.35rem]">
                  {ui.faqTitle}
                </h2>
                <div className="border-t border-border">
                  {page.faqs.map((f, i) => (
                    <details key={f.q} className="guide-disclosure group border-b border-border" open={i === 0}>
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

              {/* Related */}
              <nav aria-labelledby="related-title" className="mb-12">
                <h2 id="related-title" className="mb-4 font-serif text-2xl font-medium text-foreground">
                  {ui.relatedTitle}
                </h2>
                <ul className="border-t border-border">
                  {page.related.map((r) => (
                    <li key={r.href} className="border-b border-border">
                      <Link
                        to={r.href}
                        className="group flex items-center justify-between gap-4 py-4 text-foreground transition-colors hover:text-[#B0703E]"
                      >
                        <span className="font-serif text-lg">{r.label}</span>
                        <ArrowUpRight
                          size={18}
                          aria-hidden
                          className="shrink-0 text-muted-foreground transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#B0703E]"
                        />
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>

              <p className="text-sm leading-relaxed text-muted-foreground">
                {ui.safety}{" "}
                <Link to="/crisis" className="font-medium text-foreground underline underline-offset-4">
                  {ui.safetyLink}
                </Link>
              </p>
            </div>
          </div>

          {/* ---------------------------------------------------- Closing CTA */}
          <section className="bg-hero-dark text-primary-foreground">
            <div className="mx-auto max-w-4xl px-6 py-20 text-center md:py-24">
              <ThoughtMark className="mx-auto mb-8 h-6 w-16 text-primary-foreground" />
              <h2 className="font-serif text-3xl font-medium leading-tight md:text-5xl">{page.closingHeading}</h2>
              <Link
                to={joinHref}
                data-cta-location="guide_footer"
                className="mt-10 inline-flex items-center justify-center gap-2 rounded-full bg-gold px-8 py-4 text-base font-medium text-gold-foreground transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-black"
              >
                <MessageCircle size={18} aria-hidden />
                {ui.ctaButton}
              </Link>
              <p className="mt-5 text-sm text-primary-foreground/55">{ui.ctaSub}</p>
              <p className="mt-2 flex justify-center gap-6 text-sm text-primary-foreground/55">
                <Link to="/privacy" className="underline underline-offset-4 hover:text-gold">
                  What we store
                </Link>
                <Link to="/how-it-works" className="underline underline-offset-4 hover:text-gold">
                  How it works
                </Link>
              </p>
            </div>
          </section>
        </article>
      </MotionConfig>
    </Layout>
  );
};

export default GuidePage;
