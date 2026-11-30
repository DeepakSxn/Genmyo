# GenMyo.ai - SEO, GEO & Organic Conversion Audit

**Site:** https://www.genmyo.ai/ (apex `genmyo.ai` 307-redirects here)
**Audit date:** 2026-11-03 · **Observation window:** live site and SERPs on 2026-11-03; GA4 aggregate 2026-07-19 → 2026-10-14
**Prepared with:** the `aaron-marketing` plugin v20.2.0 (16 SEO/GEO skills, run one by one; see the skill log below), 5 parallel research agents, and keyless data connectors.
**Scope:** research and strategy only. No production code, website, plugin or deployment was changed. Implementation guidance below is advisory.

> **How to read the numbers.** Every metric carries a label:
> - **Measured:** observed by a tool on the live site or SERP.
> - **User-provided:** GenMyo's GA4 export.
> - **Autocomplete:** the query exists; this says nothing about volume.
> - **Proxy:** for example Wikipedia attention; never treated as search volume.
> - **Estimated:** model judgement.
> - **Unknown/N/A:** not obtainable, with the reason given.
>
> **No search volume, keyword difficulty, CPC, backlink count, Domain Authority or traffic figure has been invented.** No keyword or backlink tool was connected, so those columns read Unknown.
>
> **Later additions in the owner's browser:**
> - Google Search Console: queries, pages, countries, indexing (§7.0)
> - Google Trends: relative demand (§7.2)
> - "People also ask" + the GSC AI-features report (§10.3)
> - Live tests on ChatGPT, Perplexity, Gemini, Copilot Search and Google AI Overviews (§11.3)
>
> Where these later findings change an earlier conclusion, the earlier text has been updated.

### Skill execution log (what actually ran)

| Order | Skill (`/aaron-marketing:`) | Invoked | How it was executed | Outcome / limitation |
|---|---|---|---|---|
| 1 | `keyword-research` | ✅ | Agent followed SKILL.md and its references: 86 Google Autocomplete calls (5 markets), Firecrawl SERPs, Reddit/Quora phrasing | 240 real query rows. Phase 5 Opportunity score is **NOT_SCORED** (no volume or difficulty data) |
| 2 | `competitor-analysis` | ✅ | Agent: official sites, pricing pages, sitemap inventories (`sitemap.py`), 22 sampled SERPs | 10 competitors profiled. Backlinks, DA and traffic share are N/A |
| 3 | `serp-analysis` | ✅ | Agent: Firecrawl (live Google organic) + Tavily corroboration + WebSearch | True Difficulty is **NOT_SCORED** (no authority inputs). PAA and AI Overview modules were **not observable** |
| 4 | `content-gap-analysis` | ✅ | Agent: competitor URL inventories vs the genmyo.ai sitemap | Quick Wins, Strategic Builds and Long-term gaps, each with a dated calendar |
| 5 | `technical-seo-checker` | ✅ | Agent: `robots.py`, `sitemap.py`, fallback crawler (`crawl.py` crashed on unencoded hrefs), `linkgraph.py`, `schema_lint.py`, curl, W3C validator | 9-area scorecard. **PageSpeed/CWV unavailable** (PSI daily quota 429, retried by coordinator, still 429) |
| 6 | `on-page-seo-checker` | ✅ | Agent, bulk mode: 29 pages sampled, 6 scored per element | Keywords inferred, so DONE_WITH_CONCERNS |
| 7 | `content-quality-auditor` (CORE-EEAT) | ✅ | GEO agent: full 80-item typed runs with `scripts/rubric-score.py` for `/` (landing-page) and `/emotional-check-in` (how-to-guide); quick scans of 3 more pages | Both **NEEDS_INPUT / UNDECIDED / NOT_SCORED** (4 items unknown: A01, E05, Exp04, O10). Score intervals `/` [44–50], `/emotional-check-in` [53–58]. 0 vetoes failed. No publish-readiness claim |
| 8 | `site-structure-optimizer` | ✅ | Agent: architecture mode, then linking mode, on the measured link graph | Both structure scores 0/100 under the skill formula (36 orphans) |
| 9 | `geo-content-optimizer` | ✅ | GEO agent: Claude web search + Tavily answer engine probes, entity checks. **Plus a coordinator follow-up in the user's own Chrome:** ChatGPT (temporary, unpersonalised), Perplexity (incognito), Gemini (temporary), Bing Copilot Search, Google AI Overviews | See §10–12 and **§11.3**. Gemini only partly completed (errors). Copilot app needed sign-in, so Bing Copilot Search was used |
| 10 | `serp-markup-builder` | ✅ | Technical agent: meta and schema modes | Recommendations only. FAQ rich results retired by Google on 2026-05-07, so they are not promised |
| 11 | `page-play-builder` | ✅ | Competitor agent: comparison mode, programmatic thin-content check, ethical borrowed-authority surfaces | Honesty rule applied; unsourced claims flagged `[needs source]` |
| 12 | `domain-authority-auditor` (CITE) | ✅ | Authority agent | **NEEDS_INPUT / UNDECIDED / NOT_SCORED**. 25 of 40 items Unknown (no backlink export; GSC was read later for queries/indexing, but its Links report was not) |
| 13 | `offsite-signal-analyzer` | ✅ | Authority agent: backlinks mode, then ai-referrals mode | Backlinks: NEEDS_INPUT (no link export). AI referrals: run on the User-provided GA4 data |
| 14 | `rank-tracker` | ✅ | Authority agent: first baseline from single live SERP samples | No rank-tracker time series exists yet. Baseline plus a tracking set are defined |
| 15 | `performance-monitor` | ✅ | Authority agent: report mode, then alert mode | GSC was not connected during the run; read later in-browser (§7.0). GA4 is an aggregate polluted by dev traffic before the tracking fix |
| 16 | `seo-geo` (synthesis) | ✅ | Coordinator: this document | Cross-skill synthesis, weighted prioritisation and roadmap |
| - | `content-writer` | Advisory | Its guidance is used in §17 briefs; no drafts were written to the site | No production content created |

**Unavailable data sources:**
- **Search Console:** no API access during the main run; read afterwards in the owner's browser (§7.0: queries, pages, countries, indexing).
- **Keyword Planner / Ahrefs / Semrush / Moz / Similarweb:** no access or keys.
- **PageSpeed Insights:** daily quota exhausted (HTTP 429).
- **Wayback / Internet Archive:** offline at the time of the audit.
- **Firecrawl free tier:** used up partway through the run (HTTP 429).
- **GDELT:** rate-limited.
- **ChatGPT, Perplexity, Gemini, Copilot, Google AI Overviews:** tested afterwards in the user's own Chrome (§11.3). Gemini was partial (repeated errors). The Microsoft Copilot app required sign-in, so Bing Copilot Search was used instead.

Each section states which fallback was used.

---

## 1. Executive Summary

**Verdict.** GenMyo has a differentiated product, good non-clinical guardrails and a technically sound prerendered site. In search and AI answers it is effectively invisible today, except for WhatsApp-specific queries:
- **Organic search is almost all brand search.** Google Search Console (§7.0):
  - 96 clicks in 3 months, **71 (74%) of them from people searching "genmyo"**. No non-brand query earned a click.
  - **Only 38 pages are indexed; 62 are not** (35 "Discovered – currently not indexed", 24 "Alternate page with proper canonical").
  - The audience is **India first, then Singapore** (55 of 96 clicks).
- **0 appearances** across **38 sampled non-brand Google SERPs** (keyword agent) and **22 competitor-landscape SERPs** (competitor agent). All Measured, 2026-11-03, single samples. Later browser checks found the exceptions, all WhatsApp-specific:
  - Google #2 for "employee wellbeing tools that work through WhatsApp".
  - Google #7 (via `/emotional-check-in`) for "are there guided reflection tools on WhatsApp?".
  - **Bing #1–2** for that same query (§11.3).
- **Demand GenMyo isn't capturing** (Google Trends, India; §7.2):
  - The biggest topics in its space are **overthinking** ("how to stop overthinking"), **burnout** ("signs of burnout", "workplace burnout") and **journaling** ("how to start journaling", up about 20× this year).
  - **GenMyo has no page for overthinking** or for starting journaling.
  - "Self reflection", "feeling stuck" and "emotional check in" are comparatively small.
- **No Wikidata entity.** The brand query "GenMyo" is shared with Genmo, MyoGen and Genmoji (and a Japanese chalet in Google's AI Overview). genmyo.ai does rank #1 for the exact query "genmyo" (Measured).
- **Almost absent from tested AI answers.**
  - Claude web search surfaced GenMyo in **1 of 31** non-brand tests, and only via its Wellfound profile, not genmyo.ai.
  - The Tavily answer engine mentioned it in **0 of 32** non-brand prompts (brand queries do resolve correctly on Tavily).
  - Asked about WhatsApp self-reflection tools, Claude answered that it found no consumer WhatsApp product. That's a false negative in GenMyo's own category (§11).
- **Browser tests on the major AI platforms (§11.3) show a sharp split.**
  - When the question **contains "WhatsApp"**, GenMyo is often the top answer: ChatGPT ranks it **#1 in 3/3** WhatsApp prompts, Perplexity **#1** for "guided reflection tools on WhatsApp", and Google's AI Overview lists **GenMyō for Business first** for "employee wellbeing tools that work through WhatsApp" (organic #2).
  - For **generic category questions** ("best AI tools for guided self-reflection", "best AI journaling apps", "Rosebud alternatives", "alternatives to journaling"), GenMyo is **absent on every platform**.
  - **Bing ranks genmyo.ai #1 and #2** for "are there guided reflection tools on WhatsApp?", but Bing Copilot Search answered that "there is no official WhatsApp bot designed specifically for guided introspection".
  - Several engines repeat GenMyo's own **"no app or account required"** wording, which is inaccurate given the mandatory `/join` form.

### SEO/GEO report scorecard (`/aaron-marketing:seo-geo --phase evaluate --report`)

Scope: domain www.genmyo.ai · observed 2026-11-03.

| Dimension | Status | Key evidence | Evidence label / freshness |
|---|---|---|---|
| Traffic | 954 sessions / 478 users / 160 key events in 90 days; organic Google 267 sessions (28%). **GSC: 96 clicks / 1,210 impressions in 3 months, 74% of clicks on the brand query "genmyo"; 38 pages indexed, 62 not** | GA4 aggregate (dev-traffic polluted) + Search Console | User-provided GA4 · 2026-07-19→10-14; GSC Measured · 2026-08-01→10-31 |
| Rankings | #1 for "genmyo" (GSC avg. position 2.5); **not in the top 10** for any of the 38 agent-sampled non-brand queries; browser checks: Google #2 (B2B WhatsApp query), #7 (WhatsApp reflection query), Bing #1–2 | Firecrawl / WebSearch / browser single samples + GSC | Measured · 2026-11-03 (first baseline, no history) |
| AI citations / readiness | 1/31 Claude, 0/32 Tavily (non-brand), 0/15 Google top-10 (Firecrawl); browser tests: ChatGPT 3/9 (all #1, all "WhatsApp" prompts), Perplexity 1/9 (#1), Gemini 1/2 runs (#2, partial), Copilot Search 0/1 + brand OK, Google AIO 2/5 (B2B WhatsApp #1, brand); on-page answer blocks exist but entity unresolved | GEO agent probes | Measured for the tested engines · others not tested |
| Authority (CITE) | **NOT_SCORED** (25/40 items Unknown); one third-party mention found (Wellfound) | No backlink export / GSC | NEEDS_INPUT |
| Content quality (CORE-EEAT) | `/` [44–50], `/emotional-check-in` [53–58] intervals; NOT_SCORED; 0 vetoes | Typed scorer runs | Measured inputs · 4 items Unknown |
| Technical health | 4.1/10 average of scored areas; 2 P0 (canonical/307 host, 36 orphans); CWV unavailable | Crawl, linkgraph, curl, schema_lint | Measured · PSI 429 |
| Content progress | ~45 content URLs live, 58% orphaned, ~190–240 unique words on cluster pages; local fixes **not deployed** | Crawl + repo `git status` | Measured |
| Open loops | Host choice; deploy; wire `whatsapp_conversation_started`; messaging behaviour; cohort threshold; claims fixes; Keyword Planner volumes; Bing Webmaster Tools | §28 decision list | - |

The cause is mostly self-inflicted and fixable. In order of impact:

1. **Two P0 indexing problems.**
   - **(a) Canonical host conflict.** Every canonical, `og:url`, sitemap `<loc>` and `llms.txt` URL names `https://genmyo.ai`, but that host answers **307 Temporary Redirect** to `www`. Neither signal is permanent (Measured).
   - **(b) 36 of 62 crawled URLs (58%) are orphans** with zero internal links. This covers every `/reflection-questions/*`, `/guided-reflection-*`, `/philosophy-*` and feeling-stuck variant, plus both `/alternatives/*` pages. Hubs don't link to spokes, and orphans get about 21× less internal PageRank (Measured, `linkgraph.py`).
2. **Thin, duplicated cluster content.** The same 667-word, 13-question FAQ (visible text and FAQPage schema) renders on 25 of 29 sampled pages. Cluster articles carry about 190–240 unique words. Breadcrumb schema points to **404 URLs** and prints internal SEO labels ("Informational (Stuck)") above the H1 (Measured).
3. **Every page's first meta description and `og:*` tags are the homepage's.** Shared links (WhatsApp, LinkedIn) preview as the homepage. **Fixed in local `dist/` but not deployed.** 20 modified files are uncommitted (Measured).
4. **Trust gaps on a wellness (YMYL-adjacent) site.** Several claims are inconsistent or unsubstantiated:
   - "68% felt clearer than after a week of journaling" is not in the 100 Conversations report.
   - "74% drop in physical tension markers"
   - Unlabelled outcome-like homepage dashboards
   - "No download, no form" contradicts the mandatory `/join` form.
   - A visible `[needs source…]` placeholder on `/for-business`
   - Outdated competitor facts on `/alternatives/rosebud` and `/alternatives/stoic`
5. **Measurement can't yet prove a conversion.** `whatsapp_conversation_started` (the real activation) is defined but not called by the Mirror backend. Crisis-hold registrations also count as `join_form_submit` key events.

**Biggest opportunities**, ranked with the weighted score in §8 (all Estimated):
- **Overthinking** ("how to stop overthinking", "…at night", "…in hindi"; also a "3-3-3 rule" question): the largest high-fit demand in India, and **GenMyo has no page** (§7.2, §10.3).
- **"How to start journaling (without the blank page)"**: the fastest-rising journaling query in India and Breakout in Singapore. It's exactly GenMyo's answer.
- **Burnout**: "signs of burnout" (B2C) and "workplace burnout" (B2B, leading in Singapore).
- "**WhatsApp journaling**" and "guided reflection on WhatsApp": an open lane where the top 10 is Lifehacker, Hacker News, Reddit and tiny vendors.
- **Competitor-alternative searches**, in a moment of demand: third-party sources report Rosebud ended its free plan on 2026-09-30.
- **Soft problem-aware searches in GenMyo's own audience language**, such as "busy but unfulfilled" and "why do I feel empty even when life is good".
- **Free / "writes back" AI-journaling long tail**
- **Adult emotional check-in queries**, where the SERP is dominated by kids/SEL content.
- **B2B: "WhatsApp employee engagement / wellbeing"** (no wellbeing vendor ranks; Google's AI Overview already lists GenMyō first), "anonymous wellbeing survey" and "EAP alternative", the last positioned as a complement, never as clinical care. Use **"employee engagement"** wording, which buyers search 10–20× more than "employee wellbeing" (§7.2).

**What to do first (0–14 days):**
1. Choose one host and make the redirect a permanent 308.
2. Deploy the local fixes (duplicate meta, `/crisis` noindex, sitemap).
3. Link hubs to spokes and fix the breadcrumbs.
4. Remove the sitewide FAQ from cluster pages.
5. Fix the high-risk claims and the competitor facts.
6. Wire `whatsapp_conversation_started` and exclude crisis holds from key events.
7. After the host fix, resubmit the sitemap in Search Console, set up **Bing Webmaster Tools**, and track GSC's "Discovered – not indexed" count (35 → 0).

None of this needs new content. It unlocks the 40+ pages GenMyo has already written.

**Then (15–30 days):** build the three demand-led pages:
- `/overthinking` (+ a Hindi version)
- `/how-to-start-journaling`
- a refreshed burnout page

Also build `/whatsapp-journaling` as a real page.

---

## 2. Business and Product Understanding

Sources: live site (2026-11-03), repo `PRODUCT.md`, `WEBSITE_BRIEF.md`, `guide/business-page.md`, `guide/for-partners.md`, and the earlier GA4 audit.

**B2C: The Mirror Project by GenMyo (GenMyō).** An AI-guided self-reflection experience delivered inside WhatsApp:
- One question at a time, at the user's pace, "about 2 minutes" (consistent sitewide; Measured).
- No app download. Free to start.
- No streaks and no gamification. Explicitly **not therapy, not diagnosis, not a crisis service.** Crisis signals divert to helplines (`/crisis`).

| Brief's assumption | Validated? | Evidence |
|---|---|---|
| No application download | ✅ | Site-wide copy; no app-store links |
| No complicated onboarding / **no account** | ⚠️ **Partly.** A registration form on `/join` (name, email, DOB, country, WhatsApp number, consent) is **mandatory by design**, and the business has confirmed it must stay. Homepage copy saying "No download, **no form**" contradicts this (claim #23, §22). | `src/pages/Join.tsx`; homepage `Index.tsx:200` |
| Guided questions, one at a time | ✅ | `/how-it-works` |
| Personalised reflections / patterns | ✅ as stated intent | Copy; the homepage "Mirror Portrait" visual is an unlabelled illustration (§22 #10) |
| Private | ✅ as policy; wording tensions | §22 #16–18 |
| No streaks / no pressure | ✅ | `/philosophy-streaks`; but see "Daily: Receive your prompt" vs "we only message you when you initiate" (§22 #24) |
| Not therapy or diagnosis | ✅ | Sitewide disclaimers, llms.txt |
| Introductory experience free | ✅ | Site; no paid tier published |

**How it differs from the alternatives:**

| Category | Typical model | GenMyo difference |
|---|---|---|
| Journaling apps (Day One, Stoic) | Blank page or templates, an app, streaks | Question-led, conversational, no app or blank page; "no streaks" vs Stoic's badges |
| AI journals (Rosebud, Reflection.app, Mindsera, Life Note) | App plus account, AI "writes back", paid tiers | Same AI-reflection job, but inside WhatsApp, free, no app. **Not unique on AI alone.** |
| Mood trackers (How We Feel, Daylio) | Tap a mood, chart it | "Wellness apps read your mood. We read your story." (H1): narrative, not scores |
| Meditation (Calm, Headspace) | Audio content library | Conversation, not content |
| AI companions (Replika, Pi) | Open-ended chat relationship | Bounded reflection sessions with explicit non-clinical scope |
| Generic chatbots | Answers and advice | Asks questions, gives no advice |

**B2B: GenMyo for Business (`/for-business`).**
- **Offer:** employee wellbeing through WhatsApp reflection.
- **Reporting:** anonymous aggregate reporting above a minimum cohort size (size not published), cohort-level patterns, optional human mentors.
- **CTA:** "Book a pilot call". The pilot form currently opens a `mailto:`.
- **Differentiators:** no app for employees to install, and HR sees aggregates only.
- **Caveat:** WhatsApp delivery is **not unique**, because Thryve and WellHR also use WhatsApp (§13).

**Partners (`/partners`).** Recruitment of Guides and Mentors (paid, independent), plus a "pay it forward" access model still in development. This is not a sales page.

---

## 3. Audience and ICP Analysis

> Demographics and countries are **not assumed**. Evidence on market:
> - **Search Console (first-party, §7.0):** India 39 clicks / Singapore 16 / Philippines 12 / US 5 (US has the most impressions, 292, but a 1.7% CTR).
> - GA4 had no geography.
> - Anonymous homepage testimonials cite Singapore, Sydney and London.
> - A Singapore company record for "GENMYO PTE. LTD." appears in the brand SERP (Measured).
> - Hosting is Vercel's Mumbai (`bom1`) edge, and the backend is AWS ap-south-1.
> - The founder is Singapore-linked (Wikipedia).
>
> **Primary market, per first-party data: India, then Singapore.** The team should confirm this commercially (§28), but SEO priorities in this report now assume India-first, Singapore-second.

### B2C segments (problem language taken from real queries: Autocomplete, Reddit, PAA-style titles)

| Segment | Their words (real queries) | Fit | Acquisition potential (Estimated) |
|---|---|---|---|
| **S1 Busy-but-empty professionals** | "busy but unfulfilled", "why do I feel empty even when life is good", "feeling stuck in a job", "feeling stuck in life and career" | Exact match to the brand's own audience copy (busy, stuck, overwhelmed) | **Highest.** Soft SERPs plus high relevance |
| **S2 Lapsed or reluctant journalers** | "journaling alternatives", "I hate writing", "guilt over missed days", "ai journal app that writes back free" | No blank page, no streaks, conversational | **High.** Commercial intent; Rosebud's free plan ending creates switchers |
| **S3 Emotion-literacy seekers** | "how to understand my emotions (as a man)", "emotional check in questions for adults" | The guided check-in is the product's core move | High-medium |
| **S4 Decision / transition moments** | "before a big decision", "after a breakup", "before a career change", "feeling lost in life with no purpose" | Existing `/reflection-questions/*` pages | Medium. Strong intent, but pages are orphaned |
| **S5 Sleep / overwhelm** | "how to clear your mind before bed", "constantly overwhelmed by life" | Partial | Medium-low. Clinical-heavy SERPs (NIMH, Harvard) |
| **Excluded** | Crisis, self-harm, diagnosis and treatment intents; "detached from reality" / depersonalisation | GenMyo is not a crisis or clinical service | **Do not target** |

### B2B buyer personas

| Persona | What they search (real queries) | Top objections (from SERPs, Reddit and SHRM results) | What converts them |
|---|---|---|---|
| HR Director / CHRO | "employee wellbeing platform", "eap alternatives", "employee wellbeing pricing" | Cost, proof, utilisation, privacy liability | Pilot scope and price range, evidence, security page |
| People & Culture / EX manager | "how to measure employee wellbeing", "employee wellbeing survey questions", "anonymous employee wellbeing survey" | "Is it really anonymous?" (Reddit and SHRM results surface distrust) | Minimum cohort size, sample dashboard (labelled), no-transcript guarantee |
| Wellbeing lead at a distributed or frontline company | "whatsapp for employee engagement", "whatsapp for blue-collar employee engagement", "employee wellbeing for remote teams" | Another app nobody installs; WhatsApp privacy and data processing | WhatsApp-native explainer, processor list, DPDP/GDPR stance |
| Startup founder / SMB owner | "employee wellness programs for small business" | Price, effort | Self-serve pilot page, small minimum cohort |

**Highest-potential segments:** S1 and S2 for users; distributed or frontline HR teams (the WhatsApp angle) for B2B.

---

## 4. Current Website Positioning Assessment

| Element | Current | Assessment |
|---|---|---|
| Homepage H1 | "Wellness apps read your mood. We read your story." | Memorable and differentiating, but carries **no keyword**. "We read your story" also reads as *humans* reading, which conflicts with the privacy promise (§22 #17) |
| Homepage title | "AI Guided Reflection on WhatsApp - The Mirror Project by GenMyo \| GenMyo" (72 chars) | Right keyword, but truncates and repeats the brand |
| Category phrase | "guided reflection on WhatsApp" | A **pre-demand** category: Autocomplete shows no WhatsApp-specific modifiers anywhere (Measured). GenMyo must teach it and own it |
| Dual naming | "GenMyo" / "GenMyō" / "The Mirror Project" | Splits entity signals. The brand SERP is confused with Genmo, MyoGen and Genmoji (Measured) |
| Trust posture | Strong non-clinical disclaimers; no named experts, reviewers or certifications; research without a public method | Honest but thin for YMYL-adjacent topics |
| B2B page | Strongest on-page (57/80); clearly labelled illustrative dashboards | A visible `[needs source…]` placeholder; no price, case study or security page |
| Conversion path | Every CTA goes to `/join`; no `wa.me` links anywhere (Measured) | Consistent with the mandatory-form constraint. `/join` itself is thin (214 words, H1 "GenMyō") |

**Positioning recommendation:** lead with the job, then the mechanism:
1. **Job:** "understand what's actually going on, one question at a time"
2. **Mechanism:** "inside WhatsApp, no app"
3. **Boundary:** "not therapy"

Use **"GenMyo" as the ASCII entity name** in titles and schema, with "GenMyō" and "The Mirror Project by GenMyo" as `alternateName`.

---

## 5. Technical SEO Audit

*Skill: `technical-seo-checker`. Evidence: technical agent, live site on 2026-11-03. The table below is the required Issue / URL / Severity / Evidence / Fix / Impact format.*

#### 1. Technical SEO scorecard (technical-seo-checker, 9 areas)

| # | Area | Score /10 | Key evidence (Measured unless labeled) |
|---|---|---|---|
| 1 | Crawlability | **3** | robots.txt allows all bots, including 15 named AI bots. Sitemap has 59 URLs, all on the apex host, which 307-redirects. **36 of 62 crawled URLs (58%) are orphans**, with 0 internal inbound links. One crawler crashed on unencoded hrefs. |
| 2 | Indexability | **3** | Every canonical, og:url, sitemap `<loc>` and llms.txt URL points to `https://genmyo.ai/…`, and that host answers **307 Temporary Redirect** to www. /crisis is `index, follow`. Every page carries 2 meta descriptions. Cluster pages are about 67% sitewide boilerplate. |
| 3 | Speed / CWV | **N/A** (PSI 429). Estimated 6. | JS bundle 1,075,697 B raw / 315,725 B br, one bundle. CSS 109,227 B / 19,430 B br, render-blocking, with a Google Fonts `@import` chain. og-image.jpg is 1,169,853 B. Logo PNG is 77,083 B, displayed at 30 px tall. HTML TTFB 0.12–0.25 s (curl from India, Vercel edge `bom1`, `X-Vercel-Cache: HIT`). |
| 4 | Mobile | **7** | `<meta name="viewport" content="width=device-width, initial-scale=1.0">` is on every page. Content is present in the raw HTML (prerendered). Tap targets and layout were not tested (no PSI or browser). |
| 5 | Security / HTTPS | **7** | http→https is 308. HSTS `max-age=63072000` without `includeSubDomains` or `preload`. `X-Frame-Options: DENY`. No CSP, Referrer-Policy or Permissions-Policy on HTML. `X-Content-Type-Options: nosniff` only on assets. No `http://` src/href found in 29 sampled pages. |
| 6 | URL structure | **5** | Three naming conventions are mixed: flat-hyphen (`/philosophy-streaks`, `/guided-reflection-career`), nested (`/reflection-questions/x`, `/alternatives/x`), and free (`/stuck-in-a-job`). `/join/` returns 200 (canonical to /join, so OK). `/JOIN` returns 404 (OK). `/index.html` 308s to `/`. A `?utm_source=` URL returns 200 with a self canonical (OK). |
| 7 | Structured data | **4** | No parse errors. But: duplicate Organization and WebSite on `/`, duplicate FAQPage on `/emotional-check-in` and `/faq`, an identical 13-question FAQPage on 25 pages, cluster BreadcrumbList pointing at **404 URLs**, `sameAs: []`, and cluster BlogPosting with no author or image. |
| 8 | International | **N/A** | Single language (`inLanguage: en`, `og:locale en_US`). No hreflang is needed. |
| 9 | Overall | **4.1 / 10** (average of the scored areas) | Two P0 blockers: canonical host vs 307, and the orphaned clusters. |

##### 1a. Technical issue table

| ID | Issue | Affected URL | Severity | Evidence (exact observed value / command) | Recommended fix | Expected impact |
|---|---|---|---|---|---|---|
| T-01 | **Canonical host conflicts with a temporary redirect.** Canonicals, og:url, sitemap and llms.txt all name the apex host, but the apex answers **307 (temporary)** to www. Google gets "canonical = apex" from the tags and "temporary hop to www" from the server, with neither signal permanent. | Sitewide (all 59 sitemap URLs) | **Critical (P0)** | `curl -sI https://genmyo.ai/` gives `HTTP/1.1 307 Temporary Redirect` and `Location: https://www.genmyo.ai/`. `curl -sI https://genmyo.ai/join` gives `307`. `http://genmyo.ai/` takes 2 hops: 308 to https apex, then 307 to www. Live `<link rel="canonical" href="https://genmyo.ai/emotional-check-in"/>`. Repo: `src/components/SEO.tsx:37 const siteUrl = "https://genmyo.ai"`. | **Pick one host (decision needed).** (A) Keep www as primary: change the Vercel domain redirect to **308 permanent**, then set `siteUrl`, index.html template tags, sitemap, robots `Sitemap:`, llms.txt and JSON-LD `@id`/`url` to `https://www.genmyo.ai`. (B) Make the apex primary in Vercel Domains so www 308s to apex; the existing tags then become correct. Option B is the smaller code change. Also make `http://genmyo.ai` a single hop. | Consolidates indexing and link equity onto one host, removes conflicting canonical signals, and stops Search Console splitting data across hosts. High. |
| T-02 | **Orphan pages.** 36 of 62 crawled URLs have 0 internal inbound links: all 10 `/reflection-questions/*`, 7 `/guided-reflection-*`, 6 `/philosophy-*`, 5 feeling-stuck/stuck variants, 3 AI-journaling pages, both `/alternatives/*`, `/knowing-what-you-want`, `/just-do-something-doesnt-work`, `/languishing-vs-burnout-vs-depression`, `/linktree`. | 36 URLs (list in §5) | **Critical (P0)** | `linkgraph.py` gives `"pages": 62, "orphans": 36, "depth_histogram": {"0":1,"1":15,"2":10,"unknown":36}`. Internal PageRank: orphans 0.002419 vs nav pages ~0.0519 (21x less). | Add hub-to-spoke links (each hub lists all its spokes), spoke-to-hub and spoke-to-sibling links, a "Guides" index page, and footer links to the hubs. See the §5 link plan. | Gets 36 URLs discovered and crawled through links, not only via the sitemap, and passes internal PageRank into them. High. |
| T-03 | **Cluster hub pages don't link to their spokes**, not even in the client-rendered page. | `/guided-reflection`, `/feeling-stuck`, `/philosophy` | **High** | Raw `/guided-reflection` hrefs are only nav/footer links plus `/join`. Count of `guided-reflection-` in raw HTML = 0. Repo `src/pages/ClusterArticle.tsx` only has `<Link>`s to `/quiz`, `/join`, `/privacy`, `/how-it-works`. There is no related-articles component. | Add a `relatedSlugs` field to `clusterContent.ts` and render a "More in this guide" `<nav>` with real `<a href>` links in the prerendered HTML. | Fixes the cause of T-02. High. |
| T-04 | **Template meta tags duplicated before the Helmet tags.** Every page has 2 `meta[name=description]`, 2 `og:title`, 2 `og:description`, 2 `og:url`, 2 `twitter:title`/`description`. The **first** set is generic: `og:title` "Start Your Free Reflection with GenMyo", `og:url` `https://genmyo.ai/`. | All 29 sampled pages | **High** | `onpage.json`: `desc 2 [157, …]`, `og_url ['https://genmyo.ai/', 'https://genmyo.ai/emotional-check-in']`. W3C: `"A document must not include more than one "meta" element with its "name" attribute set to the value "description"."` on `/` and `/emotional-check-in`. | Deploy the local fix. Repo `dist/emotional-check-in/index.html` already has 1 of each (Repo, verified). Remove the static description/og/twitter tags from `index.html` or have `scripts/prerender.js` strip them. | Social scrapers (Facebook, LinkedIn, WhatsApp previews) tend to read the first og tags, so every share currently shows the homepage card (Estimated). This fixes that and removes a source of ambiguity for search engines. Medium-high. |
| T-05 | **`/crisis` is indexable.** | `/crisis` | **High** (YMYL / safety) | Live: `<meta name="robots" content="index, follow" />`, only one robots tag (the template's). Repo: `dist/crisis/index.html` has `noindex, nofollow` but it is not deployed. Live sitemap does not list /crisis (correct). | Deploy. Optionally also send `X-Robots-Tag: noindex` for `/crisis` in `vercel.json` headers as a belt-and-braces measure. | Keeps a helpline page from ranking as GenMyo's entry point for crisis queries. Fits the "not a crisis service" positioning. |
| T-06 | **Duplicate JSON-LD.** Organization and WebSite are emitted twice on `/` (static index.html block plus Helmet `@graph`). FAQPage is emitted twice on `/emotional-check-in` (5 Qs + 13 Qs) and on `/faq` (14 + 13). | `/`, `/emotional-check-in`, `/faq` | **Medium** | `schema_lint`: home `objects: Organization, WebSite, Organization, WebSite, Service, FAQPage`. emotional-check-in: `FAQPage, FAQPage`. Repo dist has 1 FAQPage per page (fixed locally, not deployed). | Deploy. Keep one `@graph` per page with stable `@id`s. | Cleaner entity graph. Avoids "duplicate field FAQPage" warnings in Search Console. |
| T-07 | **The same 13-question FAQ (visible text and FAQPage schema) on 25 of 29 sampled pages.** | Sitewide (`FAQSection` component) | **High** | Every sampled page except /for-business, /partners, /join and /linktree has `FAQPage` starting with "What is GenMyo?" / "What is The Mirror Project?" (13 Qs). Visible words from the FAQ H2 to the footer = **667** on each page. | Show the global FAQ only on `/` and `/faq`. Give cluster pages 3–5 page-specific Q&As (as /emotional-check-in, /for-business and /partners already do). | Raises the unique-content ratio on 40+ URLs and removes sitewide near-duplicate blocks. High (see T-08). |
| T-08 | **Thin unique content on cluster pages.** /feeling-stuck has 990 total words, of which 667 are the global FAQ and 58 the footer, leaving about 240 article words. The guided-reflection-*, feeling-stuck-* and philosophy-* pages share the same template. | ~35 cluster URLs | **High** | `feeling-stuck total 990, main 908, globalFAQ->footer 667`. `guided-reflection-clarity total 939 … 667`. | Expand each to 800+ unique words, or merge the overlapping pages (§6). Remove the global FAQ (T-07). | Quality and helpfulness signals. Fewer pages "Crawled – currently not indexed" (Estimated). |
| T-09 | **BreadcrumbList points to 404 URLs and leaks internal taxonomy.** Example: position 2 = `"name":"Informational (Stuck)","item":"https://genmyo.ai/informational--stuck-"` and `"Link Magnet (Reflections)" … /link-magnet--reflections-`. The label "Informational (Stuck)" is also **printed as visible text** above the H1. | All cluster pages (feeling-stuck*, guided-reflection*, self-awareness, inner-alignment, philosophy-*, ai-journaling*) | **High** | `curl … /informational--stuck-` returns **404**. `/link-magnet--reflections-` returns **404**. Repo `clusterContent.ts:5 category: "Commercial Comparison" \| "Informational (Stuck)" \| "Link Magnet (Reflections)" \| "Brand Moat"`. | Map each category to a real hub URL and a reader-facing name (for example "Feeling stuck" → `/feeling-stuck`, "Guided reflection" → `/guided-reflection`). Hide the internal category label from the UI. | Valid breadcrumbs. Removes SEO jargon from the page, which reads as off-brand. Medium-high. |
| T-10 | **Live sitemap is missing indexable pages and has uniform, stale lastmod values.** | `/faq`, `/for-good` (missing). 56 of 59 URLs have `lastmod 2026-07-27`. | **Medium** | Live sitemap has 59 `<loc>`s. /faq and /for-good are 200 and `index, follow` but not listed. /for-good is linked from every page. lastmod: 56 URLs = 2026-07-27, 2 = 2026-08-17, 1 = 2026-10-08. Repo `dist/sitemap.xml` has 61 URLs (adds both) but is not deployed. | Deploy. Generate lastmod from each page's real modified date, not a single build constant. Switch `<loc>` to the chosen host (T-01). Decide whether `/linktree` belongs in the sitemap (T-15). | Better discovery and recrawl prioritisation. |
| T-11 | **Branded 404 page not served.** Unknown URLs return the Vercel default plain-text 404. The status code is correct, so this is **not** a soft 404. | `/this-page-does-not-exist-xyz`, `/blog/nonexistent-post` | **Low** | `404`, `Content-Type: text/plain`, body `The page could not be found NOT_FOUND`. Repo has `dist/404.html` and the uncommitted `vercel.json` removes the SPA catch-all rewrite. | When deploying, confirm Vercel serves `dist/404.html` with status 404 (it does by default for static output). | Keeps lost visitors on the site, for example by linking them to /join. UX only, not ranking. |
| T-12 | **Unencoded spaces and apostrophes in internal hrefs.** | `/feeling-disconnected`; all 10 `/reflection-questions/*` | **Medium** | `href="/join?context=I've been feeling disconnected from myself"` and `href="/join?context=I want to reflect on feeling%20stuck%20at%20work"` (partly encoded). `crawl.py` crashed on these. | `encodeURIComponent` the whole value. Better still, pass context via `state` or a short slug (`/join?context=feeling-disconnected`). | Avoids crawler and parser failures and a blow-up of parameter URLs. |
| T-13 | **Internal links with UTM parameters (local, not yet live).** | Repo `src/pages/ClusterArticle.tsx:159,168,216,223` | **Medium** (preventive) | `to={`/quiz?utm_source=website&utm_medium=cta&utm_campaign=${slug}…`}` is in uncommitted source. Live cluster pages still use a plain `/join`. | Don't put UTMs on internal links: they reset GA4 sessions and attribution, and create parameter URLs. Use a `data-cta` attribute or GA4 event parameters instead (see guide/utm_policy.md). | Prevents analytics corruption and crawl waste once deployed. |
| T-14 | **Render path weight.** One 1.05 MB JS bundle (no route-level code splitting). Render-blocking CSS `@import`s Google Fonts (Cormorant Garamond, 6 styles; Inter, 4 weights) with no `preconnect`. og-image is 1.17 MB. The logo is a 77 KB PNG shown at 30 px tall. The orb PNG is 92 KB at 64×64 px. | Sitewide | **Medium** (Estimated LCP/TBT risk; not measured) | `curl` sizes above. `<script type="module" crossorigin src="/assets/index-CVWfMNJw.js">`. CSS `@import"https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;…&family=Inter:wght@300;400;500;600&display=swap"`. | Self-host the fonts as woff2 with `font-display: swap` and preload the one hero font, or at least add `<link rel=preconnect>` and move the font `<link>` into the HTML head instead of the CSS `@import`. Lazy-load routes (`React.lazy`). Convert the logo and orb to SVG or WebP at their rendered size. Compress the og-image to under 300 KB. Set a long `Cache-Control` on `/og-image.jpg` and `/favicon.png` (currently `max-age=0`). | Lower LCP and TBT on mobile, especially on Indian 4G (Estimated). Rerun PSI to measure. |
| T-15 | **`/linktree` is indexable and in the sitemap** with 153 words and the H1 "GenMyō". | `/linktree` | **Low** | `onpage.json`: `words 153`, `H1 ['GenMyō']`, `robots index, follow`. | Decision needed: noindex and drop from the sitemap (recommended, since it duplicates nav for social bios), or keep it. | Removes a thin page from the index. |
| T-16 | **Security headers incomplete.** | Sitewide HTML | **Low** | Headers on `/`: HSTS `max-age=63072000` only, `X-Frame-Options: DENY`. No CSP, Referrer-Policy, Permissions-Policy or `X-Content-Type-Options` on HTML. | Add `Referrer-Policy: strict-origin-when-cross-origin`, `X-Content-Type-Options: nosniff`, `Permissions-Policy`, and an HSTS `includeSubDomains; preload` once the subdomains have been checked. Add a CSP in report-only mode first (GA4 needs to be allowed). | Trust and security hygiene. Not a direct ranking factor. |
| T-17 | **Heading skip h2→h4.** | `/`, `/emotional-check-in` | **Low** | W3C: `The heading "h4" (with computed level 4) follows the heading "h2"`. Home heading order: `h1 h2 h2 h2 h2 h4 h4 h4 h4 h2 h2 h2 h3 h4 h4`. | Use h3 for card titles, or style a `<p>` instead. | Accessibility and outline clarity. |
| T-18 | **Live is behind the repo.** Local `dist/` (built 2026-11-03 11:09 local) already fixes T-04, T-05, T-06 (partly) and T-10, but production still serves the old HTML. | Sitewide | **High** (process) | Compare `dist/crisis/index.html` `noindex, nofollow` with live `index, follow`. `git status` shows 20 modified files, uncommitted. | Commit, deploy, then re-verify with `curl` and this audit's `analyze.py`. | Unlocks 4 fixes at once. |

##### 1b. Priority queue (technical)
- **P0:** T-01 canonical host and the 307 redirect. T-02/T-03 orphaned clusters and missing hub links.
- **P1:** T-18 deploy (which lands T-04, T-05, T-06 and T-10). T-07/T-08 global FAQ and thin content. T-09 broken breadcrumbs and the visible taxonomy label.
- **P2:** T-12 href encoding. T-13 UTM-on-internal-links guard. T-14 performance. T-15 /linktree.
- **P3:** T-11 404 page. T-16 security headers. T-17 heading levels.

**Quick wins (under 1 hour each, Estimated):** Vercel domain redirect to 308 and the siteUrl constant; deploy the local dist; hide the category eyebrow; encode the context param; add Cache-Control headers for og-image and favicon.

**Monitoring plan:** after the deploy, rerun `curl -sI` against both hosts. Rerun `analyze.py` and expect 1 description and 1 og:url per page. Rerun `linkgraph.py` and expect 0 orphans. Rerun `psi.py` with an API key (`--key` / `PAGESPEED_API_KEY`) and record it in `ledger.py`. In GSC, use URL Inspection on 5 cluster URLs, review the Pages report's "Alternate page with proper canonical" and "Duplicate, Google chose different canonical" counts, and resubmit the sitemap.

---

#### 2. Performance (PSI)

| Page | Strategy | Perf score | LCP | INP/TBT | CLS | CrUX field |
|---|---|---|---|---|---|---|
| `/` | mobile / desktop | unavailable | - | - | - | - |
| `/join` | mobile / desktop | unavailable | - | - | - | - |
| `/for-business` | mobile / desktop | unavailable | - | - | - | - |
| `/emotional-check-in` | mobile / desktop | unavailable | - | - | - | - |
| `/how-it-works` | mobile / desktop | unavailable | - | - | - | - |

**Error (all 10 calls, ~12 s apart):** `"error": "Quota exceeded for quota metric 'Queries' and limit 'Queries per day' of service 'pagespeedonline.googleapis.com' for consumer 'project_number:583797351490'.", "error_code": 429`. To get real scores, rerun with a free PSI API key: `py -3 -I "$P/scripts/connectors/psi.py" https://www.genmyo.ai/ --key $PAGESPEED_API_KEY`.

**Measured proxies (curl, not CWV):**

| Resource | Raw bytes | Transferred (br) | Cache-Control |
|---|---|---|---|
| HTML `/` | 62,709 | 11,257 | `public, max-age=0, must-revalidate` (edge HIT) |
| HTML `/join` / `/for-business` / `/emotional-check-in` / `/how-it-works` | 22,993 / 62,420 / 52,259 / 43,852 | 6,651 / 12,289 / 10,866 / 9,137 | same |
| `/assets/index-CVWfMNJw.js` (only JS bundle) | 1,075,697 | 315,725 | `max-age=31536000, immutable` |
| `/assets/index-3YNNZjpf.css` | 109,227 | 19,430 | immutable |
| `/og-image.jpg` | 1,169,853 | 1,169,853 | `max-age=0` |
| `/assets/genmyo-logo-*.png` (shown at 30 px tall) | 77,083 | - | - |
| `/assets/genmyo-orb-gold-*.png` (64×64) | 92,040 | - | - |

- **TTFB (curl, from India, edge bom1):** `/` 0.188 s, `/join` 0.174 s, `/for-business` 0.122 s, `/emotional-check-in` 0.240 s, `/how-it-works` 0.254 s.
- **Third-party scripts:** GA4 only (`googletagmanager.com/gtag/js?id=G-NJ54MSB84D`, loaded inline behind a hostname check). No Clarity, Meta pixel or Hotjar was found in the raw HTML.
- **Fonts:** Google Fonts via CSS `@import` (adds a serial request chain), `display=swap`.
- **Estimated CWV risk:** LCP is moderate, since the hero is text and the HTML is prerendered, but render-blocking CSS plus font chains delay text paint. TBT/INP is moderate to high on mid-range Android because about 1 MB of JS is parsed for hydration. CLS is low to moderate, as the logo has no `width`. **These are not measured.**

---

## 6. On-Page SEO Audit

*Skill: `on-page-seo-checker` (bulk mode) and `serp-markup-builder` (meta mode).*

#### 3. On-page audit (on-page-seo-checker, bulk mode)

##### 3a. Template groups and sample findings (Measured from raw HTML; word counts include nav, the global FAQ and the footer)

| Template group | URLs | Sampled | Pattern-level findings |
|---|---|---|---|
| Core landing | `/`, `/how-it-works`, `/quiz`, `/stories` | all | Titles run long (72, 71) or very short (`/stories` 25: "Stories · GenMyō \| GenMyo"). H1s are slogan-style without keywords (`/` "Wellness apps read your mood. We read your story."; `/how-it-works` "Meet The Mirror."). |
| Conversion | `/join`, `/linktree` | both | Thin (214 / 153 words). The H1 is just "GenMyō". `/join` title has a double brand ("Start on WhatsApp - GenMyo \| GenMyo"). |
| B2B | `/for-business`, `/partners` | both | Strongest on-page: specific H1s and their own FAQs. `/partners` title (33) is short. Some /for-business H2s include the subtitle text ("What does HR actually see?Aggregate signals only.…"). |
| Trust | `/founders-story`, `/team`, `/philosophy`, `/privacy`, `/faq`, `/100-conversations`, `/crisis` | all | Good depth (986–1752 words). Person schema is present. `/faq` carries 2 FAQPage blocks. |
| Cluster articles | feeling-stuck*, guided-reflection*, philosophy-*, self-awareness, inner-alignment, quiet-wellness, ai-journaling*, alternatives/* | 9 | About 240 unique words (T-08). Shared closing H2 "Stop looping. Start reflecting." The visible eyebrow leaks the internal category. No links to hubs or siblings. BlogPosting has no author or image. |
| Reflection-questions | `/reflection-questions/*` (10) | via crawl | All orphans. They link back with the anchor "Back to Guided Reflection Pillar" / "Back to Feeling Stuck Pillar" ("Pillar" is SEO jargon). |
| Blog | `/blog` + 2 posts | all | Post titles are 89 and 82 chars, with a double brand ("· GenMyō Blog \| GenMyo"). BlogPosting has an author (Rajit Punshi) and dates. Each post is linked only from `/blog`. |

##### 3b. Per-URL table (Measured; the description is the page-specific Helmet value, i.e. the second tag)

| URL | Title (len) | Meta desc len | H1 | H2 / H3 count | Primary KW (Estimated) | Imgs / missing alt | Int links (unique) / ext | Words | CTA to /join | JSON-LD types |
|---|---|---|---|---|---|---|---|---|---|---|
| / | AI Guided Reflection on WhatsApp - The Mirror Project by GenMyo \| GenMyo (72) | 185 | Wellness apps read your mood. We read your story. | 7 / 1 | AI guided reflection WhatsApp | 2 / 0 | 32 (18) / 4 | 1313 | 4 | Org×2, WebSite×2, Service, FAQPage |
| /how-it-works | How The Mirror Project Works - 3 Steps, 2 Minutes, in WhatsApp \| GenMyo (71) | 152 | Meet The Mirror. | 4 / 4 | how guided reflection on WhatsApp works | 1 / 0 | 31 (24) / 4 | 1211 | 2 | HowTo, FAQPage |
| /join | Start on WhatsApp - GenMyo \| GenMyo (35) | 68 | GenMyō | 1 / 3 | start guided reflection WhatsApp | 2 / 1 (decorative `alt=""`, OK) | 27 (20) / 3 | 214 | n/a | HowTo |
| /quiz | What's Your Inner Weather? - 2-Min Reflection Quiz \| GenMyo (59) | 130 | What's your inner weather? | 2 / 1 | inner weather quiz / reflection quiz | 1 / 0 | 23 (18) / 4 | 847 | 1 | Quiz, FAQPage |
| /for-business | Employee Wellbeing on WhatsApp · For Business \| GenMyo (54) | 139 | Employee wellbeing your people actually use, on WhatsApp. | 13 / 21 | employee wellbeing WhatsApp | 1 / 0 | 31 (19) / 3 | 1151 | 2 (+pilot CTA) | WebPage, Breadcrumb, Service, FAQPage |
| /partners | Become a Guide or Mentor \| GenMyo (33) | 155 | People start with a question. Then they need a person. | 6 / 12 | mindfulness guide jobs / become a mentor | 1 / 0 | 33 (20) / 3 | 833 | 1 | FAQPage |
| /founders-story | The GenMyō Story - A Letter from Founder Rajit Punshi \| GenMyo (62) | 138 | The GenMyō Story | 12 / 5 | GenMyo founder story | 6 / 0 | 25 (18) / 5 | 1752 | 2 | AboutPage, Person, FAQPage |
| /team | The People Behind GenMyo - Team & Founders \| GenMyo (51) | 127 | Founding Team & Advisory Network | 7 / 1 | GenMyo team | 5 / 0 | 24 (18) / 8 | 1293 | 2 | Person×4, FAQPage |
| /philosophy | Our Philosophy - Why GenMyo Is Quiet on Purpose \| GenMyo (56) | 202 | Why GenMyo Exists | 5 / 9 | slow wellness philosophy | 1 / 0 | 31 (24) / 4 | 1089 | 2 | AboutPage, FAQPage |
| /stories | Stories · GenMyō \| GenMyo (25) | 127 | Four lives. Four generations. | 9 / 6 | guided reflection stories | 3 / 0 | 25 (18) / 4 | 2388 | 2 | FAQPage |
| /100-conversations | The 100 Conversations Report - Why Wellness Content Fails \| GenMyo (66) | 157 | The 100 Conversations Report | 6 / 4 | wellness research report | 1 / 0 | 26 (18) / 4 | 1307 | 3 | Article, Dataset, FAQPage |
| /blog | The GenMyo Journal - Notes on Reflection, Clarity & Quiet Growth \| GenMyo (73) | 127 | Notes on the inner life. | 2 / 3 | reflection blog | 3 / 0 | 26 (20) / 4 | 878 | 2 | Blog, FAQPage |
| /blog/the-conversation-after-the-workshop | …Where Real Reflection Starts · GenMyō Blog \| GenMyo (89) | 144 | The Conversation After the Workshop - Where Real Reflection Starts | 2 / 1 | after wellness workshop reflection | 2 / 0 | 25 (18) / 4 | 1372 | 2 | BlogPosting, FAQPage |
| /blog/what-a-hundred-honest-conversations-taught-us | …About Feeling Stuck · GenMyō Blog \| GenMyo (82) | 156 | What 100 Honest Conversations Taught Us About Feeling Stuck | 2 / 1 | feeling stuck lessons | 2 / 0 | 25 (18) / 4 | 1354 | 2 | BlogPosting, FAQPage |
| /emotional-check-in | How to Do an Emotional Check-In - Without the Pressure \| GenMyo (63) | 165 | How to Do an Emotional Check-In | 8 / 10 | emotional check-in | 1 / 0 | 32 (24) / 4 | 1696 | 3 | WebPage, HowTo, FAQPage×2 |
| /feeling-stuck | Feeling Stuck? The Practical Guide to Self-Reflection \| GenMyo (62) | 138 | Feeling Stuck? The Practical Guide to Self-Reflection | 4 / 2 | feeling stuck | 1 / 0 | 26 (18) / 4 | 990 (~240 unique) | 3 | BlogPosting, Breadcrumb(404), FAQPage |
| /guided-reflection | The Guided Reflection Guide: How to Question Wisely \| GenMyo (60) | 128 | same as title | 4 / 1 | guided reflection | 1 / 0 | 26 (18) / 4 | 941 (~190 unique) | 3 | BlogPosting, Breadcrumb(404), FAQPage |
| /self-awareness | How to Build Self-Awareness: A Practical, App-Free Guide \| GenMyo (65) | 121 | same | 4 / 1 | how to build self-awareness | 1 / 0 | 26 (18) / 4 | 970 | 3 | BlogPosting, Breadcrumb(404), FAQPage |
| /alternatives/rosebud | Rosebud Journal Alternative - Quiet & App-Free Reflection \| GenMyo (66) | 147 | The App-Free Alternative to Rosebud | 6 / 1 | rosebud alternative | 1 / 0 | 25 (18) / 4 | 1109 | 2 | WebPage, FAQPage |
| /ai-journaling-vs-therapy | AI Journaling vs. Therapy: When to Use Which \| GenMyo (53) | 134 | same | 4 / 1 | AI journaling vs therapy | 1 / 0 | 26 (18) / 4 | 1021 | 3 | BlogPosting, Breadcrumb(404), FAQPage |
| /faq | GenMyo FAQ - Is It Free? Is It Private? Is It Therapy? \| GenMyo (63) | 158 | Frequently Asked Questions | 2 / 1 | GenMyo FAQ | 1 / 0 | 25 (18) / 4 | 1573 | 2 | FAQPage×2 |
| /privacy | Privacy & Your Data - What GenMyo Stores, and What It Doesn't \| GenMyo (70) | 163 | Privacy, plainly stated. | 1 / 1 | GenMyo privacy | 1 / 0 | 23 (18) / 4 | 986 | 1 | FAQPage |
| /crisis (should be noindex) | If you need support - Crisis helplines \| GenMyo (47) | 140 | You are not alone | 1 / 1 | - | 1 / 0 | 25 (18) / 6 | 851 | 2 | FAQPage (generic GenMyo FAQ on a crisis page) |

Notes:
- The first meta description on every page is the template's 157-char text ("Feeling stuck or overwhelmed? Join The Mirror Project free…"), on top of the page-specific one shown above.
- Every page uses the same og:image.
- No `wa.me` links exist anywhere; every CTA goes through the `/join` form.
- The generic GenMyo FAQ also renders on `/crisis`, which is inappropriate in that context. Remove it there.

##### 3c. Priority pages: per-element scores (/10, Measured evidence, keywords Estimated)

The target keywords were inferred from the content. This is a preliminary audit: validate the keywords against GSC or volume data before acting. Status: DONE_WITH_CONCERNS.

| Element | `/` | `/join` | `/how-it-works` | `/for-business` | `/emotional-check-in` | `/feeling-stuck` |
|---|---|---|---|---|---|---|
| Title | 6. 72 chars, will truncate; brand appears twice ("by GenMyo \| GenMyo"); keyword is front-loaded | 4. 35 chars; double brand; no "guided reflection" | 5. 71 chars, truncates; brand-led ("The Mirror Project") rather than keyword-led | 9. 54 chars; keyword first | 8. 63 chars; keyword in the first 25 chars | 8. 62 chars; keyword first |
| Meta description | 4. Template duplicate plus a 185-char page description (truncates) | 3. 68 chars, plus the template duplicate | 7. 152 chars, but the template duplicate is present | 7. 139 chars; CTA "Book a GenMyo pilot"; duplicate present | 6. 165 chars (slightly long); duplicate present | 6. 138 chars; duplicate present |
| Headers | 5. Slogan H1 with no keyword; h2→h4 skip | 2. H1 "GenMyō"; one H2 | 5. H1 "Meet The Mirror." with no keyword; H2s are fine | 7. Strong H1; 13 H2s, some with paragraph text inside the heading | 9. Question-led H2s ("Why does checking in with yourself feel hard?") | 7. Good H1; question H2s; the closing H2 is generic |
| Content structure | 6. 1313 words, 667 of them the global FAQ | 3. 214 words | 6. 1211 words, 667 of them FAQ | 8. 1151 words; comparison table; pilot spec | 8. 1696 words; HowTo + 5 specific FAQs | 3. About 240 unique words; the "71% of members" stat has no source on the page (route to claims review) |
| Keyword usage | 7. "guided reflection", "WhatsApp" in title, description and body | 4 | 6 | 8 | 9 | 7 |
| Internal links | 6. 16 unique targets, all nav; no link to the cluster hubs | 5. Includes /faq and /crisis (only page linking to /faq) | 8. "Guides on Inner Wellness & Growth" links to the hubs | 6. Nav only, plus /crisis | 8. Links to 6 guides | 2. No links to its own spokes (feeling-stuck-in-life, -but-busy, -in-your-20s, stuck-in-a-job…) |
| Images | 7. 2 images with alt; the logo alt "GENMYŌ"; the logo is a 77 KB PNG | 7. Decorative image has `alt=""` | 7 | 7 | 7 | 7 |
| Page-level tags | 3. Canonical→307 host; 2 og:url; Org/WebSite duplicated | 3. Same canonical host issue; HowTo on a form page | 4. Canonical/og duplicates | 5. Canonical issue; schema otherwise good | 3. Canonical issue + FAQPage×2 | 2. Canonical issue + Breadcrumb→404 + visible "Informational (Stuck)" |
| **Overall /80** | **44** | **31** | **48** | **57** | **58** | **42** |

##### 3d. Fixes per priority page, with optimized meta (serp-markup-builder, meta mode)

Every page also gets these sitewide fixes: P0 canonical host (T-01) and P1 deploy to remove the duplicate template meta (T-04). All character counts below are Measured with Python `len()`.

**`/`** (KW, Estimated: "AI guided reflection on WhatsApp")
- P1: shorten the title.
- P1: cut the description to 160 characters or fewer.
- P2: add a visually secondary keyword line under the slogan H1, or make the H1 "AI guided reflection on WhatsApp", with the slogan as an H2/eyebrow. Decision for the brand owner.
- P2: link to `/guided-reflection`, `/feeling-stuck` and `/faq` from the body.
- P2: fix the h4 skip.
- Title options:
  1. `AI Guided Reflection on WhatsApp | The Mirror Project` (53)
  2. `Guided Reflection on WhatsApp, Free in 2 Minutes | GenMyo` (57)
  3. `AI Self-Reflection on WhatsApp, No App Needed | GenMyo` (54)
- Description options:
  1. `Feeling stuck or overwhelmed? The Mirror Project is a free 2-minute guided reflection inside WhatsApp. No app, no feed, no advice. Start your first reflection.` (159)
  2. `GenMyo's Mirror Project asks a few honest questions on WhatsApp to help you see what's going on. Free, private, not therapy. Begin in two minutes today.` (152)
  3. `AI-guided self-reflection that lives in WhatsApp: one question at a time, no app to download and no streaks. Free to start. Try The Mirror Project now.` (151)

**`/join`** (KW, Estimated: "start guided reflection on WhatsApp")
- P1: replace the "GenMyō" H1 with "Start your free guided reflection on WhatsApp".
- P1: write a full description.
- P2: add around 150 words of reassurance copy (privacy, STOP/DELETE, not therapy). Much of this is already in the step cards.
- P2: the HowTo schema is acceptable but low value. Optional.
- Title options:
  1. `Start Your Free Guided Reflection on WhatsApp | GenMyo` (54)
  2. `Join The Mirror Project: Free Reflection on WhatsApp` (52)
  3. `Begin a 2-Minute Guided Reflection on WhatsApp | GenMyo` (55)
- Description options:
  1. `Share a few details and The Mirror starts your free guided reflection on WhatsApp. No app, no card, stop any time. It takes about two minutes. Start now.` (153)
  2. `Begin The Mirror Project on WhatsApp: add your first name, send hello, then answer a few honest questions at your own pace. Free and private. Start today.` (154)
  3. `Ready to reflect? Join The Mirror Project free and get your first guided question on WhatsApp in minutes. No download, no account, no advice. Begin now.` (152)

**`/how-it-works`** (KW, Estimated: "how guided reflection on WhatsApp works")
- P1: shorten the title.
- P2: H1 "How The Mirror works: guided reflection in WhatsApp", keeping "Meet The Mirror." as the eyebrow.
- P2: the HowTo stays for AEO value (no rich result on desktop).
- Title options:
  1. `How Guided Reflection on WhatsApp Works: 3 Steps | GenMyo` (57)
  2. `How The Mirror Project Works: 3 Steps, 2 Minutes on WhatsApp` (60)
  3. `How It Works: AI Guided Reflection in WhatsApp | GenMyo` (55)
- Description options:
  1. `Send one message, answer a few honest questions, leave with one clear next step. See exactly how a GenMyo reflection works on WhatsApp. Try it free today.` (154)
  2. `The Mirror Project in three steps: say hi on WhatsApp, reflect with guided questions, and keep what you notice. About two minutes, free. See how it works.` (154)
  3. `What happens in a GenMyo reflection, message by message: no app, no streaks, no advice, just questions on WhatsApp. Read the steps, then start for free.` (152)

**`/for-business`** (KW, Estimated: "employee wellbeing WhatsApp")
- P2: move the subtitle text out of the H2 elements.
- P2: add internal links from `/100-conversations` and the blog post "The Conversation After the Workshop" (B2B-relevant).
- P2: separate the B2B nav (see §6).
- Title options:
  1. `Employee Wellbeing on WhatsApp, No App to Install | GenMyo` (58)
  2. `WhatsApp Employee Wellbeing Pilot for HR Teams | GenMyo` (55)
  3. `Anonymous Employee Wellbeing on WhatsApp | GenMyo Business` (58)
- Description options:
  1. `Anonymous, aggregate employee wellbeing delivered on WhatsApp. No app to install, not therapy, not surveillance. See what HR sees and book a 6-week pilot.` (154)
  2. `Wellbeing programs fail on engagement. GenMyo meets employees in WhatsApp with 2-minute guided reflections and aggregate-only insights. Book a pilot.` (149)
  3. `Give 50 to 200 people a private reflection space on WhatsApp while HR sees anonymous aggregate trends only. No installs, no app logins. Request a pilot.` (152)

**`/emotional-check-in`** (KW, Estimated: "emotional check-in")
- P1: keep one FAQPage, the page-specific 5 Qs.
- P2: trim the description to 160 characters or fewer.
- P2: this page receives the 308s from `/ai-journaling` and `/whatsapp-journaling`. Check that its copy covers that intent, or point those redirects at `/free-ai-journaling` instead (decision needed).
- Title options:
  1. `Emotional Check-In: How to Do One in 2 Minutes | GenMyo` (55)
  2. `How to Do an Emotional Check-In, With Guided Questions` (54)
  3. `Emotional Check-In Questions, Guided on WhatsApp | GenMyo` (57)
- Description options:
  1. `An emotional check-in helps you name what you feel before you react. Learn how to do one, the questions to ask, and try a guided check-in on WhatsApp.` (150)
  2. `How to do an emotional check-in in two minutes: why it feels hard, which questions to ask, and how a guided WhatsApp check-in removes the blank page.` (149)
  3. `Daily or weekly emotional check-ins without the pressure. Get simple questions to ask yourself, then let The Mirror guide one on WhatsApp. Free to try.` (151)

**`/feeling-stuck`** (KW, Estimated: "feeling stuck")
- P0: link to all of its spokes (T-03).
- P1: expand to 1,000+ unique words.
- P1: remove the global FAQ and add 4 stuck-specific Q&As.
- P1: fix the breadcrumb and hide the "Informational (Stuck)" label.
- P1: source or remove the "71% of members" claim.
- The title and H1 are fine as they are.

**OG / Twitter / canonical block (template for every page; host = DECISION from T-01, shown here with www as primary)**
```html
<title>{page title}</title>
<meta name="description" content="{page description}">
<link rel="canonical" href="https://www.genmyo.ai{path}">
<meta name="robots" content="index, follow">            <!-- noindex, nofollow on /crisis, 404 -->
<meta property="og:type" content="website">              <!-- "article" on blog/cluster pages -->
<meta property="og:site_name" content="GenMyo">
<meta property="og:url" content="https://www.genmyo.ai{path}">
<meta property="og:title" content="{page title without '| GenMyo'}">
<meta property="og:description" content="{page description}">
<meta property="og:image" content="https://www.genmyo.ai/og-image.jpg">  <!-- compress <300 KB; per-section images later -->
<meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">
<meta property="og:locale" content="en_US">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:site" content="@GenmyoAI">
<meta name="twitter:title" content="{same as og:title}">
<meta name="twitter:description" content="{page description}">
<meta name="twitter:image" content="https://www.genmyo.ai/og-image.jpg">
```
Rule: emit each of these tags **exactly once**, from Helmet/prerender only, with no static duplicates in index.html. The og:image dimensions 1200×630 come from the BlogPosting JSON-LD's ImageObject on the live site; confirm them against the actual file.

### Structured data (serp-markup-builder, schema mode)

#### 4. Structured data (serp-markup-builder, schema mode)

##### 4a. Findings (Measured: `schema_lint.py --html` on 9 pages; parse errors 0)

| Page | Types present | Issues |
|---|---|---|
| All pages | Organization + WebSite (static block from index.html) | `sameAs` missing (lint: `missing_recommended: ['sameAs']`). The Helmet `@graph` on `/` has `"sameAs": []`, an empty array, although the footer links LinkedIn, Instagram and X. No `founder` or `alternateName` on live (both are present in the uncommitted repo `index.html` diff). The logo is `favicon.png`, so supply a square logo of at least 112 px. `@id`/`url` use the apex host (T-01). |
| `/` | Org×2, WebSite×2, Service (Offer price 0), FAQPage | Duplicate Org and WebSite (T-06). |
| `/emotional-check-in` | WebPage, HowTo, FAQPage×2 | Duplicate FAQPage. HowTo is missing the recommended `image`. HowTo desktop rich results have been deprecated since 2023. |
| `/faq` | FAQPage×2 | Duplicate. |
| Cluster pages (feeling-stuck etc.) | BlogPosting, BreadcrumbList, FAQPage | BlogPosting is missing `author`, `image` and `mainEntityOfPage` (lint: `missing_recommended: ['image','author']`). The breadcrumb's 2nd item points to a 404 (T-09). The FAQPage is the generic sitewide one (T-07). |
| Blog posts | BlogPosting (author Person "Rajit Punshi", dates 2026-07-01), FAQPage | No BreadcrumbList. `mainEntityOfPage`/`url` use **www** while the canonical uses apex, which is inconsistent. `worksFor.name` "GenMyō" differs from the Org name "GenMyo", so link it by `@id` instead. |
| `/team` | Person×4, FAQPage | Persons are not linked to the Organization via `worksFor @id`. Check that `sameAs` (LinkedIn) is present per person. |
| `/founders-story` | AboutPage, Person | OK. Add `mainEntity` → Person `@id`. |
| `/for-business` | WebPage, BreadcrumbList, Service, FAQPage (8 page-specific) | The best-structured page. |
| `/100-conversations` | Article, Dataset, FAQPage | Dataset needs `creator`, `license` and `distribution`/`variableMeasured` for Dataset Search. Otherwise remove it. Not linted further. |
| `/crisis` | FAQPage (generic) | Remove the FAQPage. The page should be noindex. |

**Rich-result reality check:**
- Google **retired FAQ rich results on 2026-05-07**; they now appear only for authoritative government and health sites.
- **HowTo** desktop rich results have been deprecated since 2023.
- Keep both only for AEO and entity value. **Do not expect SERP accordions.**
- Rich-result-eligible types that are worth having: BreadcrumbList, Article/BlogPosting (Top Stories/article features), Organization (logo/knowledge panel), and Dataset (Dataset Search).

##### 4b. Recommended JSON-LD (only facts visible on the live site; `{{…}}` = placeholder to fill in)

**Sitewide: one `@graph` in the prerendered head (replaces both current Org/WebSite blocks).** The host is shown as www, per the T-01 decision.
```json
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://www.genmyo.ai/#organization",
      "name": "GenMyo",
      "alternateName": ["GenMyō", "The Mirror Project by GenMyo"],
      "url": "https://www.genmyo.ai/",
      "logo": { "@type": "ImageObject", "url": "https://www.genmyo.ai/{{square-logo-512.png}}", "width": 512, "height": 512 },
      "description": "GenMyo is an inner wellness platform delivered through WhatsApp. Its core experience, The Mirror Project, is an AI-guided reflection. Not therapy, not a diagnostic tool, not a crisis service.",
      "email": "hello@genmyo.ai",
      "foundingDate": "2025",
      "founder": { "@id": "https://www.genmyo.ai/team#rajit-punshi" },
      "sameAs": [
        "https://www.linkedin.com/company/genmyo",
        "https://www.instagram.com/genmyoai/",
        "https://x.com/GenmyoAI"
      ]
    },
    {
      "@type": "WebSite",
      "@id": "https://www.genmyo.ai/#website",
      "url": "https://www.genmyo.ai/",
      "name": "GenMyo",
      "alternateName": "GenMyō",
      "publisher": { "@id": "https://www.genmyo.ai/#organization" },
      "inLanguage": "en"
    }
  ]
}
```
(`foundingDate`, `email` and the social URLs are all taken from the live JSON-LD or footer.)

**Cluster / guide page (e.g. `/feeling-stuck-in-life`): BlogPosting + a working BreadcrumbList**
```json
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "BlogPosting",
      "@id": "https://www.genmyo.ai/feeling-stuck-in-life#article",
      "mainEntityOfPage": "https://www.genmyo.ai/feeling-stuck-in-life",
      "headline": "Why You Feel Stuck in Life & How to Step Out of the Loop",
      "description": "Explore the psychological roots of feeling stuck in life. Learn why traditional advice fails and how slow, honest questioning offers a path forward.",
      "datePublished": "{{YYYY-MM-DD as shown on page}}",
      "dateModified": "{{YYYY-MM-DD 'Last updated' on page}}",
      "author": { "@type": "Organization", "@id": "https://www.genmyo.ai/#organization" },
      "publisher": { "@id": "https://www.genmyo.ai/#organization" },
      "image": "https://www.genmyo.ai/og-image.jpg",
      "inLanguage": "en",
      "isPartOf": { "@id": "https://www.genmyo.ai/#website" }
    },
    {
      "@type": "BreadcrumbList",
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.genmyo.ai/" },
        { "@type": "ListItem", "position": 2, "name": "Feeling stuck", "item": "https://www.genmyo.ai/feeling-stuck" },
        { "@type": "ListItem", "position": 3, "name": "Why you feel stuck in life" }
      ]
    }
  ]
}
```
If a named person reviews the guides, use `author: Person` with a visible byline. Do not add a person who is not shown on the page.

**Blog post: add a BreadcrumbList and unify the host and `@id`s** (keep the existing author "Rajit Punshi, Founder & CEO" and the date 2026-07-01)
```json
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "BlogPosting",
      "@id": "https://www.genmyo.ai/blog/the-conversation-after-the-workshop#article",
      "mainEntityOfPage": "https://www.genmyo.ai/blog/the-conversation-after-the-workshop",
      "headline": "The Conversation After the Workshop - Where Real Reflection Starts",
      "datePublished": "2026-07-01",
      "dateModified": "2026-07-01",
      "articleSection": "Founder's note",
      "author": { "@id": "https://www.genmyo.ai/team#rajit-punshi" },
      "publisher": { "@id": "https://www.genmyo.ai/#organization" },
      "image": { "@type": "ImageObject", "url": "https://www.genmyo.ai/og-image.jpg", "width": 1200, "height": 630 }
    },
    {
      "@type": "BreadcrumbList",
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.genmyo.ai/" },
        { "@type": "ListItem", "position": 2, "name": "Blog", "item": "https://www.genmyo.ai/blog" },
        { "@type": "ListItem", "position": 3, "name": "The Conversation After the Workshop" }
      ]
    }
  ]
}
```

**`/team`: Person nodes linked to the Organization** (names are taken from the live H2s; only Rajit's title is visible in the existing JSON-LD)
```json
{
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "Person", "@id": "https://www.genmyo.ai/team#rajit-punshi", "name": "Rajit Punshi", "jobTitle": "Founder & CEO",
      "worksFor": { "@id": "https://www.genmyo.ai/#organization" }, "sameAs": ["{{LinkedIn URL shown on /team}}"] },
    { "@type": "Person", "@id": "https://www.genmyo.ai/team#sid-punshi", "name": "Sid Punshi", "jobTitle": "{{title shown on /team}}",
      "worksFor": { "@id": "https://www.genmyo.ai/#organization" } },
    { "@type": "Person", "@id": "https://www.genmyo.ai/team#gaurav-singh", "name": "Gaurav Singh", "jobTitle": "{{title shown on /team}}",
      "worksFor": { "@id": "https://www.genmyo.ai/#organization" } },
    { "@type": "Person", "@id": "https://www.genmyo.ai/team#deepak-saxena", "name": "Deepak Saxena", "jobTitle": "{{title shown on /team}}",
      "worksFor": { "@id": "https://www.genmyo.ai/#organization" } }
  ]
}
```

**Hub pages (`/guided-reflection`, `/feeling-stuck`, `/philosophy`, and a new `/guides`): CollectionPage + ItemList of their spokes**
```json
{
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  "@id": "https://www.genmyo.ai/guided-reflection#hub",
  "name": "Guided reflection",
  "isPartOf": { "@id": "https://www.genmyo.ai/#website" },
  "mainEntity": { "@type": "ItemList", "itemListElement": [
    { "@type": "ListItem", "position": 1, "url": "https://www.genmyo.ai/guided-reflection-morning" },
    { "@type": "ListItem", "position": 2, "url": "https://www.genmyo.ai/guided-reflection-end-of-day" },
    { "@type": "ListItem", "position": 3, "url": "https://www.genmyo.ai/guided-reflection-weekly-review" }
  ]}
}
```
Only add this once the hub visibly lists those links.

**FAQPage policy:** one FAQPage per page, containing only the Q&As visible on that page. Keep it for AEO. No rich-result promise.

**Placement and validation:**
1. Emit everything from the Helmet/prerender path only, one `<script type="application/ld+json">` per page holding an `@graph`.
2. Run `py -3 -I "$P/scripts/connectors/schema_lint.py" https://www.genmyo.ai/<path>` on every template. Expect 0 errors and no duplicate types.
3. Run Google Rich Results Test (URL mode) for `/`, one blog post and one cluster page, then the Schema.org validator.
4. In GSC Enhancements, watch Breadcrumbs and "Unparsable structured data".

---

## 7. Google Keyword Research

*Skills: `keyword-research` and `serp-analysis`. 240 real queries (177 B2C, 63 B2B), each found via Google Autocomplete across US/GB/IN/SG/AU, live SERPs or forum threads. Volume, KD and CPC are **Unknown** in every row because no SEO tool or Search Console was connected. Rows are evidence that a query exists, not demand estimates.*

> **Correction from the coordinator:** some rows recommend `/whatsapp-journaling`, `/ai-journaling` or `/reflection-prompt-generator` as target URLs. On the live site these **308-redirect** (to `/emotional-check-in`, `/emotional-check-in` and `/join` respectively; Measured with curl). Treat them as **"new dedicated page needed (remove the redirect)"** decisions, not existing assets. §8 reflects this.

### 7.0 What people actually search to reach genmyo.ai: Google Search Console (first-party, Measured)

*Source: Search Console domain property `sc-domain:genmyo.ai`, Performance → Search results, last 3 months (2026-08-01 → 2026-10-31), read in the owner's browser on 2026-11-03. Approach follows `keyword-research` (GSC striking-distance shortcut) and `performance-monitor`. Google withholds rare or anonymised queries, so the query rows add up to less than the totals.*

**Totals:** **96 clicks · 1,210 impressions · 8% CTR · average position 7.**

**All 33 queries Google reported:**

| Query | Clicks | Impr. | CTR | Pos. | Read |
|---|---|---|---|---|---|
| genmyo | **71** | 363 | 19.6% | 2.5 | **74% of all clicks are the brand name.** Position 2.5 for its own name means something outranks it |
| gen my | 0 | 26 | 0% | 30.7 | Misspelt brand |
| rajit punshi | 0 | 24 | 0% | 6.4 | Founder name |
| %"9820466726" aasra / +"9820466726" aasra | 0 | 20 | 0% | ~8.9 | **AASRA crisis-helpline number**, served by `/crisis` (indexable, see T-05) |
| during wait emotional check | 0 | 16 | 0% | 9.1 | Emotional check-in intent |
| genmio / genmoy / genymo / genmy / genomy | 0 | 15 | 0% | 2–10 | Misspellings of the brand |
| why do i feel disconnected from myself | 0 | 6 | 0% | 41.3 | Problem-aware, page 4–5 |
| myo ai | 0 | 4 | 0% | 14.8 | Partial brand |
| feeling disconnected / disconnection from self / feel disconnected from myself / feeling disconnected from yourself / disconnected from self | 0 | 11 | 0% | 22–43 | `/feeling-disconnected` cluster, pages 3–5 |
| emotional check in / ai emotion check in / emotional checkin / feeling check in / emotion checkin / feeling check / emotional checking / check in emocional | 0 | 9 | 0% | 2–11 | `/emotional-check-in` cluster, **striking distance (pos. 2–11)** |
| through the mirror to you ai | 0 | 1 | 0% | 4.0 | Product name |
| app genmymodel, leadfather login, what's the best of them, … | 0 | ~4 | 0% | - | Irrelevant noise |

**Top pages:**

| Page | Clicks | Impr. | CTR | Pos. |
|---|---|---|---|---|
| / | 84 | 603 | 13.9% | 4.8 |
| /founders-story | 3 | 81 | 3.7% | 3.7 |
| /free-ai-journaling | 3 | 58 | 5.2% | 9.8 |
| /emotional-check-in | 2 | **224** | 0.9% | 7.9 |
| /partners | 2 | 142 | 1.4% | 4.1 |
| /philosophy | 1 | **223** | 0.4% | 4.5 |
| /feeling-disconnected | 1 | 96 | 1% | 14.4 |
| /inner-alignment | 1 | 15 | 6.7% | 6.4 |
| /how-it-works | 0 | 107 | 0% | 3.6 |
| /stories | 0 | 106 | 0% | 3.9 |

**Countries:**

| Country | Clicks | Impr. | CTR | Pos. |
|---|---|---|---|---|
| India | 39 | 127 | 30.7% | 4.7 |
| Singapore | 16 | 36 | 44.4% | 3.9 |
| Philippines | 12 | 85 | 14.1% | 5.7 |
| United States | 5 | **292** | 1.7% | 7.7 |
| Netherlands | 2 | 31 | 6.5% | 4.9 |
| Indonesia | 2 | 21 | 9.5% | 16.3 |
| UAE | 2 | 12 | 16.7% | 5.3 |
| Belgium | 2 | 11 | 18.2% | 2.9 |
| Pakistan | 2 | 10 | 20% | 7.0 |
| Uzbekistan | 2 | 4 | 50% | 6.0 |

**Page indexing:** **38 indexed / 62 not indexed.**

| Reason | Pages |
|---|---|
| Discovered – currently not indexed | 35 |
| Alternate page with proper canonical | 24 |
| Page with redirect | 3 |

**What this proves:**
1. **Organic search is almost entirely brand search.** 71 of 96 clicks come from people who already know "genmyo". No non-brand query earned a single click in 3 months, which confirms the 0-of-38 SERP samples (§7).
2. **The two P0 issues are confirmed by Google itself.**
   - 35 pages are "Discovered – currently not indexed", matching the 36 orphaned cluster pages (T-02).
   - 24 are "Alternate page with proper canonical", matching the apex/www split with the 307 (T-01).
   - Only 38 of ~100 known URLs are indexed.
3. **The market is India and Singapore.** They produce 55 of 96 clicks, with high CTR, while the US produces 292 impressions but only 5 clicks. This answers the open "primary market" question (§3, §28) with first-party evidence: **India first, then Singapore**.
4. **The real non-brand openings are emotional check-in and feeling disconnected.**
   - `/emotional-check-in` (224 impr., pos. 7.9) and `/philosophy` (223 impr., pos. 4.5) get seen but not clicked (0.4–0.9% CTR). Rewrite their titles and meta descriptions (§6.3d) for a quick CTR win.
   - The emotional-check-in queries already sit at positions 2–11.
   - The "disconnected from myself" queries sit at 22–43 and need content depth and internal links.
5. **The brand query isn't fully owned (position 2.5),** and misspellings (gen my, genmio, genymo) are common. That's more reason for Organization schema, `sameAs` and consistent "GenMyo / GenMyō" naming.
6. **Crisis-helpline searches reach `/crisis`** (AASRA number, 20 impressions). Showing a helpline to someone looking for it is benign, but GenMyo is not a crisis service. Keep `/crisis` **noindex** as planned (T-05), so a dedicated helpline directory serves those searches, not a wellness brand.

**Next:**
- Add the GSC query export to the monthly report (`performance-monitor`).
- Track the striking-distance set (emotional check-in at positions 2–11, `/philosophy` and `/how-it-works` at positions 3–5 with 0 clicks) weekly.
- Re-check the indexing report 2–4 weeks after the host and orphan fixes deploy.

### 7.1 Keyword research from Autocomplete, SERPs and forums (keyword-research skill)

#### Skills executed

| Skill | Version | Phases run | Notes |
|---|---|---|---|
| `seo-geo/survey/keyword-research` (SKILL.md + `keyword-prioritization-framework.md`) | 20.2.0 | 1 Scope, 2 Discover, 3 Variations, 4 Classify, 6 GEO-Check, 7 Cluster, 8 Deliver. **Phase 5 Score = NOT_SCORED** | No `~~SEO tool` / Search Console connected, so volume, KD and CPC are **Unknown** for every row. Per the skill, Opportunity = (Volume × Intent Value) / Difficulty is therefore **NOT_SCORED** for every keyword. I used a qualitative priority (GenMyo relevance × conversion potential × observed SERP softness) instead, labelled **Estimated**. |
| `seo-geo/survey/serp-analysis` (SKILL.md + `serp-feature-taxonomy.md`) | 20.2.0 | 1 Bind query, 2 Composition (organic only), 3 Top pages, 4 Patterns, 6 Intent, 8 Recommendations. **Step 7 True Difficulty = NOT_SCORED** | We have no top-10 authority or backlink inputs, so True Difficulty is NOT_SCORED. Each cluster gets a qualitative difficulty read labelled **Estimated**. PAA, AI Overview, ads and featured-snippet presence **cannot be observed** with these tools: Firecrawl returns organic results only, and WebSearch shows no SERP modules. These are marked "not observable", never guessed. |

**Tools and evidence labels**
- `suggest.py` (Google Autocomplete, unofficial endpoint): 86 seed × geo calls, 1.5 s apart, hl=en, gl=US/GB/IN/SG/AU. All returned HTTP 200. **Measured: the query exists.** It is NOT volume.
- `firecrawl.py search --limit 10` (keyless) gives live Google organic top 10. There were 23 US queries in batch 1 and 20 in batch 2 (geo variants plus brand checks). **Measured: organic SERP, 2026-11-03.**
- `pageviews.py` (Wikimedia) gives a 12-month attention series. It is used only as a **Proxy** trend, never as volume.
- WebSearch was used for Reddit/forum phrasing and vendor landscapes. Its results include third-party Reddit mirrors (`reddit.sentinel-team.org` etc.), and these are cited as such.
- Google Trends: not accessible programmatically. **Trend = Unknown** unless a Wikipedia **Proxy** is noted.
- **Volume / KD / CPC = `Unknown (no SEO tool or GSC connected)` in every row.** No third-party numbers were found with a source URL that could be attributed to a specific keyword, so none are quoted.

**Legend for the tables**
- Intent: Info = Informational; Prob = Problem-aware; Sol = Solution-aware; Prod = Product-aware; Comm = Commercial investigation; Trans = Transactional; Nav = Navigational.
- Funnel: Aw = Awareness (TOFU); Con = Consideration (MOFU); Conv = Conversion (BOFU); Ret = Retention.
- Evidence: AC = Google Autocomplete (geo noted); SERP = live Firecrawl top-10 title or URL; Reddit = Reddit thread (direct or mirror); WS = WebSearch result title; PAA = not observable (see above).
- V / KD / CPC: `U` = Unknown (no SEO tool / GSC). Trend: `U` = Unknown (no Trends access); `P↔` / `P↓` = Wikipedia attention proxy, flat / declining (see §Sources).
- SERP competition (observed, Estimated read): **H** = brand publishers, clinical/health sites or big SaaS fill the top 10; **M** = mixed blogs, Reddit, Medium and small vendors; **L** = thin pages, forums, small vendors or off-topic results; `ns` = not SERP-sampled.
- Rel = GenMyo relevance (1–5); Conv = conversion potential (1–5). Both Estimated.
- Opportunity score: **NOT_SCORED** for every row (volume and KD Unknown).

#### Master keyword table - B2C (real queries only)

| # | Keyword | Cluster | Intent | Funnel | Seg | Geo | Evidence | V | KD | CPC | Trend | SERP comp. | Competitors ranking (observed) | Rel | Conv | Target URL | Format |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | self reflection | C1 Self-reflection | Info | Aw/TOFU | B2C | US GB IN SG AU | AC (all 5) | U | U | U | P↓ (Introspection) | ns | – | 3 | 2 | /guided-reflection | Pillar guide |
| 2 | self reflection meaning | C1 | Info | Aw/TOFU | B2C | GB IN SG AU | AC | U | U | U | U | ns | – | 2 | 1 | /guided-reflection (definition block) | Definition + FAQ |
| 3 | self reflection definition | C1 | Info | Aw/TOFU | B2C | US | AC | U | U | U | U | ns | – | 2 | 1 | /guided-reflection | Definition block |
| 4 | self reflection journal prompts | C1 | Sol | Con/MOFU | B2C | US | AC | U | U | U | U | ns | – | 5 | 3 | /reflection-prompt-generator | Tool + list |
| 5 | self reflection journal | C1 | Sol | Con/MOFU | B2C | US IN AU | AC | U | U | U | U | ns | – | 4 | 3 | /ai-journaling | Guide |
| 6 | self reflection tools | C1 | Sol | Con/MOFU | B2C | AU | AC | U | U | U | U | ns | – | 5 | 4 | new: /self-reflection-tools | Comparison list |
| 7 | self reflection example | C1 | Info | Aw/TOFU | B2C | AU | AC | U | U | U | U | ns | – | 3 | 2 | /guided-reflection | Worked example |
| 8 | self reflection books | C1 | Comm | Con/MOFU | B2C | US | AC | U | U | U | U | ns | – | 2 | 1 | – (skip) | – |
| 9 | self reflection questions | C1 | Sol | Con/MOFU | B2C | US GB SG | AC, SERP | U | U | U | U | M-H | BetterUp, PositivePsychology, OpenUp, Indeed, Passion Planner, Breeze, Reddit r/productivity, YouTube | 5 | 3 | new: /self-reflection-questions (hub over /reflection-questions/*) | Question list + tool |
| 10 | self reflection questions to ask yourself | C1 | Sol | Con/MOFU | B2C | US | AC | U | U | U | U | ns (≈#9) | – | 5 | 3 | new: /self-reflection-questions | List |
| 11 | self reflection questions for adults | C1 | Sol | Con/MOFU | B2C | US | AC | U | U | U | U | ns | – | 5 | 3 | new: /self-reflection-questions | List |
| 12 | self reflection questions for personal growth | C1 | Sol | Con/MOFU | B2C | US | AC | U | U | U | U | ns | – | 5 | 3 | new: /self-reflection-questions | List |
| 13 | self reflection questions for growth | C1 | Sol | Con/MOFU | B2C | US | AC | U | U | U | U | ns | – | 5 | 3 | new: /self-reflection-questions | List |
| 14 | self reflection questions for journaling | C1 | Sol | Con/MOFU | B2C | US | AC | U | U | U | U | ns | – | 5 | 4 | /reflection-prompt-generator | Tool |
| 15 | self reflection questions pdf | C1 | Sol | Con/MOFU | B2C | US | AC | U | U | U | U | ns | – | 3 | 3 | new: downloadable on /self-reflection-questions | PDF lead magnet |
| 16 | self reflection questions for employees | C1 / B2B bridge | Sol | Con/MOFU | B2C/B2B | US | AC | U | U | U | U | ns | – | 4 | 3 | /for-business (resource) | List |
| 17 | daily reflection questions | C1 | Sol | Con/MOFU | B2C | US | AC | U | U | U | U | ns | – | 5 | 4 | /guided-reflection-end-of-day | List + WhatsApp CTA |
| 18 | daily reflection questions for journaling | C1 | Sol | Con/MOFU | B2C | US | AC | U | U | U | U | ns | – | 5 | 4 | /guided-reflection-end-of-day | List |
| 19 | daily reflection questions for adults | C1 | Sol | Con/MOFU | B2C | US | AC | U | U | U | U | ns | – | 5 | 4 | /guided-reflection-end-of-day | List |
| 20 | daily reflection questions for work | C1 | Sol | Con/MOFU | B2C/B2B | US | AC | U | U | U | U | ns | – | 4 | 3 | /reflection-questions/feeling-stuck-at-work | List |
| 21 | day reflection questions | C1 | Sol | Con/MOFU | B2C | US | AC | U | U | U | U | ns | – | 5 | 4 | /guided-reflection-end-of-day | List |
| 22 | reflection questions for adults | C1 | Sol | Con/MOFU | B2C | US | AC | U | U | U | U | ns | – | 5 | 3 | new: /self-reflection-questions | List |
| 23 | reflection questions for journaling | C1 | Sol | Con/MOFU | B2C | US | AC | U | U | U | U | ns | – | 5 | 4 | /reflection-prompt-generator | Tool |
| 24 | reflection questions for therapy | C1 | Info | Aw | B2C | US | AC | U | U | U | U | ns | – | 2 | 1 | – (avoid: clinical framing) | – |
| 25 | reflection questions for couples | C1 | Sol | Con | B2C | US | AC | U | U | U | U | ns | – | 2 | 2 | – (low fit) | – |
| 26 | self reflection exercises | C2 Guided reflection | Sol | Con/MOFU | B2C | US | AC, SERP | U | U | U | U | M | Medium, PositivePsychology, Brave Thinking Institute, Reddit r/DecidingToBeBetter, Yale SOM, Hive, Idealist | 5 | 3 | /guided-reflection | How-to + exercises |
| 27 | self reflection exercises for leaders | C2 / B2B | Sol | Con | B2B | US | AC | U | U | U | U | ns | – | 3 | 2 | /for-business (resource) | Guide |
| 28 | self reflection exercises for employees | C2 / B2B | Sol | Con | B2B | US | AC | U | U | U | U | ns | – | 4 | 3 | /for-business (resource) | Guide |
| 29 | self reflection exercises pdf | C2 | Sol | Con | B2C | US | AC | U | U | U | U | ns | – | 3 | 3 | lead magnet on /guided-reflection | PDF |
| 30 | guided self reflection | C2 | Sol | Con/MOFU | B2C | US | AC, SERP | U | U | U | U | M | PositivePsychology, Reddit, YouTube guided meditations ×2, OpenUp, BetterUp, Medium, Silk+Sonder, Calm, Day One | 5 | 4 | /guided-reflection | Pillar + interactive |
| 31 | guided self reflection journal | C2 | Sol | Con/MOFU | B2C | US | AC | U | U | U | U | ns | – | 5 | 4 | /guided-reflection | Guide + CTA |
| 32 | guided self reflection questions | C2 | Sol | Con/MOFU | B2C | US | AC | U | U | U | U | ns | – | 5 | 4 | /guided-reflection | List |
| 33 | guided meditation for self reflection | C2 | Sol | Con | B2C | US | AC | U | U | U | U | ns | – | 2 | 2 | – (video SERP; low fit) | – |
| 34 | self directed reflection | C2 | Info | Aw | B2C | US | AC | U | U | U | U | ns | – | 3 | 2 | /guided-reflection | Section |
| 35 | how to reflect on yourself | C2 | Info/Sol | Aw/TOFU | B2C | US | AC | U | U | U | U | ns | – | 5 | 3 | /guided-reflection | How-to |
| 36 | how to self reflect on yourself | C2 | Info/Sol | Aw | B2C | US | AC | U | U | U | U | ns | – | 5 | 3 | /guided-reflection | How-to |
| 37 | how to reflect on yourself after a breakup | C2 | Prob | Aw | B2C | US | AC | U | U | U | U | ns | – | 4 | 3 | /reflection-questions/after-a-breakup | Question set |
| 38 | how to reflect on yourself reddit | C2 | Info | Aw | B2C | US | AC | U | U | U | U | ns | Reddit | 4 | 2 | (off-site: Reddit participation) | Community |
| 39 | how to critically reflect on yourself | C2 | Info | Aw | B2C | US | AC | U | U | U | U | ns | – | 3 | 2 | /guided-reflection | Section |
| 40 | ai self reflection | C2 / C11 | Sol | Con/MOFU | B2C | US | AC | U | U | U | U | ns | – | 5 | 5 | /ai-journaling | Landing |
| 41 | ai self reflection prompts | C2 / C11 | Sol | Con/MOFU | B2C | US | AC | U | U | U | U | see §SERP batch 2 | – | 5 | 4 | /reflection-prompt-generator | Tool |
| 42 | ai personal reflection | C11 | Sol | Con | B2C | US | AC | U | U | U | U | ns | – | 5 | 4 | /ai-journaling | Landing |
| 43 | self discovery | C3 Self-awareness | Info | Aw/TOFU | B2C | US | AC | U | U | U | U | ns | – | 3 | 2 | /self-awareness | Pillar |
| 44 | self discovery questions | C3 | Sol | Con | B2C | US | AC | U | U | U | U | ns | – | 5 | 3 | new: /self-discovery-questions | List |
| 45 | self discovery journal prompts | C3 | Sol | Con | B2C | US | AC | U | U | U | U | ns | – | 5 | 4 | /reflection-prompt-generator | Tool |
| 46 | journaling prompts for self discovery | C3 | Sol | Con | B2C | US | AC | U | U | U | U | ns | – | 5 | 4 | /reflection-prompt-generator | Tool |
| 47 | journaling prompts for self reflection | C3 | Sol | Con | B2C | US | AC | U | U | U | U | ns | – | 5 | 4 | /reflection-prompt-generator | Tool |
| 48 | self discovery test | C3 | Sol | Con | B2C | US | AC | U | U | U | U | ns | – | 3 | 3 | /quiz | Quiz |
| 49 | self discovery journal | C3 | Comm | Con | B2C | US | AC | U | U | U | U | ns | – | 4 | 3 | /ai-journaling | Guide |
| 50 | self discovery meaning | C3 | Info | Aw | B2C | US | AC | U | U | U | U | ns | – | 2 | 1 | /self-awareness (definition) | Definition |
| 51 | how to become more self aware | C3 | Info/Sol | Aw/TOFU | B2C | US | AC, SERP | U | U | U | P↔ (Self-awareness) | M | Nick Wignall, Reddit r/IWantToLearn, PositivePsychology, Tony Robbins, YouTube, Medium, Quora, counselling blogs | 5 | 3 | /self-awareness | How-to |
| 52 | how to become more self aware of emotions | C3 | Sol | Aw | B2C | US | AC | U | U | U | U | ns | – | 5 | 3 | /self-awareness | How-to |
| 53 | how to become more self aware at work | C3 / B2B | Sol | Aw | B2C/B2B | US | AC | U | U | U | U | ns | – | 4 | 3 | /self-awareness (work section) | Section |
| 54 | how to become more self aware reddit | C3 | Info | Aw | B2C | US | AC | U | U | U | U | ns | Reddit | 4 | 2 | (off-site) | Community |
| 55 | how to be more self aware | C3 | Info/Sol | Aw | B2C | US | AC | U | U | U | U | ns | – | 5 | 3 | /self-awareness | How-to |
| 56 | how to be more self aware of your actions | C3 | Sol | Aw | B2C | US | AC | U | U | U | U | ns | – | 4 | 3 | /self-awareness | Section |
| 57 | how to be more self aware in a relationship | C3 | Sol | Aw | B2C | US | AC | U | U | U | U | ns | – | 3 | 2 | /self-awareness | Section |
| 58 | self awareness exercises for adults | C3 | Sol | Con | B2C | US | AC | U | U | U | U | ns | – | 5 | 3 | /self-awareness | Exercises |
| 59 | self awareness exercises pdf | C3 | Sol | Con | B2C | US | AC | U | U | U | U | ns | – | 3 | 3 | lead magnet | PDF |
| 60 | self awareness exercises for leaders | C3 / B2B | Sol | Con | B2B | US | AC | U | U | U | U | ns | – | 3 | 2 | /for-business | Resource |
| 61 | ai self awareness | C3 | Info | Aw | B2C | US | AC | U | U | U | U | ns | – | 1 | 1 | – (ambiguous: machine consciousness) | – |
| 62 | how to understand my emotions | C4 Emotions | Prob | Aw/TOFU | B2C | US | AC | U | U | U | U | see batch 2 | – | 5 | 3 | /emotional-check-in | How-to |
| 63 | how to understand my emotions better | C4 | Prob | Aw | B2C | US | AC | U | U | U | U | ns | – | 5 | 3 | /emotional-check-in | How-to |
| 64 | how to understand my emotions as a man | C4 | Prob | Aw | B2C | US | AC | U | U | U | U | ns | – | 4 | 3 | new: /understand-your-emotions (men section) | Guide |
| 65 | how to understand your emotions | C4 | Info | Aw | B2C | US | AC | U | U | U | U | ns | – | 5 | 3 | /emotional-check-in | How-to |
| 66 | how to know my emotions | C4 | Prob | Aw | B2C | US | AC | U | U | U | U | ns | – | 5 | 3 | /emotional-check-in | How-to |
| 67 | emotional clarity | C4 | Info | Aw | B2C | US | AC | U | U | U | U | ns | – | 4 | 2 | /guided-reflection-clarity | Section |
| 68 | emotional clarity meaning | C4 | Info | Aw | B2C | US | AC | U | U | U | U | ns | – | 3 | 1 | /guided-reflection-clarity | Definition |
| 69 | emotional clarity in relationships | C4 | Info | Aw | B2C | US | AC | U | U | U | U | ns | – | 2 | 1 | – | – |
| 70 | emotional check in | C5 Check-in | Sol | Con/MOFU | B2C | US GB IN SG AU | AC (all 5), SERP | U | U | U | U | M (kids/SEL-skewed) | NYC Therapeutic Wellness, NewPath, Tasshin, Do2Learn, Pinterest, BGCA, Attachment Project, Reddit | 5 | 4 | /emotional-check-in | Interactive tool + guide |
| 71 | emotional check in questions | C5 | Sol | Con | B2C | US GB IN SG AU | AC | U | U | U | U | ns | – | 5 | 4 | /emotional-check-in | Question list |
| 72 | emotional check in questions for adults | C5 | Sol | Con | B2C | US | WS, SERP title (#1 result) | U | U | U | U | see batch 2 | NYC Therapeutic Wellness, NeuroLaunch, Calm blog, Alo Moves | 5 | 4 | /emotional-check-in | List |
| 73 | emotional check in chart for adults | C5 | Sol | Con | B2C | US GB IN SG AU | AC | U | U | U | U | ns | – | 4 | 3 | /emotional-check-in (visual chart) | Image + list |
| 74 | emotional check in chart | C5 | Sol | Con | B2C | all 5 | AC | U | U | U | U | ns | Pinterest (SERP #5) | 3 | 2 | /emotional-check-in | Chart image |
| 75 | emotional check in worksheet | C5 | Sol | Con | B2C | all 5 | AC | U | U | U | U | ns | – | 3 | 3 | /emotional-check-in (printable) | PDF |
| 76 | emotional check in questions for couples | C5 | Sol | Con | B2C | all 5 | AC | U | U | U | U | ns | – | 2 | 2 | – | – |
| 77 | emotional check in activities | C5 | Sol | Con | B2C/B2B | GB IN SG | AC | U | U | U | U | ns | – | 3 | 2 | /emotional-check-in | Section |
| 78 | emotional check in meaning | C5 | Info | Aw | B2C | GB IN SG | AC | U | U | U | U | ns | – | 4 | 2 | /emotional-check-in | Definition |
| 79 | emotional check in for kids | C5 | Info | Aw | – | all 5 | AC | U | U | U | U | ns | BGCA | 1 | 1 | – (exclude: off-audience) | – |
| 80 | feeling stuck in life | C6 Stuck | Prob | Aw/TOFU | B2C | US GB IN SG AU | AC (all 5), SERP | U | U | U | U | H | SAMHSA, Reddit r/selfimprovement, BBC, Psych Central, Tony Robbins, Tiny Buddha, YouTube, therapy practices | 5 | 4 | /feeling-stuck-in-life | Pillar |
| 81 | feeling stuck in life what to do | C6 | Prob | Aw | B2C | all 5 | AC | U | U | U | U | ns | – | 5 | 4 | /feeling-stuck-in-life | How-to |
| 82 | what to do when feeling stuck in life | C6 | Prob | Aw | B2C | US | AC, WS | U | U | U | U | ns (≈#80) | Fatherly, BetterUp, mindbodygreen, ChoosingTherapy (WS) | 5 | 4 | /feeling-stuck-in-life | How-to |
| 83 | what to do when feeling stuck | C6 | Prob | Aw | B2C | US | AC | U | U | U | U | ns | – | 5 | 4 | /feeling-stuck | Hub |
| 84 | feeling stuck in life and career | C6 | Prob | Aw | B2C | all 5 | AC | U | U | U | U | ns | – | 5 | 4 | /guided-reflection-career | Guide |
| 85 | what to do when feeling stuck in career | C6 | Prob | Aw | B2C | US | AC | U | U | U | U | ns | – | 5 | 4 | /guided-reflection-career | Guide |
| 86 | what to do when feeling stuck in a job | C6 | Prob | Aw | B2C | US | AC | U | U | U | U | ns | – | 5 | 4 | /stuck-in-a-job | Guide |
| 87 | what to do when feeling stuck at work | C6 | Prob | Aw | B2C | US | AC | U | U | U | U | ns | – | 5 | 4 | /reflection-questions/feeling-stuck-at-work | Question set |
| 88 | what to do when feeling stuck in a rut | C6 | Prob | Aw | B2C | US | AC | U | U | U | U | ns | – | 5 | 4 | /feeling-stuck | Section |
| 89 | feeling stuck in life meaning | C6 | Info | Aw | B2C | all 5 | AC | U | U | U | U | ns | – | 4 | 2 | /feeling-stuck-in-life | Definition |
| 90 | feeling stuck in life reddit | C6 | Prob | Aw | B2C | all 5 | AC | U | U | U | U | ns | Reddit | 4 | 2 | (off-site Reddit) | Community |
| 91 | feeling stuck in life at 40 | C6 | Prob | Aw | B2C | all 5 | AC | U | U | U | U | ns | – | 4 | 3 | new: /feeling-stuck-at-40 | Age variant |
| 92 | feeling stuck in life at 23 | C6 | Prob | Aw | B2C | US GB SG AU | AC | U | U | U | U | ns | – | 4 | 3 | /feeling-stuck-in-your-20s | Age variant |
| 93 | feeling stuck in life and relationship | C6 | Prob | Aw | B2C | US | AC | U | U | U | U | ns | – | 3 | 2 | – | – |
| 94 | feeling stuck in life spiritual meaning | C6 | Info | Aw | B2C | IN | AC | U | U | U | U | ns | – | 2 | 1 | – | – |
| 95 | feeling stuck in life astrology | C6 | Info | Aw | – | IN | AC | U | U | U | U | ns | – | 1 | 1 | – (exclude) | – |
| 96 | why do i feel stuck in life | C6 | Prob | Aw | B2C | US | AC | U | U | U | U | ns | – | 5 | 4 | /feeling-stuck-in-life (H2) | FAQ answer |
| 97 | why do i feel stuck | C6 | Prob | Aw | B2C | US | AC | U | U | U | U | ns | – | 5 | 4 | /feeling-stuck | FAQ answer |
| 98 | why do i feel stuck in my head | C6 | Prob | Aw | B2C | US | AC | U | U | U | U | ns | – | 4 | 3 | /feeling-stuck | Section |
| 99 | why do i feel stuck in my career | C6 | Prob | Aw | B2C | US | AC | U | U | U | U | ns | – | 5 | 4 | /guided-reflection-career | Section |
| 100 | why do i feel stuck mentally | C6 | Prob | Aw | B2C | US | AC | U | U | U | U | ns | – | 4 | 3 | /feeling-stuck | Section |
| 101 | feeling lost in life | C7 Lost / direction | Prob | Aw/TOFU | B2C | US GB IN SG AU | AC (all 5), SERP | U | U | U | U | H | SAMHSA, Reddit r/getdisciplined, Greater Good (Berkeley), Thriveworks, YouTube, The Meaning Movement | 5 | 4 | new: /feeling-lost-in-life (or extend /knowing-what-you-want) | Pillar |
| 102 | feeling lost in life what to do | C7 | Prob | Aw | B2C | GB IN SG AU | AC | U | U | U | U | ns | – | 5 | 4 | new: /feeling-lost-in-life | How-to |
| 103 | feeling lost in life with no purpose | C7 | Prob | Aw | B2C | GB IN SG AU | AC | U | U | U | U | ns | – | 5 | 4 | new: /feeling-lost-in-life | Section |
| 104 | feeling lost in life and career | C7 | Prob | Aw | B2C | all 5 | AC | U | U | U | U | ns | – | 5 | 4 | /guided-reflection-career | Section |
| 105 | feeling lost in life at 30 | C7 | Prob | Aw | B2C | all 5 | AC | U | U | U | U | ns | – | 4 | 3 | new: /feeling-lost-in-life (age H2s) | Section |
| 106 | feeling lost in life at 25 | C7 | Prob | Aw | B2C | US GB SG AU | AC | U | U | U | U | ns | – | 4 | 3 | /feeling-stuck-in-your-20s | Section |
| 107 | feeling lost in life at 50 | C7 | Prob | Aw | B2C | all 5 | AC | U | U | U | U | ns | – | 3 | 3 | new: /feeling-lost-in-life | Section |
| 108 | feeling lost in life reddit | C7 | Prob | Aw | B2C | all 5 | AC | U | U | U | U | ns | Reddit | 4 | 2 | (off-site) | Community |
| 109 | how to gain clarity on what you want in life | C7 | Sol | Aw | B2C | US | AC | U | U | U | U | ns | – | 5 | 4 | /knowing-what-you-want | Guide |
| 110 | feeling disconnected from yourself | C8 Disconnected | Prob | Aw/TOFU | B2C | US | AC, SERP | U | U | U | U | H (clinical) | Reddit r/emotionalneglect, Lukin Center, Calm blog, Cleveland Clinic, NHS, counselling practices | 5 | 3 | /feeling-disconnected | Pillar (with safety signposting) |
| 111 | feeling disconnected from yourself meaning | C8 | Info | Aw | B2C | US | AC | U | U | U | U | ns | – | 4 | 2 | /feeling-disconnected | Definition |
| 112 | feeling disconnected from yourself and the world around you | C8 | Prob | Aw | B2C | US | AC | U | U | U | U | ns | – | 4 | 2 | /feeling-disconnected | Section (+ signposting) |
| 113 | feeling disconnected from yourself reddit | C8 | Prob | Aw | B2C | US | AC | U | U | U | U | ns | Reddit | 3 | 2 | (off-site) | – |
| 114 | feeling distant from yourself | C8 | Prob | Aw | B2C | US | AC | U | U | U | U | ns | – | 5 | 3 | /feeling-disconnected | Section |
| 115 | why do i feel disconnected from myself | C8 | Prob | Aw | B2C | US | AC | U | U | U | U | ns | – | 5 | 3 | /feeling-disconnected | FAQ |
| 116 | why do i feel disconnected from everyone | C8 | Prob | Aw | B2C | US | AC | U | U | U | U | ns | – | 3 | 2 | /feeling-disconnected | Section |
| 117 | feeling detached from yourself | C8 | Prob | Aw | B2C | US | AC | U | U | U | U | ns | – | 3 | 2 | /feeling-disconnected (signpost to /crisis and clinical help) | Section |
| 118 | constantly overwhelmed | C9 Overwhelm | Prob | Aw/TOFU | B2C | US | AC, SERP | U | U | U | U | H | Reddit r/simpleliving, MHA screening, NIMH, NOCD, HBR, Harvard, Psychology Today, Verywell Mind | 4 | 3 | /guided-reflection-overwhelm | Guide |
| 119 | constantly overwhelmed by life | C9 | Prob | Aw | B2C | US | AC | U | U | U | U | ns | – | 5 | 3 | /reflection-questions/overwhelmed | Question set |
| 120 | constantly overwhelmed at work | C9 / B2B | Prob | Aw | B2C/B2B | US | AC | U | U | U | U | ns | HBR (SERP #8) | 4 | 3 | /guided-reflection-overwhelm | Section |
| 121 | constantly overwhelmed by everything | C9 | Prob | Aw | B2C | US | AC | U | U | U | U | ns | – | 4 | 3 | /reflection-questions/overwhelmed | Section |
| 122 | constantly overwhelmed reddit | C9 | Prob | Aw | B2C | US | AC | U | U | U | U | ns | Reddit | 3 | 2 | (off-site) | – |
| 123 | how to clear your mind | C9 | Sol | Aw/TOFU | B2C | US | AC | U | U | U | U | ns | – | 3 | 2 | /guided-reflection-overwhelm | How-to |
| 124 | how to clear your mind when overthinking | C9 | Prob | Aw | B2C | US | AC | U | U | U | U | ns | – | 4 | 3 | new: /overthinking-reflection | How-to |
| 125 | how to clear your mind before bed | C9 | Sol | Aw | B2C | US | AC | U | U | U | U | ns | – | 4 | 3 | /reflection-questions/cant-sleep | Question set |
| 126 | how to clear your mind to sleep | C9 | Sol | Aw | B2C | US | AC | U | U | U | U | ns | – | 4 | 3 | /reflection-questions/cant-sleep | Question set |
| 127 | how to clear your mind of negative thoughts | C9 | Prob | Aw | B2C | US | AC | U | U | U | U | ns | – | 3 | 2 | /guided-reflection-overwhelm | Section |
| 128 | how to clear your mind and focus | C9 | Sol | Aw | B2C | US | AC | U | U | U | U | ns | – | 3 | 2 | /guided-reflection-clarity | Section |
| 129 | mental clarity exercises | C9 | Sol | Con | B2C | US | AC | U | U | U | U | ns | – | 4 | 3 | /guided-reflection-clarity | Exercises |
| 130 | how to gain clarity in life | C10 Clarity | Sol | Aw/TOFU | B2C | US | AC, SERP | U | U | U | U | M | Zen Habits, Reddit r/selfimprovement, Marie Forleo, Medium, LinkedIn (Chopra), Quora, Tiny Buddha, Instagram | 5 | 4 | /guided-reflection-clarity | Guide + CTA |
| 131 | how to get clarity in life | C10 | Sol | Aw | B2C | US | AC | U | U | U | U | ns | – | 5 | 4 | /guided-reflection-clarity | Guide |
| 132 | how to get clarity in my life | C10 | Sol | Aw | B2C | US | AC | U | U | U | U | ns | – | 5 | 4 | /guided-reflection-clarity | Guide |
| 133 | how to get clarity in life reddit | C10 | Sol | Aw | B2C | US | AC | U | U | U | U | ns | Reddit | 4 | 2 | (off-site) | – |
| 134 | busy but unfulfilled | C10 | Prob | Aw | B2C | US | SERP (no AC suggestions returned) | U | U | U | U | L | Coach For Life (IN), Gassho, Times of India, Medium, LinkedIn, Pinterest, Facebook, Reddit | 5 | 4 | /feeling-stuck-but-busy | Essay + CTA |
| 135 | why do i feel empty even when life is good | C10 | Prob | Aw | B2C | US | WS (multiple exact-match titles) | U | U | U | U | M (WS) | Annie Wright, Hidden Brain, Breeze, Satyori | 5 | 4 | /feeling-stuck-but-busy (H2) or new | FAQ / essay |
| 136 | intentional living | C10 | Info | Aw | B2C | US | AC | U | U | U | U | ns | – | 3 | 2 | /quiet-wellness | Essay |
| 137 | intentional living meaning | C10 | Info | Aw | B2C | US | AC | U | U | U | U | ns | – | 3 | 1 | /quiet-wellness | Definition |
| 138 | ai journaling | C11 AI journaling | Sol | Con/MOFU | B2C | US GB IN SG AU | AC (all 5), SERP | U | U | U | U | M-H | Reddit r/digitaljournaling, Mindsera, Reflection.app (site + Play), Rosebud blog, Dayora, Life Note, Entries, Renée Space | 5 | 5 | /ai-journaling | Pillar |
| 139 | ai journaling app | C11 | Comm | Con/MOFU | B2C | all 5 | AC, SERP | U | U | U | U | M-H | Reddit, Reflection.app, Dayora, Holstee, Rosebud, Mindsera, Life Note, Memex Lab | 5 | 5 | /ai-journaling | Comparison + CTA |
| 140 | ai journaling app free | C11 | Comm | Conv/BOFU | B2C | all 5 | AC | U | U | U | U | ns | – | 5 | 5 | /free-ai-journaling | Landing |
| 141 | ai journaling free | C11 | Comm | Conv/BOFU | B2C | all 5 | AC | U | U | U | U | ns | – | 5 | 5 | /free-ai-journaling | Landing |
| 142 | ai journaling app for mental health | C11 | Comm | Con | B2C | all 5 | AC | U | U | U | U | ns | – | 4 | 4 | /ai-journaling-vs-therapy (careful non-clinical claims) | Explainer |
| 143 | best ai journaling app | C11 | Comm | Con/BOFU | B2C | all 5 | AC, WS | U | U | U | U | M | Life Note blog, Mindsera, Rosebud blog, AI-generated listicles (WS) | 5 | 5 | new: /best-ai-journaling-apps | Honest comparison |
| 144 | best ai journaling | C11 | Comm | Con | B2C | all 5 | AC | U | U | U | U | ns | – | 5 | 5 | new: /best-ai-journaling-apps | Comparison |
| 145 | ai journal app | C11 | Comm | Con | B2C | US | AC | U | U | U | U | ns | – | 5 | 5 | /ai-journaling | Landing |
| 146 | ai journal app free | C11 | Comm | Conv | B2C | US | AC | U | U | U | U | ns | – | 5 | 5 | /free-ai-journaling | Landing |
| 147 | ai journal app that writes back | C11 | Sol | Con | B2C | US | AC | U | U | U | U | ns | Dayora (title "writes back") | 5 | 5 | /ai-journaling (H2) | Section |
| 148 | ai journal app that writes back free | C11 | Comm | Conv | B2C | US | AC | U | U | U | U | ns | – | 5 | 5 | /free-ai-journaling | Landing |
| 149 | ai journal app reddit | C11 | Comm | Con | B2C | US | AC | U | U | U | U | ns | Reddit | 4 | 3 | (off-site) | – |
| 150 | ai journal app review | C11 | Comm | Con | B2C | US | AC | U | U | U | U | ns | – | 4 | 4 | new: /best-ai-journaling-apps | Review |
| 151 | ai diary app | C11 | Comm | Con | B2C | US | AC | U | U | U | U | ns | – | 4 | 4 | /ai-journaling | Section |
| 152 | rosebud ai journaling | C12 Alternatives | Nav/Prod | Con | B2C | all 5 | AC | U | U | U | U | ns | Rosebud | 4 | 3 | /alternatives/rosebud | Comparison |
| 153 | omna ai journaling | C12 | Nav | Con | B2C | all 5 | AC | U | U | U | U | ns | – | 2 | 2 | – (monitor: competitor) | – |
| 154 | mori ai journaling | C12 | Nav | Con | B2C | all 5 | AC | U | U | U | U | ns | – | 2 | 2 | – (monitor) | – |
| 155 | rosebud alternative | C12 | Comm | Conv/BOFU | B2C | US | AC, SERP | U | U | U | U | L-M (polluted by Rosebud game-engine) | Reflection.app comparison, Reddit, Lound, Architect, Pixy, Play Store; ~5 of 10 are about Rosebud AI *game maker* | 5 | 5 | /alternatives/rosebud | Comparison |
| 156 | rosebud ai alternative | C12 | Comm | Conv | B2C | US | AC | U | U | U | U | ns | – | 4 | 4 | /alternatives/rosebud | Comparison |
| 157 | rosebud app alternative | C12 | Comm | Conv | B2C | US | AC | U | U | U | U | ns | – | 5 | 5 | /alternatives/rosebud | Comparison |
| 158 | rosebud free alternative | C12 | Comm | Conv | B2C | US | AC | U | U | U | U | ns | – | 5 | 5 | /alternatives/rosebud (+free angle) | Comparison |
| 159 | reflection app | C12 | Nav | Con | B2C | US | AC | U | U | U | U | ns | Reflection.app (brand) | 3 | 3 | new: /alternatives/reflection | Comparison |
| 160 | reflection app review | C12 | Comm | Con | B2C | US | AC | U | U | U | U | ns | – | 3 | 3 | new: /alternatives/reflection | Comparison |
| 161 | reflection app free | C12 | Comm | Conv | B2C | US | AC | U | U | U | U | ns | – | 4 | 4 | /free-ai-journaling | Landing |
| 162 | reflection app pricing | C12 | Comm | Conv | B2C | US | AC | U | U | U | U | ns | – | 3 | 3 | new: /alternatives/reflection | Comparison |
| 163 | guided reflection app | C12 / C2 | Comm | Con | B2C | US | SERP (no AC suggestions) | U | U | U | U | M | Reflection.app (#1, #2, #10), YouTube, Reddit, Jotform, Liven, Holstee | 5 | 5 | /how-it-works or /guided-reflection | Landing |
| 164 | whatsapp journaling | C13 WhatsApp | Sol/Prod | Con/MOFU | B2C | US GB IN SG AU | AC (seed only), SERP | U | U | U | U | L | Reddit r/digitaljournaling, Lifehacker, HN Show HN, Medium, Pausa, Quora, Your AI Journal, NagMeLater | 5 | 5 | /whatsapp-journaling | Landing |
| 165 | whatsapp wellness | C13 | Nav (other brand) | – | – | US | AC | U | U | U | U | ns | "WhatsApp Wellness" fat-burner supplement brand owns AC | 1 | 1 | – (exclude: brand collision) | – |
| 166 | journaling alternatives | C14 Journaling alt. | Sol | Con | B2C | US | AC | U | U | U | U | ns | – | 5 | 4 | new: /journaling-alternatives | Listicle |
| 167 | alternative journaling methods | C14 | Sol | Con | B2C | US | AC | U | U | U | U | ns | – | 5 | 4 | new: /journaling-alternatives | Listicle |
| 168 | apps for journaling | C14 | Comm | Con | B2C | US GB IN SG AU | AC (from "whatsapp journaling") | U | U | U | U | ns | – | 4 | 4 | new: /best-ai-journaling-apps | Comparison |
| 169 | best journaling app | C14 | Comm | Con/BOFU | B2C | US | AC | U | U | U | U | ns | – | 4 | 4 | new: /best-ai-journaling-apps | Comparison |
| 170 | best journaling app free | C14 | Comm | Conv | B2C | US | AC | U | U | U | U | ns | – | 4 | 4 | /free-ai-journaling | Landing |
| 171 | best journaling app for mental health | C14 | Comm | Con | B2C | US | AC | U | U | U | U | ns | – | 4 | 4 | new: /best-ai-journaling-apps (non-clinical framing) | Comparison |
| 172 | best journaling app reddit | C14 | Comm | Con | B2C | US | AC | U | U | U | U | ns | Reddit | 4 | 3 | (off-site) | – |
| 173 | journaling prompts for beginners | C14 | Sol | Con | B2C | US | AC | U | U | U | U | ns | – | 4 | 3 | /reflection-prompt-generator | Tool |
| 174 | journaling prompts for healing | C14 | Sol | Con | B2C | US | AC | U | U | U | U | ns | – | 3 | 2 | /reflection-prompt-generator | Tool |
| 175 | journaling prompts for mental health | C14 | Sol | Con | B2C | US | AC | U | U | U | U | ns | – | 3 | 3 | /reflection-prompt-generator (non-clinical) | Tool |
| 176 | morning journaling ideas | C14 | Sol | Con | B2C | US GB IN SG AU | AC | U | U | U | U | ns | – | 4 | 3 | /guided-reflection-morning | List |
| 177 | stoic app alternative | C12 | Comm | Conv | B2C | US | see batch 2 | U | U | U | U | see batch 2 | – | 4 | 4 | /alternatives/stoic | Comparison |

**Excluded from targeting (noted only):** journaling prompts for depression; journaling prompts for anxiety (clinical framing); feeling detached from yourself depersonalization; feeling detached from yourself or reality; constantly overwhelmed adhd / autism; reflection questions for therapy; emotional check-in for kids/students; "whatsapp wellness" (supplement brand); "ai reflection" (dominated by school-curriculum and image-editing meanings: "ai reflection class 9", "ai reflection removal"); "guided reflection questions" (AC is all person-name spam patterns such as "guided reflection questions jennifer hoffman", which suggests a templated page network, so it is not a usable signal). Crisis, suicide, self-harm and depression-treatment intents were not seeded and are excluded by design. Existing /crisis and /languishing-vs-burnout-vs-depression pages should keep signposting, not be optimised for clinical rankings.

**B2C row count:** 177 numbered rows, of which ~158 are targetable after excluding rows #8, 24, 25, 33, 61, 69, 76, 79, 93–95, 153–154, 165 and the off-site rows. All rows come from Autocomplete, live SERP titles or WebSearch titles; none are invented. No shortfall.

#### B2B keyword table (real queries only)

Same legend. Autocomplete for B2B seeds returned an **identical suggestion list for gl=US/GB/IN/SG/AU** (see §Geo). "Geo" therefore reads "all 5" where the seed was run in every market.

| # | Keyword | Cluster | Intent | Funnel | Seg | Geo | Evidence | V | KD | CPC | Trend | SERP comp. | Competitors ranking (observed) | Rel | Conv | Target URL | Format |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| B1 | employee wellbeing platform | B1 Platform | Comm | Con/BOFU | B2B | all 5 | AC, SERP | U | U | U | U | H | Gartner Peer Insights, Wellness360, WellSteps, BambooHR, People Insight (60 apps list), FitOn Health, Allianz Care, Motivosity, CoreHealth, LinkedIn | 4 | 4 | /for-business | Solution page |
| B2 | employee wellbeing platform uk | B1 | Comm | Con/BOFU | B2B | all 5 | AC, WS | U | U | U | U | ns (WS: Champion Health UK 2026 list) | Champion Health, Sonder | 3 | 4 | /for-business (UK proof if market confirmed) | Solution page |
| B3 | employee wellness platforms | B1 | Comm | Con | B2B | all 5 | AC | U | U | U | U | ns | – | 3 | 3 | /for-business | Solution page |
| B4 | workplace wellbeing platform | B1 | Comm | Con | B2B | all 5 | AC | U | U | U | U | ns | – | 4 | 4 | /for-business | Solution page |
| B5 | employee health platform | B1 | Comm | Con | B2B | all 5 | AC | U | U | U | U | ns | – | 2 | 2 | – (health/clinical skew) | – |
| B6 | sonder employee wellbeing platform | B1 | Nav (competitor) | Con | B2B | all 5 | AC | U | U | U | U | ns | Sonder | 2 | 2 | – (monitor) | – |
| B7 | employee wellbeing companies | B1 | Comm | Con | B2B | all 5 | AC | U | U | U | U | ns | – | 3 | 3 | /for-business | Solution page |
| B8 | best employee wellbeing platforms | B1 | Comm | Con/BOFU | B2B | US | WS (2026 roundups) | U | U | U | U | H (vendor listicles) | Workhuman, Motivosity, Vantage Fit, Champion Health, Keka, Capterra, CoreHealth | 3 | 3 | – (earn inclusion off-site) | Listicle outreach |
| B9 | corporate wellbeing platform | B1 | Comm | Con | B2B | US | AC, SERP | U | U | U | U | H | Gartner, Wellness360, CoreHealth, Personify Health, Pivot, Flimp, Vibly, BetterMe Business | 4 | 4 | /for-business | Solution page |
| B10 | corporate wellness platforms | B1 | Comm | Con | B2B | US | AC | U | U | U | U | ns | – | 3 | 3 | /for-business | Solution page |
| B11 | corporate health platform | B1 | Comm | Con | B2B | US | AC | U | U | U | U | ns | – | 2 | 2 | – | – |
| B12 | workplace wellbeing solutions | B2 Solutions | Comm | Con | B2B | US | AC | U | U | U | U | ns | – | 4 | 4 | /for-business | Solution page |
| B13 | employee wellbeing solutions | B2 | Comm | Con | B2B | US | AC | U | U | U | U | ns | – | 4 | 4 | /for-business | Solution page |
| B14 | workplace wellness solutions | B2 | Comm | Con | B2B | US | AC | U | U | U | U | ns | – | 3 | 3 | /for-business | Solution page |
| B15 | workplace wellness solutions in bangalore | B2 | Comm (local) | Con | B2B | US AC, IN intent | AC | U | U | U | U | ns | – | 3 | 3 | new: /for-business/india (only if India confirmed) | Local landing |
| B16 | workplace wellbeing services | B2 | Comm | Con | B2B | US | AC | U | U | U | U | ns | – | 3 | 3 | /for-business | Solution page |
| B17 | workplace mental wellbeing solutions | B3 Mental wellbeing | Comm | Con | B2B | US | AC | U | U | U | U | ns | – | 4 | 4 | /for-business (non-clinical positioning) | Solution page |
| B18 | workplace mental wellbeing | B3 | Info | Aw | B2B | US | AC | U | U | U | U | ns | – | 4 | 3 | new: /for-business/workplace-mental-wellbeing | Guide |
| B19 | employee mental health programs | B3 | Comm | Con | B2B | US | AC | U | U | U | U | ns | – | 3 | 3 | /for-business (clarify "not clinical") | Section |
| B20 | employee mental health support | B3 | Sol | Con | B2B | US | AC | U | U | U | U | ns | – | 3 | 3 | /for-business | Section |
| B21 | employee mental health benefits | B3 | Comm | Con | B2B | US | AC | U | U | U | U | ns | – | 2 | 2 | – (benefits/insurance skew) | – |
| B22 | employee wellness programs | B4 Programs | Info/Comm | Aw/Con | B2B | all 5 | AC, SERP | U | U | U | P↔ (Workplace wellness) | H (gov + big HR) | OPM, Rise People, PMC/NIH, UAGC, SHRM, Workhuman, Wellable, US DOL | 3 | 2 | new: /for-business/employee-wellbeing-ideas | Guide |
| B23 | employee wellness programs examples | B4 | Info | Aw | B2B | all 5 | AC | U | U | U | U | ns | Wellable ("22 examples"), UAGC ("43 examples") in head SERP | 3 | 2 | new: /for-business/employee-wellbeing-ideas | List |
| B24 | employee wellness programs ideas | B4 | Info | Aw | B2B | all 5 | AC | U | U | U | U | ns | PatientCareLink ("121 ideas") in head SERP | 3 | 2 | same | List |
| B25 | employee wellness programs for small business | B4 | Comm | Con | B2B | all 5 | AC | U | U | U | U | ns | – | 4 | 4 | /for-business (SMB pilot angle) | Section |
| B26 | employee wellness programs india | B4 | Info/Comm | Con | B2B | all 5 | AC, WS | U | U | U | U | ns (WS) | Pluxee, AceNgage, Visit, Fitpass, SHRM India | 3 | 3 | new: /for-business/india (if confirmed) | Local guide |
| B27 | employee wellness programs definition | B4 | Info | Aw | B2B | all 5 | AC | U | U | U | U | ns | – | 2 | 1 | – | – |
| B28 | employee wellness programs pdf | B4 | Info | Aw | B2B | all 5 | AC | U | U | U | U | ns | cyfn.ca PDF | 2 | 2 | – | – |
| B29 | employee wellbeing ideas | B4 | Info | Aw | B2B | US | AC | U | U | U | U | ns | – | 3 | 2 | new: /for-business/employee-wellbeing-ideas | List |
| B30 | staff wellbeing ideas | B4 | Info | Aw | B2B | US | AC | U | U | U | U | ns | – | 3 | 2 | same | List |
| B31 | workplace wellbeing ideas | B4 | Info | Aw | B2B | US | AC | U | U | U | U | ns | – | 3 | 2 | same | List |
| B32 | employee wellness ideas at work | B4 | Info | Aw | B2B | US | AC | U | U | U | U | ns | – | 3 | 2 | same | List |
| B33 | staff wellbeing ideas examples | B4 | Info | Aw | B2B | US | AC | U | U | U | U | ns | – | 3 | 2 | same | List |
| B34 | employee wellbeing examples | B4 | Info | Aw | B2B | all 5 | AC | U | U | U | U | ns | – | 3 | 2 | same | List |
| B35 | what is employee wellbeing in the workplace | B4 | Info | Aw | B2B | all 5 | AC | U | U | U | U | ns | – | 3 | 2 | new: /for-business/workplace-mental-wellbeing (definition) | Definition |
| B36 | employee wellbeing survey questions | B5 Measurement | Sol | Con/MOFU | B2B | US | AC, WS | U | U | U | U | ns (WS) | Formbricks, SurveyMonkey, WebMD Health Services, Workhuman | 4 | 4 | new: /for-business/wellbeing-survey-questions | Template + CTA |
| B37 | staff wellbeing survey questions | B5 | Sol | Con | B2B | US | AC | U | U | U | U | ns | – | 4 | 4 | same | Template |
| B38 | workplace wellbeing survey questions | B5 | Sol | Con | B2B | US | AC | U | U | U | U | ns | – | 4 | 4 | same | Template |
| B39 | employee mental health survey questions | B5 | Sol | Con | B2B | US | AC | U | U | U | U | ns | – | 3 | 3 | same (non-clinical caution) | Template |
| B40 | anonymous employee wellbeing survey | B5 | Sol | Con | B2B | US | SERP (no AC suggestions) | U | U | U | U | M | SurveyMonkey, Workhuman, BambooHR help, Reddit r/careerguidance ("is it really anonymous?"), SHRM, WorkL, Happiness Index, teamazing | 5 | 5 | /for-business (anonymity section) + new: /for-business/anonymous-wellbeing-check-ins | Solution + FAQ |
| B41 | employee well being measurement scale | B5 | Info | Con | B2B | US | AC | U | U | U | U | ns | – | 3 | 3 | new: /for-business/measuring-employee-wellbeing | Guide |
| B42 | employee wellbeing measures | B5 | Info | Con | B2B | US | AC | U | U | U | U | ns | – | 3 | 3 | same | Guide |
| B43 | how to measure employee wellbeing | B5 | Info | Con | B2B | US | WS (titles) | U | U | U | U | ns (WS) | Yulife, Modern Health, Talkspace, Training Industry | 4 | 3 | same | Guide |
| B44 | eap alternatives | B6 EAP | Comm | Con/BOFU | B2B | US | AC, SERP | U | U | U | P↓ (EAP article, about −30% over 12 mo) | M | alternativeseap.com, Talkspace Business, Cabana, Samata Health, Spring Health, Shortlister, Sonder, Meditopia, Lyra Health, Hey Compono | 4 | 5 | new: /for-business/eap-alternative | Comparison ("complement, not replace" framing) |
| B45 | modern eap alternatives | B6 | Comm | Con | B2B | US | WS (Meditopia title) | U | U | U | U | ns | Meditopia, Talkspace | 4 | 5 | same | Comparison |
| B46 | eap cost | B6 | Comm | Con | B2B | US | AC | U | U | U | U | ns | – | 3 | 3 | same (cost section) | Section |
| B47 | eap types | B6 | Info | Aw | B2B | US | AC | U | U | U | U | ns | Sonder | 2 | 2 | – | – |
| B48 | average eap utilisation rates | B6 | Info | Con | B2B | UK spelling | WS (Sonder title) | U | U | U | U | ns | Sonder | 4 | 4 | new: /for-business/eap-alternative (utilisation section) | Data section |
| B49 | whatsapp employee engagement | B7 WhatsApp | Sol | Con | B2B | US | SERP (no AC suggestions) | U | U | U | U | L-M | teamazing, WorkProud, ResearchGate, Mintor, Reddit r/startups, Bowaba, Blink (risks), Leap10x (blue-collar), Slashdot | 5 | 5 | new: /for-business/whatsapp-wellbeing | Solution page |
| B50 | whatsapp for employee engagement | B7 | Sol | Con | B2B | US | SERP titles (WorkProud, Mintor) | U | U | U | U | L-M | same | 5 | 5 | same | Solution page |
| B51 | whatsapp for blue-collar employee engagement | B7 | Sol | Con | B2B | US/IN | SERP title (Leap10x) | U | U | U | U | L | Leap10x | 4 | 4 | same (frontline section) | Section |
| B52 | using whatsapp for work risks | B7 | Info | Con | B2B | US | SERP titles (Blink, teamazing) | U | U | U | U | L-M | Blink, teamazing | 4 | 3 | same (privacy/data FAQ) | FAQ |
| B53 | employee engagement platforms | B8 Engagement | Comm | Con | B2B | US | AC | U | U | U | U | ns | – | 2 | 2 | – (category mismatch: engagement ≠ wellbeing) | – |
| B54 | employee engagement platforms in india | B8 | Comm | Con | B2B | US | AC | U | U | U | U | ns | – | 2 | 2 | – | – |
| B55 | employee engagement platforms uk | B8 | Comm | Con | B2B | US | AC | U | U | U | U | ns | – | 2 | 2 | – | – |
| B56 | employee engagement software | B8 | Comm | Con | B2B | US | AC | U | U | U | U | ns | – | 2 | 2 | – | – |
| B57 | workplace resilience program | B9 Resilience | Comm | Con | B2B | US | AC | U | U | U | U | ns | – | 3 | 3 | /for-business (section) | Section |
| B58 | workplace resilience training | B9 | Comm | Con | B2B | US | AC | U | U | U | U | ns | – | 2 | 2 | – (training-provider intent) | – |
| B59 | how to build workplace resilience | B9 | Info | Aw | B2B | US | AC | U | U | U | U | ns | – | 3 | 2 | new: blog | Guide |
| B60 | how to practice resilience at work | B9 | Info | Aw | B2B/B2C | US | AC | U | U | U | U | ns | – | 3 | 2 | new: blog | Guide |
| B61 | digital wellbeing workplace | B10 Remote/digital | Info | Aw | B2B | US | AC | U | U | U | U | ns | – | 2 | 2 | – (means screen-time hygiene) | – |
| B62 | employee wellbeing for remote teams | B10 | Sol | Con | B2B | US | Tavily SERP; no AC suggestions | U | U | U | U | see §SERP B10 | see §SERP B10 | 4 | 4 | /for-business (remote section) | Section |
| B63 | employee wellbeing pricing | B1 | Comm | Conv | B2B | US | **no AC suggestions** (weak query evidence) | U | U | U | U | ns | WS: Vendr (Headspace for Work $12–36/employee/yr, third-party), G2 (Unmind: no public price) | 4 | 5 | /for-business (pricing/pilot FAQ) | FAQ |

**B2B row count:** 63 rows. B53–B56, B58 and B61 are listed but de-prioritised as category mismatches. B2B demand evidence is thinner and more vendor-dominated than B2C. These seeds returned no or off-meaning autocomplete: `employee wellbeing for remote teams`, `employee wellbeing pricing`, `anonymous employee wellbeing survey`, `whatsapp employee engagement`, `digital employee wellbeing` (only off-meaning variants) and `eap alternative` (only the plural). That is a weak demand signal, not proof of zero volume.

### 7.2 What people search most around GenMyo's space: high-frequency demand (Google Trends, India and Singapore)

*Source: Google Trends, last 12 months, web search, observed 2026-11-03 in the owner's browser via Trends' own data endpoints. Markets are **India** and **Singapore**, chosen because Search Console (§7.0) shows they produce 55 of 96 clicks. Method follows `keyword-research` (label = **Trends-relative / Proxy**).*

> **These are relative interest scores, not search counts.** Google Keyword Planner (absolute volumes) wasn't available because the Google account has no Google Ads account; creating one is the owner's step. To compare terms across groups, every group was anchored on "overthinking", and each term is shown as an **index with overthinking = 100**. Terms scoring 0–3 inside a group are low-precision.

**India: relative demand for the topics around GenMyo (overthinking = 100)**

| Topic | Index | Read | GenMyo fit |
|---|---|---|---|
| journal | ~1,900 | Polluted by academic or news "journal" searches | Use "journaling" instead |
| therapy | ~1,260 | Clinical ("speech therapy", "therapy near me") | **Don't target** (not therapy) |
| diary | ~700 | Diary-writing intent | Indirect |
| motivation | ~460 | Broad, off-brand | Low |
| meditation | ~380 | Adjacent category | Low |
| **overthinking** | **100** | "overthinking meaning", "in hindi", "**stop overthinking**", "**how to stop overthinking**", "at night", "negative thoughts" | **Very high fit, and no GenMyo page exists** |
| **burnout** | **~76** | "**signs of burnout**", "what is burnout", "corporate burnout" (rising), "emotional burnout" | High (B2C + B2B bridge) |
| **journaling** | **~64** | "**how to start journaling**" (+1,950% rising), "journaling ideas", "journaling app", "what is journaling" | High |
| loneliness | ~50 | Problem-aware | Medium (handle sensitively) |
| stress relief | ~29 | Problem-aware | Medium |
| life purpose | ~29 | Matches "feeling lost / purpose" | Medium |
| self awareness / self improvement | ~20 | Low-precision | Medium |
| gratitude journal | ~14 | Reflection-adjacent | Medium |
| mental health app / wellness app | ~12–14 | Polluted by "mental health news" | Low-medium |
| feeling stuck / mental peace | ~9 | Small in India | Keep, but low volume |
| self reflection / feeling lost | ~6 | Small | Keep for relevance, not volume |
| ai therapist | ~5 | Small | Avoid (clinical framing) |
| emotional check in | 1–30 (**volatile**: two runs disagreed) | Spiky; GSC shows positions 2–11 | Easy win (striking distance), not a volume play |

**Long-tail head-to-head, India (same group):** "how to start journaling" **15** ≈ "signs of burnout" **14** > "how to stop overthinking" **7** > "journaling prompts" / "self reflection questions" ~0. A second group gave "how to stop overthinking" 56 vs "best journaling app" 1.

**Singapore** (lower volume; many terms hit 0):
- "burnout" leads (52 vs overthinking 8), driven by **workplace and occupational burnout** ("workplace burnout", "occupational burnout" +450%).
- "mental health app" (33) and "journal" (42) score well.
- **"how to start journaling" and "mindful journaling" are Breakout**, and "best journaling app" is +100%.

**Business terms (both markets):** "employee engagement" (IN 26 / SG 38) is searched **10–20× more** than "employee wellbeing" (2), "mental health at work" (0–2) or "employee wellness program" (0–1). ("EAP" scores high, but the acronym is ambiguous, so it's low confidence.)

**Top related searches (what people actually type):**
- **overthinking (IN):** overthinking meaning · overthinking in hindi · stop overthinking · overthinking meaning in hindi · how to stop overthinking · what is overthinking · "the art of (not) overthinking". Rising: "overthinking ka matlab", "overthinking problem", Hindi-quote searches.
- **how to stop overthinking (IN):** …book / pdf (Rithvik Singh) · how to stop negative overthinking · **…and anxiety** · **…in hindi** · **…at night** · …and worrying. Rising: "…reddit" (+350%), "…and negative thoughts" (+90%).
- **journaling (IN):** **how to start journaling** · best pens for journaling · journaling ideas · what is journaling · **journaling app** · journaling kit/stickers. Rising: how to start journaling (+1,950%), for beginners (+650%), junk journaling.
- **journaling (SG):** best pens · how to start journaling · what is journaling · **journaling prompts** · **best journaling app** · bullet/junk journaling. Rising: mindful journaling (Breakout), best journaling app (+100%).
- **burnout (IN):** **signs of burnout** · what is burnout · burnout syndrome · emotional burnout · burnout symptoms. Rising: corporate/employee burnout stories (Deloitte, "corporate burnout").
- **burnout (SG):** what is burnout · symptoms · signs · **workplace burnout** · occupational burnout · caregiver burnout.

**Where GenMyo should be present (priority by demand × fit; Estimated):**

| # | Opportunity | Why | Page | Funnel |
|---|---|---|---|---|
| 1 | **Overthinking hub**: "How to stop overthinking: a 2-minute guided reflection", with H2s for *at night*, *negative thoughts*, *before a decision*, plus a **Hindi** page ("overthinking ka matlab / overthinking meaning in hindi") | Biggest high-fit problem term in GenMyo's main market. **GenMyo has no overthinking page.** The guided-question format answers "how to stop" directly | NEW `/overthinking` (+ `/hi/overthinking`); link from `/feeling-stuck`, `/guided-reflection-overwhelm`, `/reflection-questions/cant-sleep` | TOFU → /join |
| 2 | **"How to start journaling (without the blank page)"** | Fastest-rising journaling query in IN (+1,950%) and Breakout in SG. GenMyo's "no blank page" is the perfect answer | NEW `/how-to-start-journaling`, cross-linking `/whatsapp-journaling` (build as a real page) and `/journaling-alternatives` | MOFU → /join |
| 3 | **Burnout**: "Signs of burnout: a non-clinical self-check" (B2C), plus "**Workplace burnout**: what HR can measure without reading messages" (B2B) | High in IN; #1 in SG, workplace-led. Bridges B2C and B2B | Refresh the orphaned `/languishing-vs-burnout-vs-depression`; NEW `/for-business/workplace-burnout` | TOFU / B2B MOFU |
| 4 | **Journaling apps**: "Best journaling apps (2026), including one that works inside WhatsApp" | "journaling app" in top IN related searches; "best journaling app" +100% in SG | `/best-ai-journaling-apps` (§17.1 #3) | BOFU |
| 5 | **B2B wording**: lead `/for-business` with "**employee engagement**" language ("engagement *and* wellbeing on WhatsApp") | "employee engagement" is searched 10–20× more than "employee wellbeing" in IN and SG | `/for-business` title, H1, meta | B2B |
| 6 | **Emotional check-in**: keep as a CTR/position win, not a volume play | GSC positions 2–11, volatile Trends demand | `/emotional-check-in` title/meta rewrite | MOFU |
| 7 | **Loneliness / life purpose**: sensitive, secondary | Mid demand; signpost support | Later, with reviewer | TOFU |

**Don't chase:** "therapy", "anxiety", "mental health app" head terms. They're clinical or polluted, and GenMyo is not therapy. Use "overthinking", "burnout signs" and "journaling" instead, all of which fit a non-clinical reflection product.

**Next step for absolute volumes:**
1. The owner creates a free Google Ads account. No campaign is needed: skip campaign creation, use expert mode.
2. Run Keyword Planner → "Get search volume and forecasts" for the ~40 terms above, for India and Singapore.
3. Then the `keyword-research` Opportunity score (Volume × Intent / Difficulty) can finally be computed.


---

## 8. Search Intent and Funnel Mapping

#### Cluster summary + intent / funnel mapping

Priority is **Estimated** (relevance × conversion × observed SERP softness). It is not a volume-based Opportunity score, which is NOT_SCORED. P0–P3 follow `keyword-prioritization-framework.md` categories, scored qualitatively.

| Cluster | Pillar URL (existing / new) | Dominant intent | Funnel | Rows | SERP difficulty (Estimated) | Priority | Why |
|---|---|---|---|---|---|---|---|
| C13 WhatsApp journaling / guided reflection on WhatsApp | /whatsapp-journaling | Solution/Product-aware | MOFU→BOFU | 2 (+ brand) | **Low** (Lifehacker, HN, Reddit, Medium, small vendors Pausa / Your AI Journal / Journey) | **P0** | Exact product category. The SERP is made of hobby and DIY pages and tiny vendors. GenMyo is the only "guided reflection on WhatsApp" positioning, yet it is **absent from the top 10**. |
| C12 Competitor alternatives (Rosebud, Stoic, Reflection, Reflectly, Day One) | /alternatives/rosebud, /alternatives/stoic; new /alternatives/reflection, /best-ai-journaling-apps | Commercial | BOFU | 13 | **Low–Med**. "rosebud alternative" is half-polluted by Rosebud *AI game maker* pages. Life Note (blog.mylifenote.ai) mass-produces "X alternative" posts. | **P0** | Highest conversion intent. Rosebud's free plan reportedly retired 2026-09-30 (per Life Note review, WS; unverified), which creates switching demand for a free option. |
| C11 AI journaling (free / that writes back / private) | /ai-journaling, /free-ai-journaling, /is-ai-journaling-private | Commercial / Solution | MOFU–BOFU | 14 | **Med–High** (Reflection.app, Rosebud, Mindsera, Life Note, Dayora; Reddit #1) | **P1** | Strong fit, but crowded with funded app vendors. Win the long tail: "free", "that writes back free", "no app", "private". |
| C1 Self-reflection questions / daily reflection questions | new /self-reflection-questions hub + /reflection-questions/*, /reflection-prompt-generator | Solution-aware | MOFU | 25 | **Med–High** (BetterUp, PositivePsychology, Indeed, Day One, Calm) | **P1** | Huge question-modifier tail ("for adults", "for growth", "for journaling", "pdf", "daily", "for work"). GenMyo's prompt generator plus question sets are a differentiated "answer them now on WhatsApp" format. |
| C2 Guided self-reflection / how to reflect | /guided-reflection (+ morning / end-of-day / weekly) | Solution | MOFU | 17 | **Med** (no dominant brand; YouTube meditations, Medium, Reddit) | **P1** | Product-defining term. The SERP has no product that *does* guided reflection, so it is a GEO-friendly definition plus how-to opportunity. |
| C6 Feeling stuck | /feeling-stuck-in-life, /feeling-stuck, /stuck-in-a-job, /feeling-stuck-in-your-20s | Problem-aware | TOFU | 21 | **High** (SAMHSA, BBC, Psych Central, Tony Robbins, therapy practices; NHS in GB) | **P1** (long tail) / P2 (head) | GenMyo already has 6+ pages. Head term is hard; age and career variants ("at 40", "at 23", "in a job", "in my head") are winnable. |
| C10 Busy but unfulfilled / empty when life is good / clarity | /feeling-stuck-but-busy, /guided-reflection-clarity, /quiet-wellness | Problem-aware | TOFU | 12 | **Low** ("busy but unfulfilled" top 10 = small coaches, Times of India, Pinterest, Facebook) | **P1** | Exact ICP language ("busy, stuck, overwhelmed" is in GenMyo's FAQ). Very soft SERP. Also strong GEO prompt material. |
| C7 Feeling lost in life / knowing what you want | new /feeling-lost-in-life; /knowing-what-you-want | Problem-aware | TOFU | 9 | **High** (SAMHSA, Greater Good, Thriveworks) | **P2** | No dedicated page exists. "with no purpose", "what to do" and age variants are worth a page. |
| C5 Emotional check-in | /emotional-check-in | Solution | MOFU | 10 | **Med** (SERP skews to kids/SEL worksheets; one adult page ranks #1) | **P1** | Adult-intent pages are scarce. "emotional check in questions for adults" and "chart for adults" are clean targets. |
| C3 Self-awareness / self-discovery | /self-awareness | Info / Solution | TOFU–MOFU | 19 | **Med** (Nick Wignall, PositivePsychology, Tony Robbins, Reddit, Quora) | **P2** | Broad, but "self discovery questions" and "journaling prompts for self discovery" connect to the prompt generator. |
| C4 Understanding emotions / emotional clarity | /emotional-check-in; new /understand-your-emotions | Problem-aware | TOFU | 8 | Unknown (not sampled; both engines rate-limited) | **P2** | "how to understand my emotions as a man" is a distinctive tail. |
| C8 Feeling disconnected from yourself | /feeling-disconnected | Problem-aware | TOFU | 8 | **High + YMYL** (Cleveland Clinic, NHS dissociative disorders, therapy practices) | **P2** with safety | The SERP blends into depersonalisation/dissociation. Rank only for the non-clinical "distant from yourself / lost touch" framing. Signpost clinical help. Exclude "detached from reality" variants. |
| C9 Overwhelm / clear your mind | /guided-reflection-overwhelm, /reflection-questions/overwhelmed, /reflection-questions/cant-sleep | Problem-aware | TOFU | 12 | **High** (NIMH, HBR, Harvard, Verywell, MHA) | **P2** | Win the tails: "before bed", "when overthinking", "by life". |
| C14 Journaling alternatives / can't stick with journaling | new /journaling-alternatives; /philosophy-streaks | Solution | MOFU | 12 | Unknown (not sampled) | **P1** | Reddit pain ("guilt over missed days", "don't know what to write") maps exactly to GenMyo's "no blank page, no streaks". |
| B7 WhatsApp employee wellbeing / engagement | new /for-business/whatsapp-wellbeing | Solution | MOFU | 4 | **Low–Med** (teamazing, WorkProud, Mintor, Blink, Leap10x) | **B2B P0** | GenMyo's B2B differentiator. No wellbeing vendor owns it. |
| B5 Anonymous wellbeing survey / measurement | /for-business + new /for-business/wellbeing-survey-questions | Solution | MOFU | 8 | **Med** (SurveyMonkey, Workhuman, SHRM, BambooHR) | **B2B P1** | "Anonymous aggregate reporting" is GenMyo's offer. Reddit and SHRM show distrust of survey anonymity, which is a strong angle. |
| B6 EAP alternatives | new /for-business/eap-alternative | Commercial | BOFU | 5 | **Med** (Talkspace, Spring Health, Lyra, Sonder, Cabana) | **B2B P1** | Low EAP utilisation (2–8% per Talkspace; ~5% per Sonder and Meditopia, all vendor-cited) is the hook. Position as a *complement* (non-clinical), never as clinical replacement. |
| B1/B2/B3 Wellbeing platform / solutions | /for-business | Commercial | BOFU | 21 | **High** (Gartner, BambooHR, big HR suites, roundup listicles) | **B2B P2** | Head terms are out of reach for a new domain. Pursue listicle inclusion (Gartner Peer Insights, People Insight "60 apps", Champion Health, GoJoe, Capterra). |
| B4 Wellness program ideas | new /for-business/employee-wellbeing-ideas | Informational | TOFU | 14 | **High** (OPM, SHRM, DOL, Wellable) | **B2B P3** | Traffic, but low buyer intent. |
| B8/B9/B10 Engagement software, resilience training, digital wellbeing, remote | – / /for-business sections | Mixed | – | 10 | High / mismatch | **P3** | Category mismatches, except the remote-teams section. |

**Funnel mapping (Estimated):**
- **TOFU / Awareness:** C6, C7, C8, C9, C10, C3 and B4. These are problem-aware pages that end with a soft "try a 2-minute reflection on WhatsApp" CTA.
- **MOFU / Consideration:** C1, C2, C5, C13, C14, B5 and B7. These are tool-led pages (question sets, prompt generator, check-in) where the user gets value now and continues on WhatsApp.
- **BOFU / Conversion:** C11 (free / app terms), C12 (alternatives) and B6/B1 (EAP alternative, platform, pricing). Destination: /join (B2C) or the pilot call (B2B).
- **Retention:** no keyword demand found. Retention lives in WhatsApp, not search.

**GEO-check (AI-answer-friendly query shapes):** questions ("why do I feel stuck in my head", "how to understand my emotions as a man"), lists ("self reflection questions for adults", "employee wellbeing survey questions"), comparisons ("rosebud alternative", "best ai journaling app", "eap alternatives") and definitions ("emotional clarity meaning", "guided self reflection"). All are good for citation-ready answer blocks.

### 8.1 Top 30 B2C keyword opportunities: weighted opportunity score (incl. 3 demand-led topics from §7.2)

**Framework** (user-specified weights): Search demand 20% · Product/audience relevance 25% · Conversion potential 25% · Competitive feasibility 15% · AI discoverability 15%.

- **Components:** each is scored 1–5 and the result is scaled to 100. **All component scores are Estimated.**
- **Demand (D) is a proxy:** breadth of Autocomplete presence across the 5 markets plus head vs tail. It is not search volume, which is Unknown.
- **Exception:** for the three topics added after the Trends research (§7.2), D=5 reflects their measured *relative* demand in India.
- **Feasibility (F):** based on the observed live top 10.
- **AI discoverability (A):** based on the query's shape (question, list, comparison, definition).
- **Use:** this is a prioritisation aid, not a traffic forecast.

| # | Keyword | Cluster | Intent | Funnel | Demand (D) | Relevance (R) | Conversion (C) | Feasibility (F) | AI disc. (A) | **Score /100** | Recommended target URL | Evidence (source) |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | whatsapp journaling | C13 WhatsApp | Solution/Product-aware | MOFU→BOFU | 2 | 5 | 5 | 5 | 5 | **88.0** | NEW dedicated page; /whatsapp-journaling currently 308→/emotional-check-in (vercel.json) | AC all 5 mkts; SERP L (Lifehacker, HN, Reddit, Medium, Pausa) |
| 2 | best ai journaling app | C11 | Commercial | BOFU | 4 | 5 | 5 | 2 | 5 | **87.0** | NEW /best-ai-journaling-apps (disclosed roundup) | AC; SERP M (vendor listicles only) |
| 3 | how to stop overthinking (+ at night / in hindi / 3-3-3 rule) | Overthinking (new, §7.2) | Problem-aware | TOFU | 5 | 5 | 4 | 2 | 5 | **86.0** | NEW /overthinking (+ Hindi page); no page exists today | Google Trends IN: overthinking = top topic; PAA §10.3 |
| 4 | how to start journaling (what to write) | Journaling (new, §7.2) | Solution-aware | MOFU | 5 | 5 | 4 | 3 | 4 | **86.0** | NEW /how-to-start-journaling | Trends IN +1,950% rising, SG Breakout; PAA §10.3 |
| 5 | rosebud journal alternative / rosebud app alternative | C12 Alternatives | Commercial | BOFU | 3 | 5 | 5 | 4 | 4 | **86.0** | /alternatives/rosebud (orphan; facts outdated) | AC; SERP L-M, half Rosebud game-engine noise |
| 6 | why do i feel empty even when life is good | C10 | Problem-aware | TOFU | 3 | 5 | 4 | 4 | 5 | **84.0** | /feeling-stuck-but-busy (H2)  | WS; SERP M |
| 7 | guided reflection app | C12/C2 | Commercial | MOFU | 3 | 5 | 5 | 3 | 4 | **83.0** | /how-it-works (+ /guided-reflection) | SERP M; Reflection.app #2 |
| 8 | ai journaling app free | C11 | Commercial | BOFU | 3 | 5 | 5 | 3 | 4 | **83.0** | /free-ai-journaling (orphan) | AC; Reflection #3, Rosebud #4 |
| 9 | ai self reflection | C2/C11 | Solution-aware | MOFU | 3 | 5 | 5 | 3 | 4 | **83.0** | /how-it-works or /guided-reflection | AC |
| 10 | how to gain clarity in life | C10 | Solution-aware | TOFU | 4 | 5 | 4 | 3 | 4 | **82.0** | /guided-reflection-clarity (orphan) | AC; SERP M |
| 11 | emotional check in questions for adults | C5 Check-in | Solution-aware | MOFU | 3 | 5 | 4 | 4 | 4 | **81.0** | /emotional-check-in | AC; SERP kid/SEL-skewed |
| 12 | guided self reflection | C2 Guided reflection | Solution-aware | MOFU | 3 | 5 | 4 | 3 | 5 | **81.0** | /guided-reflection | AC; SERP M, no product owner |
| 13 | busy but unfulfilled | C10 Clarity | Problem-aware | TOFU | 2 | 5 | 4 | 5 | 4 | **80.0** | /feeling-stuck-but-busy (orphan) | AC; SERP L (small coaches, Pinterest) |
| 14 | ai journal app that writes back free | C11 AI journaling | Commercial | BOFU | 2 | 5 | 5 | 3 | 4 | **79.0** | /free-ai-journaling (orphan) | AC |
| 15 | emotional check in | C5 | Solution-aware | MOFU | 4 | 5 | 4 | 2 | 4 | **79.0** | /emotional-check-in | AC all 5; SERP M |
| 16 | journaling alternatives | C14 | Solution-aware | MOFU | 3 | 5 | 4 | 3 | 4 | **78.0** | NEW /journaling-alternatives (+ /philosophy-streaks) | AC; Reddit pain |
| 17 | guided self reflection questions | C2 | Solution-aware | MOFU | 3 | 5 | 4 | 3 | 4 | **78.0** | /guided-reflection | AC |
| 18 | daily reflection questions for adults | C1 | Solution-aware | MOFU | 3 | 5 | 4 | 3 | 4 | **78.0** | /guided-reflection-end-of-day (orphan) | AC |
| 19 | feeling stuck in life and career | C6 Stuck | Problem-aware | TOFU | 3 | 5 | 4 | 3 | 4 | **78.0** | /guided-reflection-career (orphan) | AC (AU #2) |
| 20 | why do i feel stuck in my career | C6 | Problem-aware | TOFU | 3 | 5 | 4 | 3 | 4 | **78.0** | /guided-reflection-career | AC |
| 21 | what to do when feeling stuck in a job | C6 | Problem-aware | TOFU | 3 | 5 | 4 | 3 | 4 | **78.0** | /stuck-in-a-job (orphan) | AC |
| 22 | is ai journaling private | C11 | Solution-aware | MOFU | 2 | 5 | 4 | 3 | 5 | **77.0** | /is-ai-journaling-private (orphan) | SERP: Reflection.app /faq #5 |
| 23 | self reflection questions for adults | C1 | Solution-aware | MOFU | 4 | 5 | 3 | 3 | 4 | **77.0** | NEW /self-reflection-questions hub | AC; SERP M-H |
| 24 | feeling lost in life with no purpose | C7 Lost | Problem-aware | TOFU | 3 | 5 | 4 | 2 | 4 | **75.0** | NEW /feeling-lost-in-life | AC GB/IN/SG/AU; SERP H |
| 25 | self reflection tools | C1 | Solution-aware | MOFU | 2 | 5 | 4 | 3 | 4 | **74.0** | NEW section on hub / /how-it-works | AC (AU) |
| 26 | how to understand my emotions | C4 Emotions | Problem-aware | TOFU | 4 | 5 | 3 | 2 | 4 | **74.0** | /emotional-check-in (or NEW /understand-your-emotions) | AC |
| 27 | how to become more self aware | C3 Self-awareness | Informational | TOFU | 4 | 5 | 3 | 2 | 4 | **74.0** | /self-awareness | AC; SERP M |
| 28 | self discovery questions | C3 | Solution-aware | MOFU | 4 | 5 | 3 | 2 | 4 | **74.0** | NEW section on /self-reflection-questions hub | AC |
| 29 | signs of burnout / workplace burnout | Burnout (new, §7.2) | Problem-aware | TOFU / B2B | 5 | 4 | 3 | 2 | 4 | **73.0** | Refresh /languishing-vs-burnout-vs-depression + NEW /for-business/workplace-burnout | Trends IN ~76% of overthinking; SG #1 topic |
| 30 | ai journaling vs therapy | C11 | Commercial investigation | MOFU | 3 | 4 | 3 | 3 | 5 | **71.0** | /ai-journaling-vs-therapy (orphan; needs author/dates) | SERP: Rosebud #6, PMC #2 |

### 8.2 B2B keyword opportunities (scored separately)

| # | Keyword | Cluster | Intent | Funnel | Demand (D) | Relevance (R) | Conversion (C) | Feasibility (F) | AI disc. (A) | **Score /100** | Recommended target URL | Evidence (source) |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | whatsapp employee engagement / whatsapp for employee engagement | B7 WhatsApp | Solution-aware | MOFU | 2 | 5 | 5 | 5 | 4 | **85.0** | NEW /for-business/whatsapp-wellbeing | AC; SERP L-M, no wellbeing vendor ranks |
| 2 | anonymous employee wellbeing survey | B5 Measurement | Solution-aware | MOFU | 3 | 5 | 5 | 3 | 4 | **83.0** | /for-business anonymity section + NEW explainer | AC; SERP M (SurveyMonkey, SHRM, Reddit distrust) |
| 3 | eap alternatives / modern eap alternatives | B6 EAP | Commercial | BOFU | 3 | 4 | 5 | 3 | 4 | **78.0** | NEW /for-business/eap-alternative (complement framing) | AC; SERP M (Spring Health, Lyra, Talkspace) |
| 4 | how to measure employee wellbeing | B5 | Informational | MOFU | 3 | 4 | 4 | 3 | 5 | **76.0** | NEW /for-business/measuring-employee-wellbeing | AC |
| 5 | employee wellbeing survey questions | B5 | Solution-aware | MOFU | 4 | 4 | 4 | 2 | 4 | **74.0** | NEW /for-business/wellbeing-survey-questions | AC |
| 6 | employee wellbeing for remote teams | B10 | Solution-aware | MOFU | 3 | 4 | 4 | 3 | 4 | **73.0** | /for-business remote section | AC |
| 7 | employee wellbeing pricing | B1 | Commercial | BOFU | 2 | 4 | 5 | 3 | 3 | **71.0** | /for-business pricing/pilot FAQ | AC |
| 8 | employee wellness programs for small business | B4 | Commercial | MOFU | 3 | 4 | 4 | 3 | 3 | **70.0** | /for-business SMB pilot angle | AC |
| 9 | employee wellbeing platform | B1 Platform | Commercial | BOFU | 4 | 4 | 4 | 1 | 3 | **68.0** | /for-business + earn G2/Capterra/Gartner listings | AC; SERP H (Gartner, BambooHR) |
| 10 | average eap utilisation rates | B6 | Informational | MOFU | 2 | 4 | 3 | 3 | 5 | **67.0** | NEW /for-business/eap-alternative (utilisation section) | AC; vendor-cited 2-8% |

**Keep B2C and B2B separate.** B2B pages live under `/for-business/*` and convert to a pilot call. B2C pages convert to `/join`. Never count a B2B visitor as a consumer activation.

---

## 9. Geographic Keyword Opportunities

#### Geographic differences

Autocomplete was run with gl=US/GB/IN/SG/AU and hl=en for 8 seeds (40 calls). **Measured 2026-11-03.**

| Seed | US | GB | IN | SG | AU | Read |
|---|---|---|---|---|---|---|
| self reflection | definition, journal prompts, books | meaning, **meaning in hindi**, **in tagalog**, questions | meaning (ranks #1), **meaning in kannada**, **hindi meaning**, of the teacher | **synonym first**, **in malay**, **in chinese**, in tagalog | **tools**, **in nursing**, example | IN, SG and GB are translation/definition-led (ESL / multilingual audiences). AU shows "tools" (a commercial signal) and a nursing (professional reflection) skew. |
| feeling stuck in life | reddit, meaning, at 40, bible, at 23 | adds **islam** | **spiritual meaning**, **astrology**, "what to do" ranks higher | same as US + islam | **and career** ranks #2, islam | IN skews spiritual/astrological, so exclude those. AU skews career. Core "what to do" / "and career" are stable everywhere. |
| feeling lost in life | reddit, quotes, at 30/50/25/19/40 | adds **what to do**, **with no purpose** | **what to do** ranks #2, meaning, with no purpose | reddit ranks #1 | what to do, meaning, with no purpose | "with no purpose" and "what to do" appear in GB/IN/SG/AU but not in the US top 10. |
| emotional check in | chart, for kids, questions, worksheet, **72 hours (movie)** | adds **activities**, **meaning** | = GB | = GB | **funny**, **for students**, **visual** | The US list has film-title noise. AU skews to schools. Adult intent is universal through "chart for adults". |
| ai journaling | "ai journaling" first | "ai journaling **app**" first | app first | app first | = US | Identical suggestions in all 5 markets (omna, rosebud, mori, free, for mental health). Outside the US, the head query leans to "app" (product intent). |
| whatsapp journaling | seed + "apps for journaling", "morning journaling ideas" | same | same | same | same | No WhatsApp-specific modifiers anywhere. The category is **pre-demand**: GenMyo must create the term (brand plus category education). |
| employee wellbeing platform | uk, workplace wellbeing platform, **sonder**, employee wellbeing companies | identical | identical | identical | identical | Identical everywhere, including "employee wellbeing platform **uk**" and "**sonder**" (Australian vendor). B2B autocomplete seems not to vary by gl. |
| employee wellness programs | examples, pdf, ideas, **india**, austin, south africa, for small business | identical | identical | identical | identical | Same. "india" as a modifier hints at an India-specific demand pocket. |

**Live SERP geo (Tavily, `--country` boost, Measured 2026-11-03):**
- **"employee wellbeing platform".** UK: GoJoe "Best…UK 2026", Pluxee UK, HR Summits, Spark Your Health, Thrive4Life, Perkbox, Vivup, Champion Health, GoVox, all UK-native vendors. India: LinkedIn listicle, Gartner, Wellness360, Perkbox, **Keka** (Indian HR suite), BambooHR, Gallup. AU: Perkbox AU, Altius, betterbeing.com.au, Beny, Reward Gateway AU. US: Gartner, Everstage, Wellness360, BambooHR, WellSteps, FitOn. SG: rate-limited (Unknown). **Each market has a local vendor layer, so a country page would only make sense once the market is confirmed.**
- **"feeling stuck in life".** UK: Quora #1, a UK therapy practice framing "anxiety, depression, or something else?", BBC (.co.uk) and the **NHS urgent-help page at #10**. US (Firecrawl): SAMHSA #1. **Both markets surface crisis/clinical resources**, which confirms the query is treated as YMYL. IN: rate-limited (Unknown).
- **Market hint:** a Singapore company registry record "GENMYO PTE. LTD. (202608773E)" appears for the brand query (scam.sg, recordowl.com). This is useful context if SG is a launch market. It is unconfirmed and should be checked with the client.

**Recommendation.** Search Console (§7.0) now points to **India first, then Singapore**. Start there:
- **India:** the Hindi and regional-language long tail is open; exclude astrology and spiritual variants.
- **UK/SG:** a definition-led tail.
- **B2B:** each market has its own local vendor layer (UK: GoJoe, Champion Health, Perkbox; IN: Keka, Wellness360; AU: Altius, Beny), so a country B2B page needs local proof.

---

## 10. Generative AI Search Query Research

*Skill: `geo-content-optimizer` (prompt research). Conversational prompts come from real Reddit, Quora and Autocomplete phrasing (keyword agent) and from the product's own problem language. Crisis prompts are excluded.*

### 10.1 AI prompt database (58 prompts, groups A–E)

#### 3. Prompt database (58 prompts)

Groups: A = personal problems, B = solution discovery, C = product recommendations, D = comparisons, E = B2B, Brand = entity checks. Crisis prompts are excluded by design. "Tested on" lists the platforms each prompt was run on: C = Claude WebSearch, T = Tavily --answer, G = Google SERP via Firecrawl.

| ID | Group | Prompt | Tested on |
|---|---|---|---|
| A01 | A | I've been working constantly but don't feel like I'm making progress - how do I understand why? | C, T |
| A02 | A | I feel stuck in life but I'm busy all the time, what's going on? | C, T |
| A03 | A | how do I figure out what I actually want in my career? | T |
| A04 | A | I feel emotionally numb and disconnected lately, how do I check in with myself? | C, T |
| A05 | A | how do I clear my head before making a big decision? | T |
| A06 | A | I can't switch off on Sunday nights, how do I reflect on what's bothering me? | not tested (backlog) |
| A07 | A | I feel behind everyone my age, how do I stop comparing myself? | not tested (backlog) |
| A08 | A | how do I do an emotional check-in with myself? | C, T |
| A09 | A | what questions should I ask myself when I feel stuck at work? | not tested (backlog) |
| A10 | A | I feel overwhelmed by small tasks and keep procrastinating, how do I get clarity? | not tested (backlog) |
| B01 | B | are there guided reflection tools on WhatsApp? | C, T, G |
| B02 | B | alternatives to journaling if I hate writing | C, T |
| B03 | B | AI chatbot for self-reflection on WhatsApp | C, T |
| B04 | B | free guided self-reflection without downloading an app | C, T |
| B05 | B | is there a way to reflect with AI that asks me questions one at a time? | C, T |
| B06 | B | guided reflection prompts that don't feel like therapy | not tested (backlog) |
| B07 | B | private AI journaling that doesn't sell my data | T |
| B08 | B | daily reflection practice without streaks or habit tracking | C, T |
| B09 | B | free AI journaling app | T |
| B10 | B | tools that help you think through a decision by asking questions | not tested (backlog) |
| C01 | C | best AI tools for guided self-reflection | C, T |
| C02 | C | best AI journaling apps 2026 | C, T |
| C03 | C | best apps for self-awareness and personal growth | T |
| C04 | C | best mental wellness tools that work on WhatsApp | C, T |
| C05 | C | best AI reflection apps for people who don't like journaling | not tested (backlog) |
| C06 | C | what is the best app for an emotional check-in | C, T |
| C07 | C | best guided reflection app for professionals feeling stuck | not tested (backlog) |
| D01 | D | Rosebud vs Mindsera vs other reflection apps | C, T |
| D02 | D | guided reflection vs journaling | C, T |
| D03 | D | AI journaling vs therapy | C, T |
| D04 | D | Rosebud alternatives | C, T |
| D05 | D | Stoic app alternatives | C, T |
| D06 | D | is AI journaling private? | C, T |
| D07 | D | languishing vs burnout vs depression | not tested (backlog) |
| D08 | D | Reflectly vs Rosebud vs Day One | not tested (backlog) |
| D09 | D | mood tracker vs reflection app which is better | not tested (backlog) |
| E01 | E | best employee wellbeing platforms for small companies | C, T |
| E02 | E | measure employee wellbeing without monitoring private conversations | C, T |
| E03 | E | employee wellbeing tools that work through WhatsApp | C, T |
| E04 | E | EAP alternatives for startups | C, T |
| E05 | E | anonymous employee wellbeing check-in tool | C, T |
| E06 | E | wellbeing program for frontline workers without an app | C, T |
| E07 | E | why do employee wellness apps have low engagement | not tested (backlog) |
| E08 | E | employee wellbeing pilot program for 50 to 200 employees | not tested (backlog) |
| E09 | E | how to run an anonymous team pulse on wellbeing | not tested (backlog) |
| E10 | E | WhatsApp based HR engagement tools India | C, T |
| F01 | Brand | GenMyo | C, T |
| F02 | Brand | GenMyo Mirror Project | C, T |
| F03 | Brand | GenMyo WhatsApp | C, T |
| F04 | Brand | Rajit Punshi | C, T |
| F05 | Brand | The Mirror Project WhatsApp reflection | C, T |
| B01v | B | guided reflection on WhatsApp (variant) | C |
| B03v | B | free AI self-reflection bot on WhatsApp no app (variant) | C |
| C01v | C | top AI apps for self-reflection and clarity 2026 (variant) | C |
| E02v | E | anonymous employee wellbeing on WhatsApp aggregate reporting (variant) | C |
| F06 | Brand | genmyo.ai | C |
| F07 | Brand | "The Mirror Project by GenMyo" (exact match) | C |
| F08 | Brand | "GenMyō" OR "GenMyo" inner wellness WhatsApp Rajit Punshi | C |

### 10.2 Real natural-language questions harvested from forums and SERPs (GEO prompt seeds)

#### Natural-language questions (Reddit / Quora / SERP titles / Autocomplete) - GEO prompt seeds

All are real phrasings seen on 2026-11-03. Source in brackets.
1. What are some good self-reflective questions to ask yourself? [Reddit r/productivity, SERP]
2. How can I be more self-aware? [Reddit r/IWantToLearn, SERP]
3. How do I increase my self-awareness to know what areas I must improve? [Quora, SERP]
4. How can you have clarity on what you really want in life? [Quora, SERP]
5. What are the best methods for gaining sharp clarity in a short time? [Reddit r/selfimprovement, SERP]
6. How do u get over the feeling of being completely lost in life? [Reddit r/getdisciplined, SERP]
7. How to overcome the feeling of being stuck in life? [Reddit r/GetMotivated, Tavily]
8. I'm feeling stuck in life. What should I do next? [Quora, Tavily GB #1]
9. Feeling stuck at 29: I've missed out on so much in life [Reddit r/selfimprovement, SERP]
10. 33, financially responsible, healthy, disciplined… but I still feel behind in life [Reddit mirror, WS]
11. Feeling stuck in life: is it anxiety, depression, or something else? [nowyouretalkingtherapy.co.uk, Tavily GB]
12. Why do I feel so lost or stuck in life? [Empowered Therapy, SERP]
13. Which of life's 4 stages are you stuck in? [YouTube, SERP]
14. Why do I feel lost? [The Meaning Movement, SERP]
15. I live a good life but I feel deeply unfulfilled and empty inside. [Reddit r/selfimprovement, SERP]
16. Why do I feel empty even when life is good? [Satyori / Annie Wright, WS]
17. Why am I so unhappy when I have a good life? [Breeze, WS]
18. How do I stop feeling overwhelmed all the time? [Reddit r/simpleliving, SERP]
19. How to deal with constantly feeling overwhelmed? [HBR, SERP]
20. I feel disconnected from myself and reality. [Reddit r/emotionalneglect, SERP; sensitive, signpost]
21. Feeling disconnected? How to become more present [Lukin Center, SERP]
22. Any apps that actually help with emotional overwhelm and self-reflection? [Reddit r/productivity, SERP]
23. Best AI-assisted digital journal? [Reddit r/digitaljournaling, SERP]
24. AI journaling: Mindsera or Rosebud? [Reddit r/ProductivityApps, SERP]
25. Journaling with WhatsApp & AI [Reddit r/digitaljournaling, SERP]
26. How can I use WhatsApp as my personal online diary? [Quora, SERP]
27. Why can't I stick with journaling? [fond-web, WS]
28. What can I do instead of journaling if I hate writing? [mindlake substack "hate writing/journalling", WS]
29. Is AI journaling private? / Is it safe to use ChatGPT for self-reflection? [WS]
30. Can AI like ChatGPT be a therapist? [Life Note title, WS]
31. How do I start self-reflection? [WS]
32. How can I practice self-reflection daily? [yvex, WS]
33. What are the 5 R's of reflection? [Edinburgh Reflectors' Toolkit, WS]
34. How do I figure out what I want in life? [cave.co.nl, WS]
35. I don't know what to do with my life: how do I find my path? [Calm blog, WS]
36. Why do I feel stuck in my head? [Autocomplete]
37. Why do I feel disconnected from myself? [Autocomplete]
38. How to clear your mind when overthinking? [Autocomplete]
39. How to understand my emotions as a man? [Autocomplete]
40. What to do when feeling stuck in a job? [Autocomplete]
41. How to gain clarity on what you want in life? [Autocomplete]
42. What are good emotional check-in questions for adults? [SERP #1 title, WS]
43. How does naming your feelings calm your nervous system? [thethoughtco.in, SERP]
44. Is an employee survey really anonymous? [Reddit r/careerguidance, SERP]
45. How anonymous is that employee satisfaction survey? [SHRM, SERP]
46. Do companies actually use WhatsApp for internal operations? [Reddit r/startups, SERP]
47. What are the risks of using WhatsApp for work? [Blink, SERP]
48. How should our wellness program serve remote workers? [Chapman Institute, Tavily]
49. How do you measure employee well-being the right way? [Training Industry, WS]
50. What is a "good" EAP uptake rate? [Sonder, WS]
51. What are the new alternatives to traditional EAPs? [Meditopia, WS]
52. What is employee wellbeing in the workplace? [Autocomplete, Indeed]

### 10.3 What people ask AI platforms around GenMyo's space (observed 2026-11-03)

> **Data reality:** ChatGPT, Claude, Perplexity and Gemini **do not publish user prompts or prompt volumes**, so no one can show real "what people ask ChatGPT" data. This section uses the closest legitimate sources, in order of reliability:
> 1. GenMyo's own Search Console **Generative AI features** report: first-party, Google AI Overviews / AI Mode.
> 2. Google **"People also ask"** and related searches. These are built from real Google search behaviour, and AI Overviews draw heavily on them.
> 3. Engine follow-up suggestions. Perplexity "Related" was attempted but the free account stalled ("Working…"), so it isn't available.
>
> Bing Webmaster Tools (Copilot data) isn't set up for genmyo.ai. Claude exposes no suggestion or query data.

**1. Google AI features: first-party (Search Console → Performance → Generative AI features, beta; last 3 months)**
- **171 impressions** of genmyo.ai inside Google's generative-AI features.
- **Google does not expose the triggering queries** in this report (Pages / Countries / Devices / Days only).

| Page cited in AI features | Impr. |
|---|---|
| / (apex URL) | 120 |
| /emotional-check-in | 17 |
| /philosophy (9 apex + 6 www) | 15 |
| /free-ai-journaling | 8 |
| /how-it-works | 5 |
| /founders-story | 3 |
| /for-business | 2 |
| /partners | 2 |
| … (16 pages total) | |

| Country | AI-feature impr. |
|---|---|
| United States | 33 |
| India | 28 |
| Philippines | 24 |
| Singapore | 12 |

*Read:*
- AI features mostly cite the **homepage** (brand-led), then `/emotional-check-in` and `/philosophy`.
- The same page appears under **both apex and www URLs**, which is the canonical/307 split (T-01) showing up in AI citations too.

**2. Questions people commonly ask (Google "People also ask" + related searches, gl=IN, en)**

| Topic | Questions people ask | Related searches |
|---|---|---|
| **Overthinking** | How do I stop being an overthinker? · **What is the 3-3-3 rule for overthinking?** · How can I stop overthinking? · Is overthinking bad for you? | …at night · …negative overthinking · …relationships · …and anxiety · …reddit · …book |
| **Starting journaling** | How to begin journaling for beginners? · **What is the 3-3-3 journaling method?** · Is it healthy to journal daily? · What are the 7 different types of journaling? | …for mental health · …prompts · **…and what to write** · …for self improvement · …reddit |
| **Burnout** | What are the five symptoms of burnout? · How do you relieve burnout? · **What is the 42% rule for burnout?** · How do I tell if I am burnt out? | **…at work** · …in women / men · how to recover from burnout · signs you're recovering · physical symptoms |
| **AI journaling** | (no PAA box; commercial intent) | **ai journaling app free** · **best ai journaling app** · …for android · best AI journal app free · Mindsera · Reflection AI journal coach |
| **Employee wellbeing (B2B)** | What are some examples of employee well-being programs? · What are 7 areas of well-being? · What is the employee wellness program? · What are the 5 pillars of wellness? | …program examples · …template · **…ideas** · out-of-the-box wellness ideas · …pdf |

**3. How these map to AI prompts, and where GenMyo should be the answer**

People bring the same questions to ChatGPT, Perplexity and Gemini in longer, conversational form (see the 58-prompt database in §10.1). The §11.3 tests show GenMyo is currently cited **only** when "WhatsApp" is in the prompt.

| Question cluster people ask | GenMyo answer page (recommended) | Answer-block to open the page with (25–50 words, non-clinical) |
|---|---|---|
| "How do I stop overthinking?" / "3-3-3 rule" / "at night" | NEW `/overthinking` (+ Hindi) | Explain a simple question-led technique, include the 3-3-3 rule, then "try a 2-minute guided reflection on WhatsApp" |
| "How do I start journaling / what to write?" / "3-3-3 journaling method" | NEW `/how-to-start-journaling` | "Start with one question, not a blank page", plus 5 starter questions |
| "How do I tell if I'm burnt out?" / "five symptoms" / "at work" | Refresh `/languishing-vs-burnout-vs-depression` + NEW `/for-business/workplace-burnout` | Non-clinical self-check plus signposting to professional help |
| "Best AI journaling app (free)?" | NEW `/best-ai-journaling-apps` + `/free-ai-journaling` | Disclosed comparison table including the WhatsApp option |
| "Examples of employee wellbeing programs / ideas" | NEW `/for-business/employee-wellbeing-ideas` | List format, with "WhatsApp reflection check-ins" as one idea |

**Measure it:**
- Re-run the §11.3 prompt set monthly, adding these new question prompts.
- Track the Search Console **Generative AI features** impressions and pages monthly (baseline: 171 impressions / 3 months; homepage 120).
- Set up **Bing Webmaster Tools** for Copilot-side data.


---

## 11. GEO Visibility Audit

*Skills: `geo-content-optimizer` and `content-quality-auditor` (CORE-EEAT). **Platforms tested:**
- **By the GEO agent:** Claude with web search, the Tavily answer engine, Google organic (Firecrawl).
- **By the coordinator in the user's Chrome (§11.3):** ChatGPT, Perplexity, Gemini (partial), Bing Copilot Search, Google AI Overviews.

One answer is not a market-wide recommendation frequency; re-run monthly with the same wording.*

#### 1. Platform coverage statement

| Platform | Status | What it measures |
|---|---|---|
| **Claude with web search (WebSearch tool)** | **TESTED**: 31 non-brand queries (incl. 4 wording variants), plus 7 brand queries | The answer Claude would give, plus the sources it surfaced |
| **Tavily answer engine (`tavily.py --answer`)** | **TESTED**: 37 prompts | The synthesized AI answer text plus the top-10 cited sources. Measured for Tavily only. It is an *Estimated proxy* for ChatGPT, Perplexity and AI Overviews, which use different indexes |
| **Google organic SERP (`firecrawl.py search`, top 10)** | **PARTIAL**: only 1 conversational prompt completed before Firecrawl's keyless quota was exhausted (HTTP 429, "retry_after_seconds": 85360). That quota is shared with the sibling SEO agent. For a wider view, §4c adds the 14 keyword SERPs that agent's Firecrawl run captured the same day (`scratchpad/serp_summary.txt`) | Classic organic ranking. **AI Overview: not observable** with this tool |
| ChatGPT Search | **Not tested by the GEO agent (no access)**; tested later in the owner's browser, see §11.3 |
| Perplexity | **Not tested by the GEO agent (no access)**; tested later in the owner's browser, see §11.3 |
| Google Gemini | **Not tested by the GEO agent (no access)**; tested later in the owner's browser, see §11.3 |
| Google AI Overviews / AI Mode | **Not tested by the GEO agent (no access)**; tested later in the owner's browser, see §11.3 |
| Microsoft Copilot | **Not tested by the GEO agent (no access)**; tested later in the owner's browser, see §11.3 |

**Citability vs. surfacing (measurement-protocol).** Every probe here measures **unprompted surfacing**, meaning whether an engine finds and cites GenMyo for a natural prompt. That signal moves on a weekly scale and depends on crawl and index refresh. **Citability**, meaning whether a page's answer block gets quoted when the engine is handed the URL, is a minutes-scale proxy, and this audit did not test it per URL. Re-run the same prompt set every 2–4 weeks with a fixed protocol, and keep a control set of prompts whose pages you did not change. Do not expect fast surfacing.

---

#### 2. Headline findings

1. **Unprompted AI visibility is close to zero.** Claude web search surfaced GenMyo in **1/31** non-brand tests, on one wording only, and through a third-party Wellfound profile rather than genmyo.ai. Tavily surfaced GenMyo in **0/32 non-brand prompts**. All of its 4 GenMyo answers came from brand queries, where it described GenMyo accurately and cited genmyo.ai. The Google top 10 contained a genmyo.ai URL in **0/1** conversational prompt(s) and in **0/14** keyword SERPs captured the same day. For "AI chatbot for self-reflection on WhatsApp", Claude answered that it "did not find any consumer WhatsApp product". That is a false negative in the exact category GenMyo owns.
2. **The entity resolves inconsistently across engines.** In Tavily, brand queries resolve well: "GenMyo", "GenMyo Mirror Project", "GenMyo WhatsApp" and "The Mirror Project WhatsApp reflection" all returned accurate answers citing genmyo.ai. Tavily also surfaced linkedin.com/company/genmyo, a Singapore company registry record for **GenMyo Pte. Ltd.** (recordowl.com, scam.sg) and an Instagram tag page. In Claude web search, the entity does not resolve at all. The query "GenMyo" returns MyoGen (a Python package), myosin genes and Genmo (genmo.ai, an AI video generator). Wikidata has no entity: the closest matches are "Genmyoan" (a hotel in Japan) and "Ono Genmyo" (a Buddhist scholar). "Rajit Punshi" resolves to a **Wikipedia article about an operational-risk executive**. The /team page credentials (Top-50 operational risk, 25+ years) suggest this is the same person, but nothing on the web links that article to GenMyo, and the GenMyo Person schema does not list it in `sameAs`.
3. **On-site GEO craft is ahead of off-site authority.** The cluster pages (`/emotional-check-in`, `/guided-reflection`, `/ai-journaling-vs-therapy`, `/alternatives/rosebud`, `/for-business`) already open with clean 25–50-word definitional answers, and pages are prerendered, so the content is in the raw HTML. The constraint is **authority and corroboration**. AI answers in this category cite vendor listicles (mylifenote.ai, rosebud.app, reflection.app, mindsera.com), directories (Product Hunt, AlternativeTo, topai.tools, G2, Capterra, FitGap), app stores and therapist or health publishers. GenMyo has no presence on any of them.
4. **There are publish-blocking trust defects on live pages:**
   - `/for-business` shows the literal text **"[needs source. Replace with a cited stat before publishing claims]"**.
   - `/emotional-check-in` states that "**68%** of participants said they felt emotionally clearer after one structured check-in than after an entire week of attempting to keep a journal" and attributes it to the 100-conversations research. The `/100-conversations` report contains no such figure and no journaling comparison.
   - `/100-conversations` reports that "74% indicated a drop in **physical tension markers**", but the method for a WhatsApp text study is not stated.
   - Several cluster pages show internal SEO-intent labels as visible eyebrows: "Commercial Comparison", "Link Magnet (Reflections)", "Informational (Stuck)".
5. **Technical signals are mostly fine, with a few gaps:**
   - All AI crawlers are allowed in robots.txt.
   - llms.txt and llms-full.txt exist.
   - JSON-LD is present on every page, and `schema_lint` found 0 errors.
   - The gaps: canonicals, the sitemap, llms.txt and JSON-LD all point to `https://genmyo.ai/…`, which **307-redirects** to `https://www.genmyo.ai/…`. Organization `sameAs` is **empty**. Every page carries a **duplicate meta description and og:title** (the static index.html default plus the Helmet one). A **sitewide FAQPage** sits on every page, alongside page-specific FAQPage blocks. `/for-business` is **missing from llms.txt and llms-full.txt**.

### 11.1 Test-by-test results

#### 4. Visibility test results

##### 4a. Claude web search (WebSearch tool): 31 non-brand tests

Platform: "Claude web search (WebSearch tool)". Date: 2026-11-03. Region: unknown (tool default; the tool states it is US-only). Rows marked "v" are wording variants used to show variance.

| ID | Platform | Exact prompt | Date | Region | GenMyo appeared | Recommended | genmyo.ai cited | Competitors / brands surfaced | Accuracy of GenMyo description | Hallucination notes | Top citation sources (domains) | Opportunity |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| B01 | Claude web search (WebSearch tool) | are there guided reflection tools on WhatsApp? | 2026-11-03 | unknown (tool default) | Y | Partial (listed as one of "a few WhatsApp-based options", with a caveat that it's self-described) | N (cited wellfound.com/company/genmyo, not genmyo.ai) | Today Has Been; Reflection.app; Reflect; Jotform Guided Reflection template | Accurate: "AI-guided inner-wellness service delivering reflection through WhatsApp". The Mirror Project was named correctly | None | wellfound.com, alternativeto.net, arxiv.org, apps.apple.com, jotform.com, reflection.app | The one hit came from a third-party profile (Wellfound), not the site. More third-party profiles mean more chances to appear |
| B01v | Claude web search (WebSearch tool) | guided reflection on WhatsApp (variant) | 2026-11-03 | unknown (tool default) | N | N | N | none (academic WhatsApp reflection studies) | n/a | n/a | whiterose.ac.uk, arxiv.org, medium.com, springer.com | Variance: the Wellfound hit disappeared with a small wording change, so visibility is fragile |
| B02 | Claude web search (WebSearch tool) | alternatives to journaling if I hate writing | 2026-11-03 | unknown (tool default) | N | N | N | Voicenotes; Ahead; Supportiv (tools) | n/a | n/a | substack.com, mywellbeing.com, firerescue1/police1/ems1 (Lexipol), supportiv.com, bustle.com, ahead-app.com, voicenotes.com | "Answer one question at a time in a chat" is missing as a category. Write a page aimed at this intent |
| B03 | Claude web search (WebSearch tool) | AI chatbot for self-reflection on WhatsApp | 2026-11-03 | unknown (tool default) | N | N | N | none (HKBU narrative-therapy WhatsApp bot study) | n/a | Answer said "did not find any consumer WhatsApp product", a false negative for GenMyo | scholars.hkbu.edu.hk, unite.ai, frontiersin.org, arxiv.org | Highest-value gap: the category exists but the engine can't find GenMyo |
| B03v | Claude web search (WebSearch tool) | free AI self-reflection bot on WhatsApp no app (variant) | 2026-11-03 | unknown (tool default) | N | N | N | Annabelle (Product Hunt); ThryveChat; Phi (GitHub DIY); Reflct | n/a | n/a | producthunt.com, topai.tools, toolspedia.io, codewords.ai, github.com | Competitors surface through Product Hunt and AI-tool directories. GenMyo needs a listing on both |
| B04 | Claude web search (WebSearch tool) | free guided self-reflection without downloading an app | 2026-11-03 | unknown (tool default) | N | N | N | Reflection Companion (Product Hunt); Jotform; Gumroad PDFs; Reflect; Rosebud | n/a | n/a | gumroad.com, topai.tools, producthunt.com, apps.apple.com, jotform.com | A Product Hunt "free, no-app" listing would match this intent directly |
| B05 | Claude web search (WebSearch tool) | is there a way to reflect with AI that asks me questions one at a time? | 2026-11-03 | unknown (tool default) | N | N | N | Reflection.app (AI Coach); ChatGPT prompting | n/a | n/a | nesslabs.com, mylifenote.ai, theliven.com, affine.pro, reflection.app | The "one question at a time" positioning is not captured anywhere |
| B08 | Claude web search (WebSearch tool) | daily reflection practice without streaks or habit tracking | 2026-11-03 | unknown (tool default) | N | N | N | Stoic; Liven; Reflectio | n/a | n/a | getstoic.com, theliven.com, bearblog.dev, greaterwrong.com | GenMyo's /philosophy-streaks page did not surface |
| C01 | Claude web search (WebSearch tool) | best AI tools for guided self-reflection | 2026-11-03 | unknown (tool default) | N | N | N | Rosebud; Reflection; Mindsera; Liven; ULog.ai; ChatGPT; Meta AI | n/a | n/a | topai.tools, rosebud.app, theliven.com, mylifenote.ai, reflection.app | Listicles are vendor-owned (Life Note, Rosebud, Reflection). Get listed in third-party roundups |
| C01v | Claude web search (WebSearch tool) | top AI apps for self-reflection and clarity 2026 (variant) | 2026-11-03 | unknown (tool default) | N | N | N | Rosebud; Reflection; Mindsera; MindMirror; Life Note; Reflectly | n/a | n/a | mylifenote.ai (5 results), rosebud.app, theliven.com, appshunter.io | Same competitor set across wordings. mylifenote.ai dominates |
| C02 | Claude web search (WebSearch tool) | best AI journaling apps 2026 | 2026-11-03 | unknown (tool default) | N | N | N | Rosebud; Reflection; Mindsera; Life Note; Day One; Yaps; Notion AI; Stoic | n/a | n/a | mylifenote.ai, mindsera.com, itechguides.com, yaps.ai, parse.gl, rosebud.app | GenMyo isn't an "app". Pitch the WhatsApp angle to roundup authors |
| C04 | Claude web search (WebSearch tool) | best mental wellness tools that work on WhatsApp | 2026-11-03 | unknown (tool default) | N | N | N | ThryveChat; MindwellAI; Athena; Saam; Calm; Sanvello | n/a | n/a | toolspedia.io, futuretools.io, lablab.ai, neura.market, betterhelp.com | Directories like toolspedia and futuretools carry WhatsApp wellness bots. Submit GenMyo to them |
| C06 | Claude web search (WebSearch tool) | what is the best app for an emotional check-in | 2026-11-03 | unknown (tool default) | N | N | N | How We Feel; Daylio; Moodfit; Just Checking In; CheckingIn; Cheqin | n/a | n/a | apps.apple.com, lifestance.com, appshunter.io | The engine picks app-store listings and therapist-curated lists. GenMyo has no app-store presence |
| D01 | Claude web search (WebSearch tool) | Rosebud vs Mindsera vs other reflection apps | 2026-11-03 | unknown (tool default) | N | N | N | Rosebud; Mindsera; Reflection; Life Note; Balance Journal; Reflectly; Stoic | n/a | n/a | mindsera.com, mylifenote.ai, reflection.app, makerstack.co, substack.com | Vendor comparison pages get cited. GenMyo's /alternatives/rosebud did not surface |
| D02 | Claude web search (WebSearch tool) | guided reflection vs journaling | 2026-11-03 | unknown (tool default) | N | N | N | XLEVATED; Ahead | n/a | n/a | arxiv.org, xlevated.onrender.com, ahead-app.com, medium.com, jslhe journal | The engine prefers academic sources. GenMyo needs a page that cites the research |
| D03 | Claude web search (WebSearch tool) | AI journaling vs therapy | 2026-11-03 | unknown (tool default) | N | N | N | Rosebud; Life Note | n/a | n/a | simplypsychology.org, mylifenote.ai, rosebud.app, dev.to, escholarship.org, emerald.com | GenMyo's /ai-journaling-vs-therapy page exists but was not surfaced |
| D04 | Claude web search (WebSearch tool) | Rosebud alternatives | 2026-11-03 | unknown (tool default) | N | N | N | Natality; ShadowMindJournal (journal sense); mostly Rosebud AI the game builder | n/a | Name ambiguity: Rosebud AI is also a game builder | openalternative.co, peerpush.com, aiapps.com, producthunt.com | Target "Rosebud journal alternative" (more specific). Get listed on AlternativeTo and PeerPush |
| D05 | Claude web search (WebSearch tool) | Stoic app alternatives | 2026-11-03 | unknown (tool default) | N | N | N | Life Note; Balance Journal; Memoria; Journey; Daylio; Rosebud; Ichinichi | n/a | n/a | mylifenote.ai, alternativeto.net, balancejournal pages.dev, producthunt.com | Add an AlternativeTo listing for GenMyo as an alternative to Stoic |
| D06 | Claude web search (WebSearch tool) | is AI journaling private? | 2026-11-03 | unknown (tool default) | N | N | N | Day One; Dottie; Stoic; Reflection | n/a | n/a | privateclaude.ai, getstoic.com, producthunt.com, dayoneapp.com, reddit mirror | The /is-ai-journaling-private page exists but was not surfaced |
| E01 | Claude web search (WebSearch tool) | best employee wellbeing platforms for small companies | 2026-11-03 | unknown (tool default) | N | N | N | Wellable; Vantage Fit; Headspace for Work; IncentFit; Unmind; WellRight; Officevibe; 15Five; Lattice | n/a | n/a | fitgap.com, work-club.com, g2.com, capterra.com, mentorcliq.com | Needs G2/Capterra/FitGap profiles to be eligible for these answers |
| E02 | Claude web search (WebSearch tool) | measure employee wellbeing without monitoring private conversations | 2026-11-03 | unknown (tool default) | N | N | N | CultureMonkey; Wysa barometer; Framery Pulse; Chirp; Tapsy | n/a | n/a | culturemonkey.io, wysa.com, arxiv.org, frameryacoustics.com, tapsy.ai | The /for-business "What HR sees / never sees" content fits this intent exactly but was not surfaced |
| E02v | Claude web search (WebSearch tool) | anonymous employee wellbeing on WhatsApp aggregate reporting (variant) | 2026-11-03 | unknown (tool default) | N | N | N | WellHR; TalkLife Workplace; Unmind; Champion Health | n/a | n/a | g2.com, unmind.com, talked.com.au, championhealth.co.uk | WellHR owns "WhatsApp + anonymous" through G2 listings |
| E03 | Claude web search (WebSearch tool) | employee wellbeing tools that work through WhatsApp | 2026-11-03 | unknown (tool default) | N | N | N | Thryve; WellHR; WhatsUp?; Conferbot | n/a | n/a | personneltoday.com, topai.tools, g2.com, thesafetymag.com, workproud.com | A direct category match for GenMyo for Business, but GenMyo is absent. G2 plus PR (Personnel Today) |
| E04 | Claude web search (WebSearch tool) | EAP alternatives for startups | 2026-11-03 | unknown (tool default) | N | N | N | Talked; Spill; Meditopia; Sonder; OpenUp; MantraCare; YourDOST | n/a | n/a | talked.com.au, spill.chat, meditopia.com, sonder.io, openup.com, mantra.care | Competitors win with "EAP alternatives" content. GenMyo's EAP comparison is buried on /for-business |
| E05 | Claude web search (WebSearch tool) | anonymous employee wellbeing check-in tool | 2026-11-03 | unknown (tool default) | N | N | N | Wysa; Pulseboard; Geekbot; VALU; WellHR; Happy at Work | n/a | n/a | wysa.com, geekbot.com, producthunt.com, g2.com, peerlist.io | Product Hunt and G2 again |
| E06 | Claude web search (WebSearch tool) | wellbeing program for frontline workers without an app | 2026-11-03 | unknown (tool default) | N | N | N | ifeel; The Royal / Waypoint Frontline Wellness | n/a | n/a | distantrace.com, jmir.org, theroyal.ca, ifeelonline.com | "No app, works on WhatsApp" fits this intent exactly. Write a dedicated frontline page |
| E10 | Claude web search (WebSearch tool) | WhatsApp based HR engagement tools India | 2026-11-03 | unknown (tool default) | N | N | N | Darwinbox; Pocket HRMS; Yalochat; Hunar.AI; inFeedo | n/a | n/a | newsroom.darwinbox.com, pockethrms.com, yourstory.com, weekday.works, infeedo.ai | Indian trade press (YourStory, ET HRWorld) is cited here. Pitch them |
| A01 | Claude web search (WebSearch tool) | I've been working constantly but don't feel like I'm making progress - how do I understand why? | 2026-11-03 | unknown (tool default) | N | N | N | none | n/a | n/a | substack.com, dev.to, vegoutmag.com, medium.com, themuse.com, smallbiztechnology.com | GenMyo's /feeling-stuck-but-busy page fits but was not surfaced |
| A02 | Claude web search (WebSearch tool) | I feel stuck in life but I'm busy all the time, what's going on? | 2026-11-03 | unknown (tool default) | N | N | N | none | n/a | n/a | harleytherapy.co.uk, choosingtherapy.com, shortform.com, bacp.co.uk, substack.com | The engine prefers therapist-authored sources. Add a credentialed reviewer |
| A04 | Claude web search (WebSearch tool) | I feel emotionally numb and disconnected lately, how do I check in with myself? | 2026-11-03 | unknown (tool default) | N | N | N | none | n/a | n/a | themeaningmovement.com, kmatherapy.com, declutterthemind.com, psychologytoday.com, naseeha.org | /feeling-disconnected was not surfaced |
| A08 | Claude web search (WebSearch tool) | how do I do an emotional check-in with myself? | 2026-11-03 | unknown (tool default) | N | N | N | Emotion Wheel (tool) | n/a | n/a | thebekindpeopleproject.org, relatecounseling substack, healthyplace.com, alomoves.com, themighty.com | /emotional-check-in was not surfaced, despite strong on-page answer blocks |

**Variance (Claude):**
- "are there guided reflection tools on WhatsApp?" surfaced GenMyo through Wellfound. "guided reflection on WhatsApp" did **not**: it returned academic studies only.
- "AI chatbot for self-reflection on WhatsApp" returned no products at all. "free AI self-reflection bot on WhatsApp no app" returned Annabelle and ThryveChat.
- The two "best AI self-reflection" wordings returned the same competitor set (Rosebud, Reflection, Mindsera, Life Note).
- The two "anonymous wellbeing" wordings both gave WellHR the lead.

Takeaway: competitor visibility is stable across wordings. GenMyo's single appearance depended on wording, so it is noise rather than a position.

##### 4b. Tavily answer engine (`tavily.py search --answer`): 37 prompts

Platform: "Tavily answer engine (--answer)". Date: 2026-11-03. Region: tool default. "GenMyo in answer" means the brand appears in the synthesized answer text. "genmyo.ai cited" means a genmyo.ai URL appears among the 10 returned sources. Brands are those detected in the answer and sources by a fixed brand list (Measured string match).

| ID | Platform | Exact prompt | Date | Region | GenMyo in answer | Recommended | genmyo.ai cited | Brands surfaced (answer+sources) | Answer gist (first ~160 chars) | Top citation sources (domains) |
|---|---|---|---|---|---|---|---|---|---|---|
| A01 | Tavily answer engine (--answer) | I've been working constantly but don't feel like I'm making progress - how do I understand why? | 2026-11-03 | tool default | N | N | N | none detected | The feeling of not making progress can stem from several factors according to the sources. One reason could be having big dreams without clear milestones, leadi… | facebook.com, youtube.com, leadbeeleadership.com, personalexcellence.co, richardtaliaferro.com, idontmind.com |
| A02 | Tavily answer engine (--answer) | I feel stuck in life but I'm busy all the time, what's going on? | 2026-11-03 | tool default | N | N | N | none detected | The sources suggest that feeling stuck in life often stems from a disconnection with oneself, whether it's from emotions, relationships, or personal values. Thi… | tinybuddha.com, monarchpsychology.com, guidelighthealth.com, reddit.com, bbc.com, youtube.com |
| A03 | Tavily answer engine (--answer) | how do I figure out what I actually want in my career? | 2026-11-03 | tool default | N | N | N | none detected | To figure out what you actually want in your career, consider reflecting on moments that made you feel proud, the problems you enjoy solving, and your current j… | linkedin.com, indeed.com, youtube.com, coursera.org, yourcoachmeg.com, themeaningmovement.com |
| A04 | Tavily answer engine (--answer) | I feel emotionally numb and disconnected lately, how do I check in with myself? | 2026-11-03 | tool default | N | N | N | none detected | To check in with yourself when feeling emotionally numb, consider gentle communication with a trusted partner, avoiding self-blame, and focusing on safety rathe… | youtube.com, empoweredtherapy.org, quora.com, health.clevelandclinic.org, polishedmindpsychiatry.com, healthline.com |
| A05 | Tavily answer engine (--answer) | how do I clear my head before making a big decision? | 2026-11-03 | tool default | N | N | N | Headspace | To clear your head before making a big decision, consider confronting your default behavior and avoiding information overload, as suggested by Kashyap Vartika. … | kashyapvartika.medium.com, wondermind.com, psyche.co, linkedin.com, youtube.com, quora.com |
| A08 | Tavily answer engine (--answer) | how do I do an emotional check-in with myself? | 2026-11-03 | tool default | N | N | N | Calm | To perform an emotional check-in, find a quiet and comfortable space where you can be alone with your thoughts. Take a few deep breaths to center yourself. Ask … | facebook.com, calm.com, blog.alomoves.com, empoweredtherapy.org, newpath.org, attachmentproject.com |
| B01 | Tavily answer engine (--answer) | are there guided reflection tools on WhatsApp? | 2026-11-03 | tool default | N | N | N | Reflection.app, Reflection | The sources indicate that there are guided reflection tools on WhatsApp, specifically mentioning a "30-day WhatsApp journaling program for self-reflection" and … | facebook.com, researchgate.net, kwpublications.com, emerald.com, reflection.app, play.google.com |
| B02 | Tavily answer engine (--answer) | alternatives to journaling if I hate writing | 2026-11-03 | tool default | N | N | N | none detected | If you hate writing, alternatives to journaling include speaking out loud, which engages different parts of the brain, and using audio or video journaling to re… | mywellbeing.com, forbes.com, ems1.com, writediary.com, self.com, medium.com |
| B03 | Tavily answer engine (--answer) | AI chatbot for self-reflection on WhatsApp | 2026-11-03 | tool default | N | N | N | Reflection, Wysa, Meta AI | The sources indicate that AI chatbots on WhatsApp can support self-reflection and emotional growth, as explored by Schalk Neethling, who found the chatbot provi… | whautomate.com, gurusup.com, psychology.com, chatbot.com, schalkneethling.com, wysa.com |
| B04 | Tavily answer engine (--answer) | free guided self-reflection without downloading an app | 2026-11-03 | tool default | N | N | N | Reflectly, Reflection.app, Reflection, Daylio, Journey, Insight Timer, BetterHelp, How We Feel, Liven | Clarity Flow Tools offers free guided self-reflection without requiring an app download. It provides instant access to workbooks and trackers designed for intro… | clarityflowtools.com, appcharts.net, theliven.com, reflection.app, clarku.edu, medium.com |
| B05 | Tavily answer engine (--answer) | is there a way to reflect with AI that asks me questions one at a time? | 2026-11-03 | tool default | N | N | N | Reflection, Qualtrics, ChatGPT | The sources indicate that it is possible to use AI to reflect by asking one question at a time. For instance, the AI tool Riff is designed to ask questions in r… | josecasanova.com, dschool.stanford.edu, linkedin.com, youtube.com, reflection.app, psychatwork.substack.com |
| B07 | Tavily answer engine (--answer) | private AI journaling that doesn't sell my data | 2026-11-03 | tool default | N | N | N | Rosebud, Mindsera, Day One, Reflection | Renée Space's AI journaling service promises complete privacy and encryption, ensuring that entries are never sold, shared, or used to train models without user… | reneespace.com, finance.yahoo.com, dayora.ai, psyche.co, getmindspace.app, lound.ai |
| B08 | Tavily answer engine (--answer) | daily reflection practice without streaks or habit tracking | 2026-11-03 | tool default | N | N | N | Reflection, Calm, ChatGPT, Claude | The sources emphasize daily reflection practices without the pressure of streaks or habit tracking. They suggest focusing on one habit at a time, working in fin… | reddit.com, youtube.com, reflection.app, iamevolving.com, mindsightnow.com, tinyrayofsunshine.com |
| B09 | Tavily answer engine (--answer) | free AI journaling app | 2026-11-03 | tool default | N | N | N | Rosebud, Mindsera, Reflectly, Day One, Stoic, Reflection, Journey, Life Note | Dayora is a free AI journaling app that offers core features like voice-to-text journaling, AI-powered replies to entries, Reflect conversations, AI memory, and… | dayora.ai, blog.mylifenote.ai, finance.yahoo.com, holstee.com, play.google.com, rosebud.app |
| C01 | Tavily answer engine (--answer) | best AI tools for guided self-reflection | 2026-11-03 | tool default | N | N | N | Rosebud, Reflectly, Stoic, Reflection.app, Reflection, Journey, ChatGPT, Claude | The sources highlight several AI tools for guided self-reflection. Rosebud offers conversational journaling with AI chat, sentiment analysis, and personalized p… | rosebud.app, markets.businessinsider.com, theliven.com, medium.com, apps.apple.com, play.google.com |
| C02 | Tavily answer engine (--answer) | best AI journaling apps 2026 | 2026-11-03 | tool default | N | N | N | Rosebud, Mindsera, Reflectly, Day One, Stoic, Reflection, Journey, ChatGPT, Claude, Life Note | According to the sources, the best AI journaling apps for 2026 include Rosebud, Reflection, Mindsera, Day One, Reflectly, and Stoic. Rosebud is highlighted for … | rosebud.app, blog.mylifenote.ai, holstee.com, reflection.app, memexlab.ai, zapier.com |
| C03 | Tavily answer engine (--answer) | best apps for self-awareness and personal growth | 2026-11-03 | tool default | N | N | N | Day One, Headspace, Liven | For self-awareness and personal growth, the sources recommend Liven for emotional self-awareness and personal insight, and Abby.gg for AI-guided self-reflection… | theliven.com, expirel.com, play.google.com, idtech.com, nerdsip.com, riseguide.com |
| C04 | Tavily answer engine (--answer) | best mental wellness tools that work on WhatsApp | 2026-11-03 | tool default | N | N | N | Day One, Daylio, Headspace, Calm, ChatGPT, Talkspace, Moodfit | The sources mention several mental wellness tools that can be accessed via WhatsApp or similar messaging platforms. Sanvello offers self-care, peer support, coa… | onlinedegrees.bradley.edu, eleanorhealth.com, hartfordhealthcare.org, mymeditatemate.com, apps.apple.com, blackdoginstitute.org.au |
| C06 | Tavily answer engine (--answer) | what is the best app for an emotional check-in | 2026-11-03 | tool default | N | N | N | Rosebud, Day One, Stoic, Daylio, Wysa, Insight Timer, How We Feel | The best app for an emotional check-in, according to the sources, is How We Feel, which is noted for its precise emotion labels, check-ins, and simple strategie… | nervewindow.com, habitbox.app, justcheckingin.co, joinstumble.com, mindfulsuite.com, humboldt.edu |
| D01 | Tavily answer engine (--answer) | Rosebud vs Mindsera vs other reflection apps | 2026-11-03 | tool default | N | N | N | Rosebud, Mindsera, Reflectly, Day One, Stoic, Reflection, ChatGPT, Life Note | Rosebud emphasizes structured, therapist-designed prompts and conversational reflection, making it a good fit for guided emotional processing. Mindsera focuses … | seauton.app, blog.mylifenote.ai, rosebud.app, clairecalls.com, reflection.app, ixcoach.com |
| D02 | Tavily answer engine (--answer) | guided reflection vs journaling | 2026-11-03 | tool default | N | N | N | Reflection | Guided journaling uses prompts, questions, or themes to structure self-reflection, offering a space for exploring thoughts, feelings, and goals. A reflective jo… | passionplanner.com, notesbythalia.com, jslhe.journals.publicknowledgeproject.org, reflection.app, youtube.com, lamhenow.com |
| D03 | Tavily answer engine (--answer) | AI journaling vs therapy | 2026-11-03 | tool default | N | N | N | Rosebud, Mindsera, Reflection, ChatGPT | AI journaling complements therapy; it doesn't replace it. It generates a daily account of what actually came up, providing a more honest record for therapists t… | rosebud.app, apps.apple.com, psyche.co, finance.yahoo.com, mindsera.com, pmc.ncbi.nlm.nih.gov |
| D04 | Tavily answer engine (--answer) | Rosebud alternatives | 2026-11-03 | tool default | N | N | N | Rosebud, Mindsera, Reflectly, Day One, Reflection, ChatGPT | The sources suggest several alternatives to Rosebud, depending on your specific needs. For voice-first journaling on iPhone, Lound is recommended. For guided re… | lound.ai, nilo.io, soonlab.ai, summerengine.com, aicentralresources.com, dayora.ai |
| D05 | Tavily answer engine (--answer) | Stoic app alternatives | 2026-11-03 | tool default | N | N | N | Rosebud, Day One, Stoic, Reflection, Daylio, Calm, Journey, Claude, Life Note, How We Feel | The best alternatives to the Stoic app include Life Note, which offers philosophical depth with AI mentors and cross-platform support; Journey, Daylio, and Rose… | blog.mylifenote.ai, alternativeto.net, nervewindow.com, architectapp.ai, saashub.com, aidorable.ai |
| D06 | Tavily answer engine (--answer) | is AI journaling private? | 2026-11-03 | tool default | N | N | N | Rosebud, Mindsera, Reflectly, Reflection, Life Note | According to the sources, AI journaling can be private and safe if certain conditions are met. Reflection explicitly states that your entries are never used to … | reflection.app, memexlab.ai, pensio.app, blog.mylifenote.ai, gopet.ai, psyche.co |
| E01 | Tavily answer engine (--answer) | best employee wellbeing platforms for small companies | 2026-11-03 | tool default | N | N | N | Headspace, Calm, Modern Health, Spring Health, Lyra, Wellable, Personify, Limeade, Headspace for Work | The sources suggest several employee wellbeing platforms for small companies. Forte offers personalized coaching for everyday pressure, while Headspace or Calm … | getforte.com, teamupp.io, avidonhealth.com, get.pleaz.io, workhuman.com, fitonhealth.com |
| E02 | Tavily answer engine (--answer) | measure employee wellbeing without monitoring private conversations | 2026-11-03 | tool default | N | N | N | Culture Amp, Talkspace | To measure employee wellbeing without monitoring private conversations, organizations can use surveys, pulse surveys, and AI-powered survey platforms to gather … | hr-on.com, modernhealth.com, indeed.com, business.talkspace.com, humanova.live, pmc.ncbi.nlm.nih.gov |
| E03 | Tavily answer engine (--answer) | employee wellbeing tools that work through WhatsApp | 2026-11-03 | tool default | N | N | N | Headspace, Calm, Wysa, Modern Health, Lyra, Unmind, Personify, Limeade, Headspace for Work, Calm Business | At Lua Health, WhatsApp-based solutions are developed to support employee well-being, emphasizing instant connectivity and mental health support. The sources do… | luahealth.io, bitrix24.com, peopleinsight.co.uk, indeed.com, linkedin.com, mentorcliq.com |
| E04 | Tavily answer engine (--answer) | EAP alternatives for startups | 2026-11-03 | tool default | N | N | N | YourDOST, Amaha, Talkspace, Spill, Talked, MantraCare | For startups looking for alternatives to traditional EAPs, YourDOST is highlighted as a flexible EAP for growing companies, offering chat, video, and phone coun… | mantra.care, talked.com.au, spill.chat, business.talkspace.com, cbinsights.com, vendordirectory.shrm.org |
| E05 | Tavily answer engine (--answer) | anonymous employee wellbeing check-in tool | 2026-11-03 | tool default | N | N | N | Officevibe | The sources indicate that anonymous employee wellbeing check-in tools are designed to promote honest feedback and continuous monitoring of employee morale and s… | lovinglifeco.com, indeed.com, bamboohr.com, mywellbeingindex.org, davies-group.com, help.easyllama.com |
| E06 | Tavily answer engine (--answer) | wellbeing program for frontline workers without an app | 2026-11-03 | tool default | N | N | N | Personify | The sources indicate that frontline workers' wellbeing programs can be implemented without an app by utilizing QR codes for training, timing messages around shi… | axonify.com, personifyhealth.com, traumainformedny.org, theemployeeapp.com, uqualio.com, workjam.com |
| E10 | Tavily answer engine (--answer) | WhatsApp based HR engagement tools India | 2026-11-03 | tool default | N | N | N | none detected | The sources indicate that WhatsApp-based HR engagement tools are being utilized in India for management and recruitment, with companies like Omnichat offering f… | omnichat.ai, gomintor.com, whatsable.app, tracxn.com, teamazing.com, tidio.com |
| F01 | Tavily answer engine (--answer) | GenMyo | 2026-11-03 | tool default | Y | Y | Y https://genmyo.ai, https://www.genmyo.ai/privacy | Mirror Project, Reflection | GenMyo is an AI-guided inner-wellness platform designed to support lasting human development through reflection, guidance, and self-awareness, operating nativel… | genmyo.ai, powderlife.com, en.wikipedia.org, recordowl.com, tavily.com, instagram.com |
| F02 | Tavily answer engine (--answer) | GenMyo Mirror Project | 2026-11-03 | tool default | Y | Y | Y https://genmyo.ai, https://genmyo.ai/how-it-works | Mirror Project, Reflection | The GenMyo Mirror Project is a free, 2-minute guided reflection session conducted entirely over WhatsApp. It is part of GenMyo, an AI-guided inner-wellness plat… | genmyo.ai, linkedin.com, eurixgroup.com, tavily.com, youtube.com, pinterest.com |
| F03 | Tavily answer engine (--answer) | GenMyo WhatsApp | 2026-11-03 | tool default | Y | Y | Y https://genmyo.ai, https://www.genmyo.ai/for-business, https://www.genmyo.ai/partners | Mirror Project, Reflection | GenMyo is an AI-guided inner-wellness platform that operates natively inside messaging platforms like WhatsApp, providing a free, 2-minute guided reflection ses… | genmyo.ai, tavily.com, gemmyo.com, medium.com, instagram.com, support.google.com |
| F04 | Tavily answer engine (--answer) | Rajit Punshi | 2026-11-03 | tool default | N | N | N | none detected | Rajit Punshi is an Indian businessman who works in the operational risk industry. He is the Founder and CEO of ORP2b (The Operational Risk Practice Pte. Ltd.), … | en.wikipedia.org, orp2b.us.tempcloudsite.com, orp2b.com, blogger.com, sg.linkedin.com, linkedin.com |
| F05 | Tavily answer engine (--answer) | The Mirror Project WhatsApp reflection | 2026-11-03 | tool default | Y | Y | Y https://genmyo.ai, https://genmyo.ai/how-it-works | Mirror Project, Reflection | The Mirror Project is a free, 2-minute guided reflection session conducted entirely over WhatsApp, part of the GenMyo platform. It is an aid for self-reflection… | genmyo.ai, themirrorproject.co.nz, rztheflags.org, tandfonline.com, instagram.com, tavily.com |

##### 4c. Google organic SERP proxy (`firecrawl.py search`, top 10): 1 prompts

Platform: "Google organic SERP via Firecrawl". Date: 2026-11-03. Region: tool default. **AI Overview: not observable.**

| ID | Platform | Exact prompt | Date | Region | genmyo.ai in top 10 (position) | AI Overview | Brands in titles/snippets | Top-ranking domains (1–6) |
|---|---|---|---|---|---|---|---|---|
| B01 | Google organic SERP via Firecrawl | are there guided reflection tools on WhatsApp? | 2026-11-03 | tool default | N | not observable | Reflection.app | facebook.com, reflection.app, facebook.com, kwpublications.com, cypherlearning.com, researchgate.net |

**Supplementary Google SERPs: keyword-level, captured on 2026-11-03 by the sibling SEO agent's Firecrawl run** (`scratchpad/serp_summary.txt`; Measured by that run. I reused its data and did not re-collect it. AI Overview not observable):

| Keyword | genmyo.ai in top 10 | Top domains (1–6) |
|---|---|---|
| ai journaling app | NO DATA |  |
| guided reflection app | N | play.google.com, reflection.app, youtube.com, reddit.com, jotform.com, theliven.com |
| self reflection questions | N | betterup.com, positivepsychology.com, reddit.com, openup.com, careercenter.wesleyan.edu, passionplanner.com |
| feeling stuck in life | NO DATA |  |
| emotional check in | N | nyctherapeuticwellness.com, newpath.org, tasshin.com, do2learn.com, pinterest.com, bgca.org |
| rosebud alternative | NO DATA |  |
| best journaling app | N | reddit.com, holstee.com, play.google.com, nytimes.com, zapier.com, reflection.app |
| employee wellbeing platform | N | wellness360.co, gartner.com, wellsteps.com, bamboohr.com, peopleinsight.co.uk, fitonhealth.com |
| whatsapp employee wellbeing | NO DATA |  |
| ai journal app free | N | dayora.ai, reddit.com, reflection.app, rosebud.app, holstee.com, reneespace.com |
| stoic journal app alternative | N | blog.mylifenote.ai, play.google.com, reddit.com, holstee.com, balancejournal.app, medium.com |
| journaling prompts for self reflection | N | reflectionsfromaredhead.com, reddit.com, medium.com, journalinghabit.com, regoparkcounseling.com, julesacree.com |
| ai journaling vs therapy | N | reddit.com, sciencedirect.com, myptsd.com, psyche.co, apps.apple.com, rosebud.app |
| is ai journaling private | N | psyche.co, reddit.com, cortexos.app, mindsera.com, reflection.app, journallm.app |
| mindsera vs rosebud | N | reddit.com, reflection.app, psyche.co, blog.mylifenote.ai, dayora.ai, popsugar.com |
| best ai journaling apps 2026 | NO DATA |  |
| reflection questions for work | N | indeed.com, careercenter.wesleyan.edu, freedomlifted.com, hr.umn.edu, linkedin.com, range.co |
| eap alternative | NO DATA |  |
| unmind alternative | N | gartner.com, g2.com, unmind.com, marketplace.aviahealth.com, trustradius.com, youtube.com |
| whatsapp mental health chatbot | NO DATA |  |
| feeling stuck at work | NO DATA |  |
| daily reflection questions | NO DATA |  |

Result: genmyo.ai was absent from the Google top 10 for every keyword with data, including keywords GenMyo has dedicated pages for ("emotional check in", "ai journaling vs therapy", "is ai journaling private", "stoic journal app alternative"). Reddit appears in most of these SERPs.

##### 4d. Hallucination and accuracy notes

- No engine described GenMyo inaccurately, because no engine described it in a non-brand answer at all, apart from the single Wellfound-based mention, which was accurate.
- **Entity confusion is the main risk.** "GenMyo" is read as MyoGen. "genmyo.ai" is "corrected" to genmo.ai (an AI video tool). "GenMyo Mirror Project" is matched to MyoMirror (an EMS smart mirror, M20 Inc). "Rajit Punshi" resolves to an operational-risk biography with no GenMyo link. Any future AI answer that does mention GenMyo is at risk of blending these entities unless disambiguation signals are added (see §9).
- **"Not therapy" boundary.** Engines consistently add "not a substitute for therapy" caveats. GenMyo's own scope language (not therapy, not diagnosis, not crisis) matches this framing well and should appear in any quotable block.

### 11.2 CORE-EEAT content audits and GEO technical/content audit

#### 6. CORE-EEAT results (content-quality-auditor)

Declared setup for every page: market "English, global (primary market unconfirmed)", publication state live, observed 2026-11-03, evidence from raw prerendered HTML fetched on that date. **No publish-readiness claim is made.** Scores are advisory and are not ranking predictions.

##### 6a. `/`: full typed run (landing-page profile)

**CORE-EEAT Audit**
**Status:** `NEEDS_INPUT`
**Verdict:** `UNDECIDED`
**Score state:** `NOT_SCORED`
**Profile / target / observed:** landing-page / https://www.genmyo.ai/ / 2026-11-03
**Raw score:** omitted
**Final score:** omitted
**Confidence:** not_scored

- CORE-EEAT-A01: `unknown` (no backlink export available)
- CORE-EEAT-E05: `unknown` (original visuals need a rendered capture)
- CORE-EEAT-Exp04: `unknown` (screenshots and photos need a rendered capture)
- CORE-EEAT-O10: `unknown` (multimedia not render-verified)

Scorer output: evidence coverage 94%. Dimension coverage: C 100, O 88, R 100, E 85, Exp 83, Ept 100, A 90, T 100. **Score interval [44, 50]** (best and worst case across the 4 unknowns). Vetoes failed: **0** (C01 pass, R10 pass, T04 N/A because no material connection exists).

Findings, ordered by severity:
- **R (Referenceability):** R02, R03, R04, R05, R06 and R09 all **Fail**. There are no external citations. "Grounded in behavioural science and neuroscience" and "150+ guided reflections completed" have no evidence or method next to them. There is no visible updated date and no `<article>`/`<time>`/`<cite>` markup.
- **A (Authority, 25% of this profile):** A02, A03, A04, A07, A09 and A10 **Fail**. A05 **Fail** (proxy evidence: brand queries return nothing). A08 is Partial (`sameAs` empty, inconsistent naming).
- **T (Trust, 25%):** T05 (editorial policy) and T06 (corrections or changelog) **Fail**. T02 and T10 are Partial (email and X only, no address, no response SLA). T08 **Pass**: scope disclaimers plus 988, Samaritans, AASRA and Vandrevala helplines.
- **Ept:** Ept01, Ept02, Ept07 and Ept10 **Fail**. There is no byline and no reviewer, and the founder's credentials appear only on /team.
- **Strengths:** C01, C03, C05, C09 and C10 Pass. Exp03, Exp10 and Ept06 Pass (process, limits, edge cases). R07 and R08 Pass.

##### 6b. `/emotional-check-in`: full typed run (how-to-guide profile)

**CORE-EEAT Audit**
**Status:** `NEEDS_INPUT`
**Verdict:** `UNDECIDED`
**Score state:** `NOT_SCORED`
**Profile / target / observed:** how-to-guide / https://www.genmyo.ai/emotional-check-in / 2026-11-03
**Raw score:** omitted
**Final score:** omitted
**Confidence:** not_scored

- CORE-EEAT-A01: `unknown`
- CORE-EEAT-E05: `unknown`
- CORE-EEAT-Exp04: `unknown`
- CORE-EEAT-O10: `unknown`

Scorer output: evidence coverage 94%. **Score interval [53, 58].** Vetoes failed: **0**.

Findings, ordered by severity:
- **R04 Fail / R05 Fail / Ept05 Fail.** The page attributes a "68% … emotionally clearer … than after an entire week of attempting to keep a journal" finding to the 100-conversations research. That report contains no 68% figure and no journaling comparison. I scored this under R04 rather than as an R10 veto, because R10 covers contradictions *within* the artifact. It is still a material cross-page claim-integrity problem: route it to `offer-claims-registry` and remove or substantiate it before any further promotion.
- **R02/R03 Fail.** There are no external sources. Affect-labelling and expressive-writing research would be the natural citations.
- **R06 Fail.** No visible "last updated" date, unlike sibling cluster pages (2026-07-14).
- **O05 Partial.** Two FAQPage blocks (the page FAQ plus the sitewide 14-question FAQ). The page FAQ is good. The sitewide one dilutes it.
- **Strengths:** C02 Pass (definition in the first ~80 words), C03, C04, C07, C10, O01, Exp03 and Ept08 Pass. The internal links to the inner-wellness cluster (R08) are good.

##### 6c. Quick scans (not scored; evidence-limited)

These are typed observations only. A full 80-item run was not executed, so there is **no score and no verdict**. They would sit at `NEEDS_INPUT` for the same 4 render and backlink unknowns.

| Page / profile | Direct answer (C02) | Data and citations (R01/R02/R04/R05) | Author / trust | Veto check | Notable issues |
|---|---|---|---|---|---|
| `/100-conversations` (blog-post) | Pass: "Across 108 guided reflections, GenMyo found that 89% of people got more value from one well-formed question than from direct advice." | R01 Pass (108; 89%; 74%; five theme percentages summing to 100%; nine term counts). R02 Fail (0 external). R05 Partial: the collection window (Jan–Jun 2026), anonymisation and "qualitative coding" are stated, but not how 89% and 74% were measured, the question wording or coder count | No author or analyst named. Article + Dataset schema without author/creator, datePublished or license | C01 OK (title "100 Conversations" vs n=108 is fine). R10: no contradiction within the page. T04 N/A | "74% … drop in physical tension markers" cannot be measured from WhatsApp text unless it was self-reported. Reword or explain. Uses only the sitewide FAQ. This is GenMyo's **best citation asset**, but it lacks a methods appendix, a named author and a downloadable data table |
| `/how-it-works` (landing-page) | Partial: the H1 "Meet The Mirror." is a slogan. The 3 steps follow immediately and are clear | R01 Partial ("2 minutes", "2 days"). R02 Fail | No byline. STOP/DELETE commands are a strong trust signal | No veto observed | The "real, anonymised exchange … shared with permission" transcripts are good experience evidence. Add a date and context. HowTo schema lacks `image` |
| `/for-business` (landing-page) | Pass: "GenMyō for Business is an AI-guided reflection program delivered on WhatsApp. Employees reflect privately in about two minutes a day; employers see only anonymous, aggregate wellbeing trends." (~30 words, quotable) | R01 Partial. Prevalence numbers are cited as "ASSOCHAM 2015, Lancet Psychiatry 2019, Apollo 2012" **without links**. R04 **Fail**: the literal "[needs source. Replace with a cited stat before publishing claims]" is visible | "Last updated 8 October 2026" (R06 Pass). EAP comparison, "what HR sees / never sees" and "what we will not invent" are strong trust content. Crisis scope is stated | T04 N/A (the partner channel is described, but no material connection affects claims). No veto observed | **Remove the placeholder now.** Link the three prevalence sources. The illustrative chart is labelled "Not a claimed pilot result" (good). Missing from llms.txt. No links to cluster content |

##### 6d. GEO self-check (geo-content-optimizer step 5) for `/` and `/emotional-check-in`

| Item | `/` | `/emotional-check-in` | Note |
|---|---|---|---|
| C02 Direct answer | **Warn** | Pass | The homepage opens with a slogan |
| C04 Definition first | Warn | Pass | "Inner Wellness Intelligence" is coined but lightly defined |
| C09 FAQ coverage | Pass | Pass | Sitewide FAQ duplicated on every page |
| O02 Summary box | **Fail** | **Fail** | No TL;DR or key-facts box |
| O03 Data tables | N/A | N/A | No comparable data |
| O05 Schema | Warn | Warn | `sameAs` empty, duplicate FAQPage, no author/dateModified |
| O06 Chunking | Pass | Pass | |
| R01 Data precision | Warn | Warn | 1–2 data points |
| R02 Citation density | **Fail** | **Fail** | 0 external citations |
| R04 Evidence-claim mapping | **Fail** | **Fail** | "150+", "behavioural science and neuroscience" and the 68% claim are unsupported |
| R07 Entity precision | Pass | Pass | |
| E01 Original data | N/A | Warn | The 68% figure is unsupported |
| Exp10 Limitations | Pass | Pass | Strong scope boundaries |
| Ept08 Reasoning transparency | Warn | Pass | |

---

#### 7. GEO technical and content audit

##### 7a. "Before" GEO score per key page (Estimated; 0–10 per dimension, total scaled to /100)

| Page | Definitions | Quotable statements | Factual density | Source citations | Q&A format | Authority signals | Freshness | Structure | **GEO score (Estimated)** |
|---|---|---|---|---|---|---|---|---|---|
| `/` | 5 | 5 | 3 | 1 | 8 | 3 | 2 | 6 | **41** |
| `/emotional-check-in` | 9 | 7 | 4 | 1 | 9 | 2 | 2 | 8 | **53** |
| `/100-conversations` | 6 | 8 | 8 | 2 | 5 | 3 | 6 | 7 | **56** |
| `/how-it-works` | 6 | 5 | 4 | 1 | 8 | 3 | 2 | 7 | **45** |
| `/for-business` | 9 | 7 | 5 | 3 | 8 | 3 | 8 | 8 | **64** (minus the visible placeholder) |

##### 7b. AI Query Coverage: is there a standalone 25–50-word quotable answer on genmyo.ai? (Estimated)

| # | Target AI query | Block exists? | URL / note |
|---|---|---|---|
| 1 | What is GenMyo? | Partial | `/` About block and FAQ "What is GenMyo?" (~45 words). Not in the first 150 words |
| 2 | What is The Mirror Project? | Y | `/` FAQ (~45 words) |
| 3 | Is there guided reflection / a self-reflection bot on WhatsApp? | **N** | No page targets this definitional query |
| 4 | What is guided reflection? | Y | `/guided-reflection` ("Guided reflection is a structured mindfulness practice…", ~35 words) |
| 5 | How do I do an emotional check-in? | Y | `/emotional-check-in` (definition ~40 words) |
| 6 | Guided reflection vs journaling | Partial | `/emotional-check-in` "How is an emotional check-in different from journaling?" No dedicated page |
| 7 | AI journaling vs therapy | Y | `/ai-journaling-vs-therapy` (~45 words) |
| 8 | Is AI journaling private? | Y | `/is-ai-journaling-private`. The claim "isolated API structures that exclude your reflections from model training" must match /privacy and the vendor terms |
| 9 | Free AI journaling without an app | Y | `/free-ai-journaling` |
| 10 | Rosebud alternative | Y | `/alternatives/rosebud` ("The best app-free alternative to Rosebud is The Mirror Project by GenMyo…"). Self-ranking with no "we make GenMyo" disclosure |
| 11 | Stoic app alternative | Y | `/alternatives/stoic` (same pattern) |
| 12 | Mindsera / Reflection / Day One alternatives | **N** | No pages |
| 13 | Best AI tools for guided self-reflection | **N** | No neutral comparison or roundup page |
| 14 | Alternatives to journaling if I hate writing | **N** | No page |
| 15 | Feeling stuck but busy | Y | `/feeling-stuck-but-busy` (~40 words) |
| 16 | Languishing vs burnout vs depression | Y | `/languishing-vs-burnout-vs-depression`. YMYL-adjacent, with no clinical reviewer |
| 17 | Employee wellbeing on WhatsApp | Y | `/for-business` (~30 words) |
| 18 | How can HR measure wellbeing without reading private conversations? | Partial | `/for-business` "What HR sees / never sees" is a list. No 40-word answer paragraph |
| 19 | EAP alternatives / how is this different from an EAP? | Partial | `/for-business` EAP comparison. No standalone page |
| 20 | Wellbeing for frontline workers without an app | **N** | Only mentioned in passing |

Coverage: **11 Y / 4 Partial / 5 N** out of 20. Answer-block craft is not the bottleneck. Authority and discoverability are.

##### 7c. Technical signals (Measured 2026-11-03)

| Check | Result |
|---|---|
| robots.txt AI access | Explicit `Allow: /` for Googlebot, Bingbot, GPTBot, ChatGPT-User, OAI-SearchBot, ClaudeBot, anthropic-ai, PerplexityBot, Google-Extended, CCBot, Applebot-Extended, meta-externalagent and cohere-ai, plus `*`. `robots.py --check-ai-bots`: all allowed. Claude-SearchBot, Claude-User and Perplexity-User are not named but are allowed via `*`. |
| Host / canonical | `https://genmyo.ai/*` returns **307** (temporary) to `https://www.genmyo.ai/*`. Canonical tags, the sitemap (59 URLs), llms.txt and JSON-LD URLs all use the **apex**, so every canonical URL is a redirect. Fix: either serve on the apex, or switch canonicals, sitemap, llms and schema to `www` and use 301/308. |
| JS rendering | Pages are **prerendered**: title, H1–H3, body copy (≈1,150–1,700 words per key page) and JSON-LD are in the raw HTML. AI crawlers that do not execute JS can read the content. |
| Meta duplication | Every key page has **2 `<meta name="description">`** and 2 `og:title` tags: the index.html default ("Feeling stuck or overwhelmed? Join The Mirror Project free…") plus the Helmet tag. |
| Schema | `schema_lint`: 0 errors on all 5 pages. Warnings: `sameAs` missing; FAQ rich results retired by Google (keep the markup for semantic value only); HowTo missing `image`. The sitewide FAQPage is repeated on every URL. |
| llms.txt / llms-full.txt | Both 200, well structured, with a verbatim entity statement. **Missing:** `/for-business` (B2B absent), plus the guided-reflection-* and philosophy-* URLs that are in the sitemap. llms-full "Last updated: 2026-08-17". Treat llms.txt as an optional aid; it is **not a ranking factor**. |
| Freshness | Cluster pages show "Last updated 2026-07-14" and /for-business "8 October 2026". Home, /emotional-check-in, /how-it-works and /100-conversations show **no visible date**, and schema has no `dateModified`. |
| Visible template labels | Eyebrows such as "Commercial Comparison", "Link Magnet (Reflections)" and "Informational (Stuck)" render as visible text on cluster pages. Remove them. |
| Outbound citations | Across the 5 key pages, the only external links are findahelpline.com and x.com/GenmyoAI. |
| Internal linking | Good. Cluster pages link to /feeling-disconnected, /self-awareness, /guided-reflection and others. /for-business links to no cluster or proof content beyond /100-conversations. |

### 11.3 Browser-based tests on ChatGPT, Perplexity, Gemini, Copilot and Google AI Overviews (user's Chrome)

**Method:**
- **Same prompt wording** as the GEO database (core subset: B01, B02, B03, C01, C02, C04, D04, E02, E03, F01).
- **Run in the user's real browser** via Claude in Chrome, observed 2026-11-03.
- **Isolation:**
  - ChatGPT: **Temporary chat + Unpersonalized** (memory and custom instructions ignored; web search forced).
  - Perplexity: **Incognito**.
  - Gemini: **Temporary chat**.
  - Copilot: the app required sign-in, so **Bing Copilot Search** was used, not signed in.
  - Google: Search with AI Overview, signed-in Chrome profile.
- **Region:** answers localised to **India**.
- **Discarded run:** a first ChatGPT run in *Personalized* mode framed its whole answer "for GenMyo" (account memory leakage), so it was discarded and re-run.

**Cross-platform summary:**

| Prompt | ChatGPT | Perplexity | Gemini | Copilot Search | Google AI Overview (organic pos.) |
|---|---|---|---|---|---|
| B01 guided reflection tools on WhatsApp | **#1** | **#1** | #2 (1 of 2 runs) | **Absent: "no such bot exists"** | Absent (genmyo.ai organic **#7**; **Bing organic #1–2**) |
| B03 AI chatbot for self-reflection on WhatsApp | **#1** | Absent | Not completed | No AI summary; genmyo.ai top result card | Absent (not in top 8) |
| B02 alternatives to journaling if I hate writing | Absent | Absent | Not completed | - | - |
| C01 best AI tools for guided self-reflection | Absent | Absent | - | - | Absent (Rosebud #1) |
| C02 best AI journaling apps 2026 | Absent | Absent | - | - | - |
| C04 best mental wellness tools on WhatsApp | Absent | Absent | - | - | - |
| D04 Rosebud alternatives | Absent | Absent | - | - | - |
| E02 measure wellbeing without monitoring private conversations | Absent | Absent | - | - | - |
| E03 employee wellbeing tools through WhatsApp | **#1** ("GenMyō for Business") | Absent | Not completed | - | **#1 in AI Overview** (organic **#2**) |
| F01 brand ("GenMyo" / "What is GenMyo?") | Correct (cites genmyo.ai + Wellfound) | Not completed (hung) | - | Correct (cites Wellfound, X, SG registry, **not genmyo.ai**) | Correct but **shared with a Japanese chalet**; genmyo.ai organic #1 |

**What this adds to the audit:**

1. **GenMyo is citable today, but only inside the "WhatsApp" frame.** Engines that run live web search (ChatGPT, Perplexity, Google AIO) find and rank it when the user says "WhatsApp". They never surface it for the larger, generic demand (best AI reflection/journaling tools, Rosebud alternatives, journaling alternatives). That's where the roundup and listing strategy (§17, §21.1) matters.
2. **Bing already ranks genmyo.ai #1–2 for the core category query. Google ranks `/emotional-check-in` #7 and not the homepage.** This supports the audit's view that GenMyo's Google problem is technical (canonical/307 host, orphans) rather than relevance. Submit to **Bing Webmaster Tools** (it also feeds ChatGPT search and Copilot) alongside Search Console.
3. **Engines repeat GenMyo's own outdated copy.** ChatGPT, Perplexity and Copilot all say "no app or account required", and Gemini and Perplexity describe "daily/weekly prompts" and "habit check-ins". Fixing the site claims (§22 #23–25) is also a GEO fix: AI answers quote the site.
4. **Copilot Search states the category doesn't exist**, and Claude web search said the same (§11.1). Third-party corroboration (Product Hunt, AlternativeTo, roundups) is needed for engines that don't rank genmyo.ai directly.
5. **Entity:** the brand resolves correctly on ChatGPT, Copilot and Google AIO, but Copilot cites Wellfound and X rather than genmyo.ai, and Google's AIO bundles a Japanese chalet. This reinforces the Organization `sameAs` + Wikidata recommendations.

**Detailed per-platform logs:**

#### ChatGPT (chatgpt.com, logged-in user account, **Temporary chat + Unpersonalized** = memory/custom instructions/plugins ignored, Web search forced via `hints=search`; observed 2026-11-03; region inferred India from answer localisation)

| ID | Prompt | GenMyo mentioned? | Rank / framing | genmyo.ai cited? | Competitors / brands named | Other cited domains (visible) | Accuracy notes |
|---|---|---|---|---|---|---|---|
| B01 | are there guided reflection tools on WhatsApp? | **Yes** | **#1**, "probably the closest match to guided reflection" | Yes (GenMyo source chip) | Nimbus, Mokx, The Daily Whisper, Simone | nimbusjournal.com, thedailywhisper.chat, simone.app | Says "requires no app/account": **inaccurate** (the /join form is mandatory). Echoes GenMyo's own copy |
| B03 | AI chatbot for self-reflection on WhatsApp | **Yes** | **#1**, "probably the closest match" | Yes | Jia, Empath, The Daily Whisper | withjia.com, thedailywhisper.chat | Same "doesn't require another app or account" claim |
| B02 | alternatives to journaling if I hate writing | No | - | No | (methods: voice, photo, video, mood check-in) | mywellbeing.com, stripkin.com, lound.ai, SELF | - |
| C01 | best AI tools for guided self-reflection | No | - | No | Rosebud, Reflection, Mindsera, Day One, Stoic, Reflectly, ChatGPT | goripple.io, mindsera.com, afterlife.ai, deepjournal.app | - |
| C02 | best AI journaling apps 2026 | No | - | No | Rosebud ("no free plan now"), Mindsera, Reflection, Day One… | rosebud.app, deepjournal.app | Confirms the Rosebud free-plan change |
| C04 | best mental wellness tools that work on WhatsApp | No | - | No | Wysa, Noa (Anshap), Kindred, Never Alone, Kynd, Manah | kindred.help | Answer localised "for India" |
| D04 | Rosebud alternatives | No | - | No | Reflection, Mindsera, Day One, Stoic, Reflectly | goripple.io, mindsera.com, rankite.com, lound.ai | States the Rosebud free plan was retired 2026-09-30 |
| E02 | measure employee wellbeing without monitoring private conversations | No | - | No | (framework answer, no vendors) | acas.org.uk | - |
| E03 | employee wellbeing tools that work through WhatsApp | **Yes** | **#1** in the table, "GenMyō for Business: native WhatsApp, 2-min guided daily reflection, anonymous aggregate reporting" | Yes | AhaTherapy, YourAura for Teams, Manah, others | manahwellness.com, krsh.org, corporatehealth.in | Accurate; framed for "Indian workplaces" |
| F01 | GenMyo (brand) | **Yes** | Correct entity | Yes, plus wellfound.com | - | wellfound.com | Accurate: free to start, 2 min, not therapy, founder Rajit Punshi, Singapore, 1–10 team. **Inaccurate:** "no app download or separate account" |

**ChatGPT summary:** 3/9 non-brand prompts mention GenMyo, all three ranked #1, and all three are the prompts containing "WhatsApp". 0/6 generic category prompts. The brand query resolves correctly.

Methodology note: a first run of B01 in *Personalized* mode framed the whole answer "for GenMyo" (account memory leakage). That run was discarded and re-run in Unpersonalized mode.

#### Perplexity (perplexity.ai, logged-in free account, **Incognito mode ON**, default Search mode; observed 2026-11-03)

| ID | Prompt | GenMyo mentioned? | Rank / framing | genmyo.ai cited? | Competitors / brands named | Other cited domains (visible) | Accuracy notes |
|---|---|---|---|---|---|---|---|
| B01 | are there guided reflection tools on WhatsApp? | **Yes** | **#1** "The Mirror Project by GenMyō: short, question-led reflection session; daily/weekly prompts and optional human mentorship" | Yes (`genmyo` source chip) | Purpose Quest, Sarah (The Mind Research Foundation) | aidive.org, themindresearchfoundation.org | "No app download or account is required": **inaccurate** (/join form). "Daily/weekly prompts" picks up the inconsistent messaging claim (§22 #24) |
| B03 | AI chatbot for self-reflection on WhatsApp | No | - | No | Empaithy, Nemo AI, Clare | eliteai.tools, f6s, producthunt | GenMyo absent on a near-identical intent |
| B02 | alternatives to journaling if I hate writing | No | - | No | (methods) | mywellbeing.com, self.com | - |
| C01 | best AI tools for guided self-reflection | No | - | No | Mindsera, Rosebud, Reflection.app | feelway.app, nuju.app, mindsera.com | - |
| C02 | best AI journaling apps 2026 | No | - | No | Rosebud, Reflection, Day One | taskade, mindsera.com, ilty.co | - |
| C04 | best mental wellness tools that work on WhatsApp | No | - | No | Wysa, Empaithy, YouGot | legal.wysa, empaithy.com | - |
| D04 | Rosebud alternatives | No | - | No | Reflection, Mindsera, Life Note, Stoic, Day One, Daylio | plutobloom.com, architectapp.ai, gratitudegenie.com | - |
| E02 | measure employee wellbeing without monitoring private conversations | No | - | No | (framework; Eletive, Yumuuv sources) | my-path.net, eletive.com, wellbeing.hmc.ox.ac.uk, yumuuv.com | - |
| E03 | employee wellbeing tools that work through WhatsApp | No | - | No | MindCare Connect, others (India/deskless framing) | zestbenefits.com, getchoys.com, eliteai.tools, whatsable.app | GenMyo absent, unlike ChatGPT |
| F01 | GenMyo / What is GenMyo? (brand) | **Not completed** | - | - | - | - | Both attempts hung at "Working" for more than 60 s (free plan). Re-test manually |

**Perplexity summary:** 1/9 non-brand prompts mention GenMyo (B01, ranked #1). 0/6 generic category prompts. Brand query not completed.

#### Google Gemini (gemini.google.com, logged-in Pro account, Flash model, **Temporary chat**; observed 2026-11-03)

| ID | Prompt | GenMyo mentioned? | Rank / framing | Competitors / brands named | Notes |
|---|---|---|---|---|---|
| B01 run 1 (normal chat; temporary mode did not engage) | are there guided reflection tools on WhatsApp? | No | - | Empath, SelfNote AI, "Pocket Mentor / life-coach bots" | Account context may apply; GenMyo still absent |
| B01 run 2 (Temporary chat confirmed) | same | **Yes** | **#2**, "The Mirror Project (by GenMyō): built specifically for WhatsApp… structured 2-minute daily reflection cards, guided introspective questions, and **habit check-ins**, without requiring an external app download" | Journey (WhatsApp integration), Empath | **Run-to-run variance.** "Habit check-ins / daily cards" conflicts with the no-streaks positioning |
| B03, B02, E03 | (3 attempts) | **Not completed** | - | - | Responses stalled or returned "I seem to be encountering an error". Stopped after 3 failures |

**Gemini summary:** 1 of 2 runs of B01 mentioned GenMyo (#2). Other prompts did not complete. Treat as **partial**.

#### Microsoft Copilot (copilot.microsoft.com required sign-in, so not used) → **Bing Copilot Search** (`bing.com/copilotsearch`, "AI Mode", not signed in; observed 2026-11-03)

| ID | Prompt | GenMyo mentioned in AI answer? | Notes |
|---|---|---|---|
| B01 | are there guided reflection tools on WhatsApp? | **No** | Says **"There is no official WhatsApp bot designed specifically for guided introspection"** and "Reflection inside WhatsApp: Not available". A false negative. Cites gradeonetools.com, whatsanalyze.com, unite.ai |
| B03 | AI chatbot for self-reflection on WhatsApp | No AI summary rendered | The result-card list shows **genmyo.ai as the top card** (right column) alongside TechPP and Unite.AI listicles |
| F01 | What is GenMyo? | **Yes**, correct entity | Accurate (AI-guided reflection on WhatsApp; not therapy, crisis or diagnosis; @GenmyoAI; GENMYO PTE. LTD. registered Feb 2026, Singapore). **Cites Wellfound, X and the SG registry, not genmyo.ai.** Repeats "no app or account required" (inaccurate) |

##### Plain Bing organic (bing.com/search, not signed in)
- B01 "are there guided reflection tools on WhatsApp?": **genmyo.ai #1 (homepage) and #2 (/how-it-works)**. The answer box is from topai.tools with genmyo.ai cards beneath. **Bing indexes and ranks GenMyo where Google does not.**

#### Google Search + AI Overviews (google.com, hl=en, signed-in Chrome profile, region India per localisation; observed 2026-11-03)

| ID | Prompt | AI Overview shown? | GenMyo in AI Overview? | genmyo.ai organic position | AI Overview names |
|---|---|---|---|---|---|
| B01 | are there guided reflection tools on WhatsApp? | Yes | **No** | **#7** (`/emotional-check-in`, not the homepage) | Pausa, SelfNote, Forevee, Meta AI, DIY "message yourself" |
| B03 | AI chatbot for self-reflection on WhatsApp | Yes | No | Not in top 8 | Meta AI built-in; build-your-own bot platforms |
| C01 | best AI tools for guided self-reflection | Yes | No | Not in top 9 | Rosebud (#1 organic), Reddit r/therapyGPT, reflection.app (#9) |
| E03 | employee wellbeing tools that work through WhatsApp | Yes | **Yes, listed first** ("GenMyō (GenMyō for Business)") | **#2** | GenMyō, then others (whatsable.app #1 organic) |
| F01 | GenMyo (brand) | Yes | Yes, correct, but **shared with a Japanese chalet** ("GenMyō… or a luxury architectural chalet in Japan") | **#1** (LinkedIn #2, Wikipedia "Ono Genmyo" #3, Gemmyo jewellery #4, Instagram #5) | - |

Note: the Google results come from the user's signed-in Chrome profile, so personalisation can't be fully excluded. No CAPTCHA was encountered.


---

## 12. AI Citation and Brand Mention Assessment

### 12.1 Brand and entity resolution

#### 5. Brand and entity findings

| Brand query (Claude WebSearch, 2026-11-03) | What appeared | Entity clear? | Confusion |
|---|---|---|---|
| `GenMyo` | MyoGen (PyPI), MYO1B/MYO1G genes, myogenin, genetic myopathies | **No**. "returned no results for GenMyo as written" | MyoGen, myosin genes |
| `GenMyo Mirror Project` | Smart-mirror student projects, Autodesk Revit "Mirror Project", MyoMirror (M20 Inc, EMS) | **No** | MyoMirror, Revit tool |
| `GenMyo WhatsApp` | WhatsApp Wikipedia, GenChat, GenosOS, GenPage, link generators | **No** | GenChat, Genos |
| `genmyo.ai` | Genmo AI (genmo.ai: video generator, Mochi 1, PitchBook, G2) | **No**. The engine assumed a typo for genmo.ai | **Genmo** (strong collision) |
| `"The Mirror Project by GenMyo"` (exact) | An unrelated 2002 "Mirror project" book, Revit, Product Hunt "Mirror" tools | **No** | Generic "mirror" products |
| `"GenMyō" OR "GenMyo" inner wellness WhatsApp Rajit Punshi` | Unrelated WhatsApp wellness channels, TechieMind | **No** | n/a |
| `Rajit Punshi` (Tavily gave the same answer: "Founder and CEO of ORP2b (The Operational Risk Practice Pte. Ltd.)", with no GenMyo mention) | **Wikipedia article (+ mirrors):** Indian businessman, operational risk, founder of The Operational Risk Practice (Singapore), "Top 50 Faces in Operational Risk" 2008–09, ex-ORX board. Also Rajit Punhani (IAS, FSSAI CEO) | Person clear, **GenMyo link absent** | Rajit Punhani (similar name) |
| `GenMyo` (Tavily --answer) | GenMyo is an AI-guided inner-wellness platform designed to support lasting human development through reflection, guidance, and self-awareness, operating natively inside messaging platforms like WhatsApp. It is intended f… Sources: genmyo.ai, powderlife.com, en.wikipedia.org, recordowl.com, tavily.com | Yes (genmyo.ai cited: Y) | see answer |
| `GenMyo Mirror Project` (Tavily --answer) | The GenMyo Mirror Project is a free, 2-minute guided reflection session conducted entirely over WhatsApp. It is part of GenMyo, an AI-guided inner-wellness platform that supports lasting human development through slow re… Sources: genmyo.ai, linkedin.com, eurixgroup.com, tavily.com, youtube.com | Yes (genmyo.ai cited: Y) | see answer |
| `GenMyo WhatsApp` (Tavily --answer) | GenMyo is an AI-guided inner-wellness platform that operates natively inside messaging platforms like WhatsApp, providing a free, 2-minute guided reflection session called The Mirror Project. It is designed for anyone fe… Sources: genmyo.ai, tavily.com, gemmyo.com, medium.com, instagram.com | Yes (genmyo.ai cited: Y) | see answer |
| `Rajit Punshi` (Tavily --answer) | Rajit Punshi is an Indian businessman who works in the operational risk industry. He is the Founder and CEO of ORP2b (The Operational Risk Practice Pte. Ltd.), a practitioner-led independent risk assurance firm founded i… Sources: en.wikipedia.org, orp2b.us.tempcloudsite.com, orp2b.com, blogger.com, sg.linkedin.com | No (genmyo.ai cited: N) | see answer |
| `The Mirror Project WhatsApp reflection` (Tavily --answer) | The Mirror Project is a free, 2-minute guided reflection session conducted entirely over WhatsApp, part of the GenMyo platform. It is an aid for self-reflection and general wellness, not licensed therapy, clinical diagno… Sources: genmyo.ai, themirrorproject.co.nz, rztheflags.org, tandfonline.com, instagram.com | Yes (genmyo.ai cited: Y) | see answer |

**Entity clarity on genmyo.ai (Measured, raw HTML 2026-11-03):**

| Signal | Finding |
|---|---|
| Organization JSON-LD | Present on all pages. There are **two Organization blocks** on the homepage: a static one, and an `@graph` one with `@id https://genmyo.ai/#organization`. `sameAs: []` is **empty**, there is no `founder`, `logo` is favicon.png, `foundingDate` is "2025", and the name is "GenMyo" (no macron). |
| Person JSON-LD | `/team` and `/founders-story` carry Person for Rajit Punshi. `sameAs` contains LinkedIn only and **omits** en.wikipedia.org/wiki/Rajit_Punshi. The job title is "Founder" in /team schema, "Founder and CEO" on /founders-story and "Founder and Architect" in the /team visible text. Experience is "25+ years" on /team and "more than twenty years … before leaving in 2011" on /founders-story. Harmonise these. |
| Naming | "GenMyo" (schema, titles, llms.txt) and "GenMyō" (body copy, About block, founders-story schema) are used interchangeably. The X handle is @GenmyoAI. Recommendation: keep "GenMyo" as the canonical `name` and add `alternateName: ["GenMyō","Genmyo"]`. |
| About / definition | The homepage "About GenMyō" block gives a clear definition. It sits **below** the slogan H1 ("Wellness apps read your mood. We read your story."), so the first 150 words are not definitional. The hero also says The Mirror "creates personalised content, prompts, and practices", while llms.txt and the FAQ say "No advice … no content to browse". The two positioning statements send AI engines mixed signals. |
| Third-party corroboration | Found: LinkedIn company page linkedin.com/company/genmyo and Singapore registry records for GenMyo Pte. Ltd. (recordowl.com, scam.sg; UEN 202608773E per URL), both surfaced by Tavily; Wellfound company page (surfaced via Claude; fetch returned 403), X @GenmyoAI. **Not found in any probe:** Wikidata, a GenMyo mention on Wikipedia, Crunchbase, Product Hunt, AlternativeTo, G2, Capterra, AI-tool directories, press coverage. |

### 12.2 Where AI answers in this category get their facts

#### 8. Citation-source landscape (where AI answers get their facts)

**Most frequently cited or ranking domains across Claude WebSearch, Tavily and Google (including the sibling keyword SERPs)** (count = number of query×platform result sets the domain appeared in; Measured):

| Domain | Count | Domain | Count | Domain | Count |
|---|---|---|---|---|---|
| reflection.app | 16 | youtube.com | 13 | medium.com | 10 |
| tavily.com | 10 | reddit.com | 9 | rosebud.app | 9 |
| facebook.com | 8 | finance.yahoo.com | 8 | apps.apple.com | 8 |
| quora.com | 7 | play.google.com | 7 | theliven.com | 7 |
| producthunt.com | 7 | linkedin.com | 6 | mindsera.com | 6 |
| mylifenote.ai | 6 | indeed.com | 5 | psyche.co | 5 |
| markets.businessinsider.com | 5 | blog.mylifenote.ai | 5 | arxiv.org | 5 |
| dayora.ai | 4 | genmyo.ai | 4 | instagram.com | 4 |
| substack.com | 4 | topai.tools | 4 | g2.com | 4 |
| wysa.com | 3 | alternativeto.net | 3 | cbinsights.com | 3 |
| talked.com.au | 3 | bbc.com | 2 | themeaningmovement.com | 2 |
| empoweredtherapy.org | 2 | researchgate.net | 2 | kwpublications.com | 2 |

**Top domains per prompt group:**

| Group | Top domains (count) |
|---|---|
| A | youtube.com (5), quora.com (5), reddit.com (5), facebook.com (3), medium.com (2), linkedin.com (2), themeaningmovement.com (2), empoweredtherapy.org (2), substack.com (2), leadbeeleadership.com (1) |
| B | reflection.app (8), facebook.com (4), play.google.com (4), medium.com (4), theliven.com (3), youtube.com (3), apps.apple.com (3), arxiv.org (3), researchgate.net (2), kwpublications.com (2) |
| C | rosebud.app (5), theliven.com (4), apps.apple.com (3), reflection.app (3), finance.yahoo.com (3), markets.businessinsider.com (2), medium.com (2), play.google.com (2), therapyinanutshell.com (2), youtube.com (2) |
| D | reflection.app (5), mindsera.com (4), producthunt.com (4), blog.mylifenote.ai (3), rosebud.app (3), psyche.co (3), mylifenote.ai (3), dayora.ai (2), tavily.com (2), apps.apple.com (2) |
| E | g2.com (4), indeed.com (3), talked.com.au (3), cbinsights.com (2), business.talkspace.com (2), mentorcliq.com (2), bamboohr.com (2), mantra.care (2), spill.chat (2), rocketreach.co (2) |

**Where GenMyo needs presence to become citable**, ranked by how often each source type appeared across the three tested platforms:
1. **AI-tool and alternative directories:** Product Hunt, AlternativeTo, topai.tools, toolspedia, futuretools, PeerPush, neura.market. These surfaced for WhatsApp-bot, "no app" and "alternatives" prompts. They are cheap and fast to get onto.
2. **B2B software review platforms:** G2, Capterra, FitGap. These dominate "best employee wellbeing platforms" and "WhatsApp wellbeing" answers (WellHR wins through G2).
3. **Vendor comparison and listicle pages:** mylifenote.ai, rosebud.app, reflection.app, mindsera.com, theliven.com. Pitch "WhatsApp-native, no-app reflection" as a distinct category to these roundup authors and to independent reviewers (makerstack.co, itechguides).
4. **Health and psychology publishers:** Psychology Today, Healthline, Cleveland Clinic, Simply Psychology, therapist blogs. These are cited for A-group prompts. The route in is credentialed review or advisor commentary, and citing them from GenMyo pages.
5. **Community and UGC:** Reddit, Quora, Medium, Substack, YouTube, Facebook (all present in Tavily and Google results). Participation must be authentic and disclosed.
6. **Trade press for B2B:** Personnel Today, YourStory, ET HRWorld. Pitch the 100-conversations findings once the methods are documented.
7. **Academic and preprint sources (arXiv, JMIR, Frontiers):** Claude favours these for "guided reflection vs journaling". Cite them on GenMyo pages.

### 12.3 AI-assistant referral traffic (offsite-signal-analyzer, ai-referrals mode, User-provided GA4)

##### 2.2 Mode: `ai-referrals` (User-provided GA4 aggregate, 2026-07-19 → 2026-10-14)

| Channel | Sessions | Users | Key events | Key events per 100 sessions |
|---|---|---|---|---|
| chatgpt.com / ai-assistant | 11 | 2 | 0 | 0 |
| perplexity / (not set) | 1 | 1 | 0 | 0 |
| **AI total** | **12 (1.3% of 954)** | 3 | 0 | 0 |
| google / organic (comparison) | 267 | 86 | 18 | 6.7 |

- **Read:** the sample is too small to compare (12 sessions from 3 users). Decision: **Unproven**. Track it, but do not optimise against it yet. AI-vs-organic conversion ratio is not computable (0/12 vs 18/267).
- **Top AI landing pages:** not in the aggregate export, so Unknown.
- **Recommended GA4 "AI assistants" channel group** (place it above Referral). Source regex:
  ```
  chatgpt\.com|openai\.com|perplexity\.ai|perplexity|copilot\.microsoft\.com|copilot\.com|gemini\.google|bard\.google\.com|claude\.ai|anthropic\.com|deepseek\.com|poe\.com|edgeservices\.bing\.com
  ```
  `perplexity` is added because GA4 recorded the bare source "perplexity".
- **Industry benchmark:** use Cloudflare Radar AI Insights for context only. Label it Industry-benchmark, never site-Measured.

---

## 13. Competitor Analysis

*Skills: `competitor-analysis` and `page-play-builder` (comparison mode). Backlinks, DA and traffic share are **N/A** (no paid tool). Pricing comes from official pages where reachable; anything else is labelled 3rd-party.*

#### 0. GenMyo baseline (Measured, live)

**Sitemap** (https://genmyo.ai/sitemap.xml): 59 URLs.

| Family | Count | URLs |
|---|---|---|
| Core / commercial | 14 | /, /how-it-works, /for-business, /partners, /join, /quiz, /stories, /team, /founders-story, /philosophy, /linktree, /emotional-check-in, /terms, /privacy |
| Alternatives | 2 | /alternatives/rosebud, /alternatives/stoic |
| Comparison / education | 3 | /ai-journaling-vs-therapy, /is-ai-journaling-private, /free-ai-journaling |
| Research | 1 page + 1 post | /100-conversations, /blog/what-a-hundred-honest-conversations-taught-us |
| Blog | 2 posts | /blog/the-conversation-after-the-workshop, /blog/what-a-hundred-honest-conversations-taught-us. Neither post shows a date. |
| `/reflection-questions/*` | 10 | feeling-stuck-at-work, before-a-big-decision, after-a-breakup, cant-sleep, feeling-behind, before-a-career-change, feeling-numb, sunday-night, overwhelmed, after-rejection |
| `/guided-reflection*` | 8 | hub + end-of-day, morning, overwhelm, clarity, decision-making, weekly-review, career |
| `/philosophy-*` | 6 | streaks, self-optimisation-critique, inner-alignment, no-morning-routine, why-wellness-got-loud, growth-at-your-own-pace |
| Feeling-stuck / state pages | 11 | feeling-stuck, -in-life, -but-busy, -in-your-20s, stuck-in-a-job, languishing-vs-burnout-vs-depression, just-do-something-doesnt-work, knowing-what-you-want, feeling-disconnected, self-awareness, inner-alignment, quiet-wellness |

**Key page observations** (WebFetch, 2026-11-03):

- **Home.** Title: "AI Guided Reflection on WhatsApp - The Mirror Project by GenMyo". Hero: "Wellness apps read your mood. We read your story."
  - Trust: "150+ guided reflections completed", unnamed testimonials from Singapore, Sydney and London, and dashboard mockups labelled illustrative ("+18% wellbeing in 6 weeks").
  - No named experts, press, or studies.
  - In the prerendered HTML the H1 tag exists but its text is not in static HTML.
- **/for-business.** H1: "Employee wellbeing your people actually use, on WhatsApp." The page has strong structure: EAP-difference section, security/compliance, 6-week pilot for 50–200 people, buyer FAQ, and a "trust and privacy pack". Problems:
  - A visible **"[needs source…]" placeholder** sits in the engagement-drop-off claim.
  - No client logos ("will land here as partners allow").
  - No price.
  - Minimum cohort size is deferred to a call.
  - It cites ASSOCHAM 2015, Lancet Psychiatry 2019 and Apollo 2012 for an illustrative chart.
- **/alternatives/rosebud and /alternatives/stoic.** Both have a short Format-1 structure: excels → why members choose → 4-row table → 2 FAQs → sitewide FAQ. **The claims are stale or unsourced** (see §6.1).
- **/ai-journaling-vs-therapy.** About 1,300 words (Estimated). Its only cited evidence is an internal "64%" from 100 Conversations, with no methodology link. It cites no external research, while the ranking pages (PMC, ScienceDirect, Psyche) do.
- **Blog.** 2 undated posts. Rosebud has 183, Day One 315, Reflection.app 71+.
- **Off-site presence.** WebSearch for "genmyo mirror project whatsapp reflection" returned **zero** GenMyo results.
- **GenMyo did not appear in any of the 22 sampled SERPs** (§3).
- **Technical side note** (for the tech agent):
  - `genmyo.ai` → `www.genmyo.ai` is a **307 (temporary)** redirect, but the sitemap lists **non-www** URLs.
  - No `<link rel="canonical">` was found in the prerendered HTML of /alternatives/rosebud.

---

#### 1. Competitor classification

| Competitor | URL | Class | Why |
|---|---|---|---|
| **Rosebud** | rosebud.app | **Direct** | AI journal that "connects the dots", guided IFS/CBT journals, conversational reflection |
| **Reflection.app** | reflection.app | **Direct** | "A journal that listens, and talks back", AI Coach follow-up questions, 100+ Guided Journeys |
| **Mindsera** | mindsera.com | **Direct** | "AI journal that reflects back", 52+ thinking frameworks |
| **Life Note** | mylifenote.ai | **Direct** (SEO-aggressive) | AI mentors. Its blog dominates the "X alternative" and "best AI journaling apps" SERPs (§3) |
| Purpose Quest, Rory AI, Folk | (directories) | **Direct, WhatsApp-native** (small) | WhatsApp/Telegram or SMS journaling bots (3rd-party listings). Low visibility. |
| **Stoic** | getstoic.com | **Adjacent** | Journal + mood tracker with prompts, streaks and AI add-on |
| **Day One** | dayoneapp.com | **Adjacent** | Classic journal with AI (Gold tier). Dominates AI answers for "best journaling app" |
| Reflectly, Daylio, Journey, Diarium, Apple Journal, How We Feel | various | **Adjacent** | Journaling and mood tracking |
| Pi (Inflection), Replika | - | **Adjacent** (AI companions) | Conversational companionship rather than structured reflection |
| **Wysa** | wysa.com | **Adjacent** (clinical AI) + **B2B** | AI CBT chatbot. FDA Breakthrough Device designation (2022, 3rd-party press); NHS, employers, insurers |
| **Thryve** | (thryve chat) | **Adjacent / B2B-light, WhatsApp-native** | Free anonymous wellbeing chatbot on WhatsApp/Telegram, 50+ languages (3rd-party listings) |
| **WellHR** | wellhr.org | **B2B, WhatsApp-native** | Anonymous employee feedback over WhatsApp, aggregated reporting (G2 listing) |
| Calm / Headspace (consumer) | calm.com, headspace.com | **Indirect** | Meditation and sleep content |
| **Unmind** | unmind.com | **B2B** | "Complete workplace mental health ecosystem" |
| **Headspace for Organizations** | organizations.headspace.com | **B2B** | EAP + care + Ebb AI companion |
| Calm Business / Calm Health | business.calm.com | **B2B** | Quote-based employer plans |
| Spring Health, Modern Health, Spill, Talkspace Business, Lyra | various | **B2B** | Each publishes "EAP alternative" content that ranks (§3) |

The 10 most relevant are profiled below: Rosebud, Reflection.app, Mindsera, Life Note, Stoic, Day One, Wysa, Unmind, Headspace for Orgs, and Thryve/WellHR together.

---

#### 2. Competitor profiles

##### 2.1 Rosebud (Direct)

- **Headline:** "Accelerate your personal growth with the world's best AI journal" / "Feel better in minutes, not months." (Measured, home)
- **Audience:** Personal-growth and therapy-adjacent adults. Strong "between therapy sessions" angle.
- **Features:** Memory across entries, voice journaling, weekly reports, goals, guided IFS journals, custom journals.
- **Pricing:**
  - Bloom costs $12.99/mo or $107.99/yr (about $8.99/mo), per the home page (Measured).
  - Help docs show a Bloom and Thrive tier structure with **weekly AI usage limits** ([help.rosebud.app](https://help.rosebud.app/ai-analysis/usage-limits), Measured) and link to a "Changes to the Free Plan" page.
  - 3rd-party sources (Reflection.app's comparison, Life Note review) state **there has been no free plan since 30 Sep 2026; free trial only**. The home page CTA is now "Start free trial".
  - /pricing returns **404**.
- **Onboarding:** Account sign-up plus App Store/Play download.
- **Site structure** (sitemap, Measured: 229 URLs): /blog (**183**), /resources (**26** topic hubs: anxiety, CBT, DBT, IFS, grief, shadow-work, stress-burnout …), /science, /care, /carebench, /therapy-and-coaching, /author (15 author pages).
- **Content strategy:**
  - **Listicles.** Examples: "best-journaling-apps-for-adults", "top-10-ai-journaling-apps-for-self-reflection", "…to-stop-overthinking", "…burnout", "best-ai-therapy-apps", "best-apps-to-use-between-therapy-sessions".
  - **"vs" explainers.** Examples: ai-vs-traditional-journaling, digital-journal-vs-paper.
  - **Prompt libraries.** Examples: shadow-work, gratitude-365, self-reflection-journal-prompts.
  - **Therapy-adjacent guides.** Examples: what-to-talk-about-in-therapy, cbt-thought-records, dbt-diary-card.
- **Commercial pages:** No /vs or /alternatives directory. Comparison intent is captured via blog listicles.
- **Trust signals:**
  - "HIPAA aligned".
  - Fast Company quote.
  - Named experts (positive psychologist, IFS therapist, family therapist, exec coach).
  - Logo bar (Google, MIT …) with the relationship unstated.
  - Ratings shown inconsistently: 4.9 / 5K ratings vs 4.7 / 35,311. "100K+" vs "150K+" users.
  - TrustPilot link.
- **CTAs:** "Start free trial", "Try Rosebud free", app badges.
- **SERP presence (Measured / WebSearch):** "ai journal app free" (#4, home), "ai journaling vs therapy" (#6, /blog/ai-journaling-vs-traditional-journaling), "ai journaling app" (WebSearch: /blog/ai-journaling-apps and /blog/top-10-…), "best ai journaling apps 2026" (2 blog URLs).
- **AI visibility:** Mentioned in 12% of AI answers for "what is the best journaling app" ([parse.gl](https://www.parse.gl/prompts/p/what-is-the-best-journaling-app--bef312d1-b291-4aa2-a0d6-1074078fd4bd), 3rd-party, 82 responses, Jul–Oct 2026).
- **Strengths:** Deep topical authority in therapy-adjacent journaling (183 posts + 26 hubs), named experts, science page.
- **Weaknesses to exploit:**
  - Free plan removed (per 3rd-party sources), so "free Rosebud alternative" demand is rising.
  - Weekly AI usage caps.
  - App + account friction.
  - Inconsistent rating claims.
  - **The "rosebud alternative" SERP is polluted by Rosebud AI (game maker)**, so GenMyo should target "rosebud journal alternative" / "rosebud ai journal alternative".

##### 2.2 Reflection.app (Direct; the strongest programmatic SEO operator)

- **Headline:** "A journal that listens, and talks back."
- **Features:** AI Coach, Voice Call, Ask Your Journal, 100+ Guided Journeys, MCP for Claude/ChatGPT.
- **Pricing** ([/pricing](https://www.reflection.app/pricing), Measured):
  - Free Forever ($0): unlimited entries, prompts, reviews.
  - Premium: $8/mo or $5.75/mo annual, with a 7-day trial.
- **Onboarding:** Download or web app with account.
- **Site structure** (sitemap, Measured: **772 URLs**):
  - /journaling-prompts-guides 135
  - **/best-journaling-apps-compared 105 programmatic "A-vs-B" pages**, e.g. day-one-vs-rosebud, mindsera-vs-stoic, reflection-vs-rosebud
  - /journaling-apps 15 app profiles (rosebud, mindsera, stoic, day-one …)
  - /guided-journal-prompts-by-tag 81
  - /faq 61 (e.g. "what's the best free journaling app in 2026", "is my journal actually private and secure")
  - /blog 71
  - /changelog 73
  - /partners 101
- **Comparison page format:**
  - "We built Reflection, so we're not neutral" disclosure.
  - Quick recommendation cards, a 12-row feature table, a pricing row, and a 5-Q FAQ.
  - About 26 internal links to sibling comparisons.
  - Template bug: both cards read "Choose App 2 if…". That shows the thin-template risk.
- **Trust:**
  - 4.8 / 3,000+ reviews.
  - ISO 27001, SOC 1/2, GDPR claims.
  - "No AI training on your data".
  - Therapist testimonial.
- **SERP presence (Measured):**
  - "guided reflection app": #2 home, #10 /premium, #1 its Play listing, #9 its YouTube.
  - "best journaling app": #6 /best-journaling-apps.
  - "ai journal app free": #3.
  - "is ai journaling private": #5 /faq/is-my-journal-actually-private-and-secure.
  - "mindsera vs rosebud": #2 /blog/ai-journaling-apps-compared.
  - "daily reflection questions" (WebSearch): /blog/daily-journal-prompts-365-questions.
- **Strengths:**
  - Owns "guided reflection app", the exact category phrase GenMyo uses.
  - A huge comparison matrix and FAQ-as-landing-page.
  - Compliance badges.
- **Weaknesses:** Templated A-vs-B pages with copy errors; still an app plus blank-page model.

##### 2.3 Mindsera (Direct)

- **Headline:** "AI journal that reflects back". Taglines: "copilot for thinking", "gym for the mind".
- **Pricing** (home, Measured):
  - Curious: free, no AI.
  - Genius: $14.99/mo or $129/yr (about $10.75/mo), with free trial.
  - /pricing returns 404.
- **Onboarding:** Account at beta.mindsera.com/join, plus apps.
- **Site** (sitemap, Measured: 214 URLs): /articles 58, **/frameworks 53** (mental-model templates directory), /help 48 (includes /help/comparison/free-plan-vs-paid-plan), /de 30, /ja 11.
- **Commercial content:**
  - /articles/rosebud-vs-mindsera: about 6,000 words, "Updated October 2, 2026", 16-row table, honestly concedes Rosebud's strengths.
  - /articles/chatgpt-vs-mindsera-ai-journaling-comparison-2026.
  - /articles/best-journaling-apps-in-2026-12-tested-and-compared.
  - /articles/the-7-best-ai-journaling-apps-in-2026-tested.
  - /case-for-mindsera.
- **Trust (vendor-claimed):**
  - 80,000+ users, 168 countries.
  - Guardian, Forbes, Apple badges.
  - Clinical psychologist testimonial.
  - Unsourced outcome stats ("85% … better mental health").
- **SERP:**
  - "ai journal app free": #10.
  - "ai journaling vs therapy": #8.
  - "is ai journaling private": #4.
  - "mindsera vs rosebud": #9.
  - "ai journaling app" (WebSearch): /articles/the-7-best-ai-journaling-apps-in-2026-tested.
- **Strengths:**
  - Frameworks directory (53 linkable template pages).
  - Long, dated, candid vs-articles.
  - A vs-ChatGPT angle.
- **Weaknesses:** No AI on the free tier, the highest price, and a steeper learning curve (its own admission).

##### 2.4 Life Note (Direct; the comparison-SERP owner)

- Its blog (blog.mylifenote.ai) ranks for:
  - "stoic journal app alternative" (#1, /stoic-app-alternative)
  - "rosebud journal app alternative" (/rosebud-journal-alternative)
  - "best ai journaling apps 2026" (4+ near-duplicate URLs: the-6-, -7-, -8-best-…)
  - "ai journal app free" (#9)
  - "mindsera vs rosebud" (#4)
  - "is ai journaling private" (#7)
- It also publishes /day-one-journal-alternative, /journey-app-alternative and /rosebud-vs-life-note, plus a zh-hant/de localization.
- **Lesson:** a "[Competitor] alternative" page per incumbent plus "best X" roundups is the winning pattern in this niche, but its duplicate roundup URLs show cannibalisation.
- Pricing: N/A (not fetched).

##### 2.5 Stoic (Adjacent)

- **Headline:** "Your Journal for a Healthier Mind". Features: morning/evening check-ins, prompts, quotes, **streaks, badges**, meditation/breathing, optional AI.
- **Pricing:** Not listed on the official site (Measured). 3rd-party sources ([apppricinglab](https://apppricinglab.com/iap/apple/1312926037), Headway review) give **Premium about $6.99/mo or $39.99/yr; Premium + AI about $12.99/mo or $99.99/yr**, with regional variation.
- **Site** (sitemap, Measured: ≥3,000 URLs, truncated at limit):
  - **/daily-prompt ≈1,940 programmatic pages**
  - /daily-quote ≈903
  - /blog 86
  - /quotes 30
  - /features/ai
  - "Learn" hub: How to Reflect, Emotions, Healing, Resilience …
- **Trust:**
  - 4.8 rating, 4M+ downloads.
  - YC S19, TechCrunch.
  - "App of the Day in 100+ countries".
  - Links to journaling research.
- **Commercial pages:** None (no vs/alternatives).
- **SERP:** "stoic journal app alternative" #9 (home). "ai journaling app" (WebSearch): /features/ai.
- **Strengths:** Programmatic daily-prompt scale; brand recognition.
- **Weaknesses:**
  - Gamification and streaks, which is directly GenMyo's anti-streak philosophy angle (/philosophy-streaks).
  - App-only.

##### 2.6 Day One (Adjacent; AI-answer leader)

- **Pricing** ([dayoneapp.com/pricing](https://dayoneapp.com/pricing/), Measured):
  - Basic: $0 (1 device, 1 photo per entry).
  - Silver: $49.99/yr.
  - Gold: $74.99/yr (Daily Chat, AI summaries and prompts).
  - 1-month trial.
- **Site** (sitemap, Measured: 723 URLs): /blog 315, /guides 235, /podcast 33, /journaling-challenge 7, **/vs/apple-journal**, /blog/journal-vs-diary, /blog/daily-reflections.
- **AI visibility:** Mentioned in **99%** of AI answers to "what is the best journaling app" (ChatGPT 100%, Google AI Mode 98%), and dayoneapp.com is the #1 cited domain (parse.gl, 3rd-party).
- **SERP:** "best journaling app": #4 NYT Wirecutter review of Day One, #9 its App Store listing. "daily reflection questions": /blog/daily-reflections.
- **Strengths:** Earned media (Wirecutter), 550+ guides and blog posts, podcast.
- **Weaknesses:** A traditional blank-page journal. AI only in the $74.99 tier.

##### 2.7 Wysa (Adjacent clinical + B2B)

- **Positioning** (titles): "Everyday Mental Health"; "Wysa for Employers | … Clinically Proven AI Support". The page body did not render in WebFetch, so the rest is N/A.
- **Site** (sitemap, Measured: 108 URLs):
  - /clinical-evidence, /for-employers, /for-teams, /for-insurers, /nhs, /ai-safety
  - /case-studies + 5 portfolio case studies (e.g. "employee-benefit-at-a-large-it-company")
  - Gated reports and barometers (/uk-all-worked-up, /student-barometer, /uk-youth-report)
  - /webinars, /quizzes
- **Trust:** FDA Breakthrough Device designation (May 2022, [BusinessWire](https://www.businesswire.com/news/home/20220512005084/en), 3rd-party press). NHS deployments (sitemap).
- **Pricing:** Consumer premium about $74.99–99.99/yr (3rd-party, conflicting). B2B: N/A.
- **Lesson for GenMyo B2B:** Gated research reports used as lead magnets ("All Worked Up" barometer), plus case studies per buyer type, plus an AI-safety page.

##### 2.8 Unmind (B2B)

- **Headline:** "The complete workplace mental health ecosystem". CTA: "Talk to a human".
- **Site** (sitemap, Measured: 58 URLs):
  - Buyer pages: **/roi** (savings calculator), **/eap**, /case-studies, /impact-and-evidence, /scientific-approach, /security-at-unmind, **/ai-trust-and-safety**, /dpa
  - Audience pages: /unmind-for-employers, /unmind-for-leaders, /unmind-for-members, /consultants, /nhs, /enterprise
  - Integration: /unmind-x-culture-amp
  - Programme: /wellbeing-champions-hub
- **Trust:** Standard Chartered, Uber, MLB, Diageo logos. ISO 27001. "90,000 therapists and coaches". ROI stats.
- **Pricing:** None.
- **SERP:** "unmind alternative" is owned by Gartner, G2, TrustRadius and Spotsaas (Measured). No vendor wins it, so a GenMyo page would compete with review sites, not vendors.

##### 2.9 Headspace for Organizations (B2B)

- **H1:** "Mental health support for your population" (headspace.com/work → organizations.headspace.com, 301).
- **Positioning:** EAP + care + Ebb AI companion. Notes "Sword has acquired Headspace".
- **Trust:**
  - 80+ peer-reviewed publications.
  - Outcomes: 85% depression improvement, 32% stress decrease, +3 productive days, 15% PMPM savings.
  - Named clinical leaders.
  - Logos: Medtronic, BMO, Ericsson, Booking.com.
- **Pricing:** None. CTA: "Request a demo".

##### 2.10 Thryve / WellHR (WhatsApp-native, B2B-adjacent)

- **Thryve:** Free, anonymous, no-signup wellbeing chatbot on WhatsApp + Telegram, 50+ languages (directory listings only; official site not confirmed). Marketed mainly to individuals. One listing mentions employee wellness teams.
- **WellHR:** Anonymous employee-to-employer communication via WhatsApp, 50+ languages, aggregated reporting ([G2](https://ai.g2.com/marketplace/tools/wellhr)).
- **Implication:**
  - "No-app WhatsApp wellbeing" is **not unique** at the category level.
  - GenMyo's defensible angle is **question-led self-reflection (not support chat, not feedback surveys) + anonymous cohort trends + optional human mentors**.
  - "whatsapp employee wellbeing" had no clear vendor owner in the sampled SERP (Measured failed; the WebSearch summary surfaced only Thryve, WellHR and Workproud's blog). That is an open lane.

##### 2.11 Comparison table (closest 5 + GenMyo)

| Metric | GenMyo | Rosebud | Reflection.app | Mindsera | Life Note | Day One |
|---|---|---|---|---|---|---|
| Indexed-intent URLs (sitemap) | 59 (Measured) | 229 (Measured) | 772 (Measured) | 214 (Measured) | N/A | 723 (Measured) |
| Blog/article posts | 2 (Measured) | 183 (Measured) | 71 blog + 135 prompt guides (Measured) | 58 (Measured) | N/A | 315 blog + 235 guides (Measured) |
| vs/alternative pages | 2 (Measured) | 0 dedicated; ~15 vs/best listicles (Measured) | 105 A-vs-B + 15 profiles (Measured) | ≥4 (Measured) | ≥5 (WebSearch) | 1 /vs (Measured) |
| Appearances in 22 sampled SERPs | **0** (Measured) | 5 (Measured / WebSearch) | 7 (Measured / WebSearch) | 5 (Measured / WebSearch) | 6 (Measured / WebSearch) | 3 (Measured / WebSearch) |
| AI-answer share, "best journaling app" | N/A (not listed) | 12% (3rd-party parse.gl) | N/A | N/A | N/A | 99% (3rd-party parse.gl) |
| Backlinks / DA | N/A | N/A | N/A | N/A | N/A | N/A |
| Traffic share | N/A | N/A | N/A | N/A | N/A | N/A |
| Free tier | Free, no account | Trial only since 30 Sep 2026 (3rd-party) | Free Forever | Free, no AI | N/A | Basic free |
| Paid | None | $12.99/mo | $8/mo | $14.99/mo | N/A | $49.99–74.99/yr |
| App or account required | No (WhatsApp) | Yes | Yes | Yes | Yes (Estimated) | Yes |

##### 2.12 CITE-style comparison (qualitative, Estimated from observed signals)

| Dimension | GenMyo | Rosebud | Reflection.app | Mindsera | Day One |
|---|---|---|---|---|---|
| **C**itations / earned media | None found | Fast Company | App awards | Guardian, Forbes (claimed) | Wirecutter, 99% AI mention |
| **I**dentity / entity clarity | Weak: "GenMyo" vs "The Mirror Project" dual naming, zero brand SERP | Strong | Strong | Strong | Very strong |
| **T**rust (experts, compliance, research) | Scope disclaimers strong. No named experts, no certifications (honestly stated), proprietary 100 Conversations without public method | Named experts, HIPAA-aligned, /science | ISO 27001 / SOC 2 claims | Psychologist testimonial | Encryption, long history |
| **E**ngagement assets (tools, templates, prompts) | /quiz, /emotional-check-in, 10 question pages | 26 resource hubs, prompt lists | 135 prompt guides, 100+ journeys | 53 frameworks | Challenges, podcast |

##### 2.13 Strengths to learn, weaknesses to exploit

| # | Competitor | Evidence | Learn / exploit for GenMyo |
|---|---|---|---|
| S1 | Reflection.app | 105 A-vs-B pages; ranks #2 for "guided reflection app" and #5 for "is ai journaling private" via an /faq page | Build a small, high-quality vs/alternatives set; use FAQ pages as landing pages |
| S2 | Rosebud | 26 /resources hubs, 183 posts, therapy-adjacent listicles rank for "ai journaling vs therapy" (#6) | Build topic hubs around GenMyo's states (stuck, overwhelmed, decisions) that link out to /reflection-questions |
| S3 | Mindsera | 6,000-word dated vs-article that concedes competitor strengths | The honesty plus dated-update pattern wins trust and AI citation |
| S4 | Day One | 99% AI-answer mention; Wirecutter | Earned third-party reviews feed AI answers more than on-site pages do |
| S5 | Unmind / Wysa | /roi, /eap, /ai-trust-and-safety, /security, case studies per buyer | GenMyo B2B needs separate URLs for ROI, EAP comparison, security/trust and AI safety |
| W1 | Rosebud | Free plan ended 30 Sep 2026 (3rd-party), weekly AI caps (help doc) | "Free Rosebud alternative, no app" angle. Update /alternatives/rosebud now. |
| W2 | Stoic | Streaks and badges (official home) | GenMyo's /philosophy-streaks is a natural "Stoic alternative without streaks" proof page |
| W3 | All direct apps | App download + account (all homepages) | WhatsApp-native, no account is the clear differentiator vs app-based journals. Note that Thryve and WellHR also use WhatsApp. |
| W4 | Reflection.app | Template copy error "Choose App 2 if…" | Programmatic comparisons at scale lose quality. GenMyo should stay hand-built. |
| W5 | Unmind alternative SERP | Owned by G2, Gartner, TrustRadius (Measured) | Get GenMyo listed on G2 / Capterra (B2B) rather than writing an "Unmind alternative" page first |

---

## 14. Competitor Keyword Gap Analysis

#### 3. Observed organic visibility (22 sampled queries)

Source: Measured = firecrawl keyless Google top-10 (US, 2026-11-03); WS = WebSearch results (US, order approximate). **GenMyo appeared in none.**

| # | Query | Src | Who appears (rank) | Owner type |
|---|---|---|---|---|
| 1 | ai journaling app | WS | Mindsera /articles/the-7-best…; Life Note roundup; Stoic /features/ai; Rosebud /blog/ai-journaling-apps; Reflection /blog/ai-journaling-app | Competitor roundups |
| 2 | guided reflection app | M | Reflection Play listing (1), reflection.app (2), YouTube, Reddit r/productivity (4), theliven.com, holstee.com, reflection.app/premium (10) | **Reflection.app** |
| 3 | self reflection questions | M | BetterUp (1), PositivePsychology (2), Reddit, OpenUp, Wesleyan, Indeed, breeze-wellbeing | Publishers / B2B wellbeing |
| 4 | feeling stuck in life | WS | ChoosingTherapy, Harley Therapy, themeaningmovement, declutterthemind, Substacks | Therapy publishers |
| 5 | emotional check in | M | nyctherapeuticwellness (1), newpath.org, attachmentproject, Reddit, BGCA (kids) | Therapy/education |
| 6 | rosebud alternative | WS | Rosebud **AI game maker** alternatives (summerengine, openalternative, alternativeto) | Ambiguous: target "rosebud journal alternative" |
| 6b | rosebud journal app alternative | WS | Life Note /rosebud-journal-alternative, AlternativeTo, Balance Journal, Product Hunt | Life Note, aggregators |
| 7 | best journaling app | M | Reddit (1), Holstee (2), Play, **NYT Wirecutter Day One review (4)**, Zapier (5), reflection.app/best-journaling-apps (6), Medium | Publishers + Reflection |
| 8 | employee wellbeing platform | M | wellness360, Gartner reviews, WellSteps, BambooHR, peopleinsight, FitOn, Allianz | B2B vendors + review sites |
| 9 | whatsapp employee wellbeing | WS | Thryve, WellHR (G2), Workproud blog, Conferbot | **Open lane** |
| 10 | ai journal app free | M | dayora.ai (1), Reddit, reflection.app (3), rosebud.app (4), Holstee, mylifenote (9), mindsera (10) | Direct competitors |
| 11 | stoic journal app alternative | M | mylifenote /stoic-app-alternative (1), Play, Reddit, Holstee, balancejournal, Medium, Product Hunt, getstoic (9) | Life Note |
| 12 | journaling prompts for self reflection | M | Blogs, Reddit, Medium, counselling practices | Publishers |
| 13 | ai journaling vs therapy | M | Reddit r/therapyGPT (1), ScienceDirect (2), Psyche (4), rosebud blog (6), PMC (7), mindsera (8) | Research + Rosebud |
| 14 | is ai journaling private | M | Psyche (1), Reddit, cortexos, mindsera (4), reflection /faq (5), journallm, mylifenote (7), memexlab | Mixed. GenMyo has /is-ai-journaling-private but does not appear. |
| 15 | mindsera vs rosebud | M | Reddit (1), reflection /blog/ai-journaling-apps-compared (2), Psyche, mylifenote, dayora /mindsera-vs-rosebud, Popsugar, ixcoach, seauton, mindsera, clairecalls | Third-party comparisons |
| 16 | best ai journaling apps 2026 | WS | mylifenote (×4 URLs), mindsera, itechguides, rosebud (×2) | Life Note |
| 17 | reflection questions for work | M | Indeed (1), Wesleyan, freedomlifted, UMN HR, LinkedIn, Range, Michael Page | Career/HR publishers |
| 18 | eap alternative (employee mental health) | WS | Talkspace Business /eap-alternatives, Spring Health, WEX, **Spill /modern-eap-alternatives**, Cerebral, Nivati, Modern Health, Thrive UK | B2B vendors |
| 19 | unmind alternative | M | Gartner (1), G2 (2), unmind.com, Avia, TrustRadius, Spotsaas, Craft | Review sites |
| 20 | whatsapp mental health chatbot | WS | Research (prevenIA, Indonesian study), B-Wise, Bournvita campaign, directory listings (Saam, MindwellAI) | No commercial owner |
| 21 | feeling stuck at work | WS | Medium, Substacks, MHA screening, UF career, lifecoach-directory, Tilburg | Fragmented |
| 22 | daily reflection questions | WS | Squarespace blogs, rize.io, dayoneapp /blog/daily-reflections, reflection.app /blog/daily-journal-prompts-365-questions | Fragmented + Day One + Reflection |

**AI search signal (3rd-party, parse.gl, 82 ChatGPT + Google AI Mode answers, Jul–Oct 2026, prompt "what is the best journaling app"):**
- Day One 99%, Apple Journal 85%, Diarium 85%, Journey 82%, Daylio 41%, Reflectly 15%, Rosebud 12%. GenMyo is not listed.
- Top cited domains: dayoneapp.com, journey.cloud, itechguides.com, zapier.com, apps.apple.com, bestjournalingapps.com.
- **Implication:** AI answers are fed by roundups on third-party publishers (Zapier, iTechGuides, Holstee, Wirecutter). Getting into those roundups matters more than on-site pages alone.

---

#### 4. Keyword / query gap table

| Keyword / Query | Competitor | Their Ranking Page (URL) | GenMyo Opportunity | Intent |
|---|---|---|---|---|
| guided reflection app | Reflection.app | https://www.reflection.app/ (#2), /premium (#10) | Make /guided-reflection (hub) the "guided reflection app (no app download)" page: H1/title targeting, comparison block, FAQ | Commercial |
| rosebud journal alternative / free rosebud alternative | Life Note | https://blog.mylifenote.ai/rosebud-journal-alternative/ | Refresh /alternatives/rosebud: fix stale pricing, retitle to "Rosebud Journal Alternative (Free, No App)" | Commercial |
| stoic app alternative | Life Note | https://blog.mylifenote.ai/stoic-app-alternative/ (#1) | Refresh /alternatives/stoic with a "no streaks" angle and verified pricing | Commercial |
| best ai journaling apps 2026 | Life Note, Mindsera, Rosebud | https://mindsera.com/articles/the-7-best-ai-journaling-apps-in-2026-tested | New "Best AI reflection and journaling apps (2026), including no-app options" (Format 2, disclosed) | Commercial investigation |
| mindsera vs rosebud | Reflection.app, Mindsera | https://www.reflection.app/blog/ai-journaling-apps-compared, https://mindsera.com/articles/rosebud-vs-mindsera | Format 4 "Rosebud vs Mindsera vs a no-app option" | Commercial investigation |
| ai journal app free | Reflection, Rosebud, dayora | https://www.reflection.app/ (#3) | /free-ai-journaling exists but did not appear. Strengthen it with a "free tiers compared" table (Day One Basic, Reflection Free, Mindsera Curious, Rosebud trial-only) | Commercial |
| is ai journaling private | Reflection.app, Mindsera, Psyche | https://www.reflection.app/faq/is-my-journal-actually-private-and-secure | /is-ai-journaling-private exists but did not appear. Add a privacy-comparison table, WhatsApp/Meta processor explanation, and outbound citations | Informational |
| ai journaling vs therapy | Rosebud, PMC, ScienceDirect | https://www.rosebud.app/blog/ai-journaling-vs-traditional-journaling | Add external research citations and publish the 100 Conversations method | Informational |
| self reflection questions | BetterUp, PositivePsychology | https://www.betterup.com/blog/self-reflection-questions | Build a /reflection-questions hub page (none exists; only 10 leaves) with 50–100 questions grouped by situation | Informational |
| daily reflection questions | Day One, Reflection.app | https://dayoneapp.com/blog/daily-reflections/ | /guided-reflection-end-of-day could target this. Add a question list and ItemList | Informational |
| reflection questions for work | Indeed, Wesleyan | https://www.indeed.com/career-advice/career-development/reflection-questions | /reflection-questions/feeling-stuck-at-work + new "reflection questions for teams / 1:1s" (B2B bridge) | Informational / B2B |
| emotional check in (questions) | nyctherapeuticwellness, newpath | https://www.nyctherapeuticwellness.com/emotional-check-ins-for-adults-10-questions-to-ask-yourself/ | /emotional-check-in exists. Add "for adults" and "at work" (team check-in) variants | Informational |
| feeling stuck in life | ChoosingTherapy, Harley Therapy | https://www.choosingtherapy.com/feeling-stuck-in-life/ | /feeling-stuck-in-life exists but did not appear. Needs depth (unique body is about 185 words in static HTML, §7) | Informational |
| eap alternative | Spill, Talkspace, Spring Health, Modern Health | https://www.spill.chat/eap/modern-eap-alternatives | New /for-business/eap-alternative (EAP-complement framing, not replacement) | Commercial (B2B) |
| unmind alternative | G2, Gartner (review sites) | https://www.g2.com/products/unmind/competitors/alternatives | Get listed on G2 / Capterra first. A page is a lower priority. | Commercial (B2B) |
| whatsapp employee wellbeing | Thryve, WellHR (directories) | https://ai.g2.com/marketplace/tools/wellhr | **Open lane.** /for-business title already targets it. Add a "WhatsApp wellbeing for employers: privacy, rollout, DPDP/GDPR" guide | Commercial (B2B) |
| whatsapp mental health chatbot | Research, directories | https://www.suicideinfo.ca/resource/prevenia-… | Careful explainer "WhatsApp reflection vs mental-health chatbots" with the scope boundary (not crisis) | Informational |
| employee wellbeing platform | Gartner, vendors | https://www.gartner.com/reviews/market/employee-well-being-solutions | Long-term. Get on Gartner Peer Insights / G2 categories | Commercial (B2B) |
| chatgpt vs ai journal | Mindsera | https://mindsera.com/articles/chatgpt-vs-mindsera-ai-journaling-comparison-2026 | "Reflecting with ChatGPT vs a guided reflection" (GEO-friendly) | Investigation |

### 14.1 SERP analysis per priority cluster (serp-analysis)

#### SERP analysis per cluster

Snapshot: Firecrawl keyless (Google organic, US, desktop), 2026-11-03 for 21 queries; Tavily keyless (independent index) for 17 queries. **Features (PAA, AI Overview, featured snippet, ads, video pack) are not observable** with either tool. Where a YouTube URL ranks organically, that is noted as "video in organic". **True Difficulty: NOT_SCORED** (no authority or backlink data). Difficulty below is an Estimated qualitative read. **genmyo.ai appeared in 0 of 21 Firecrawl top-10 SERPs and 0 of 17 Tavily result sets for non-brand queries.**

| # | Query (cluster) | Top domains (pos.) | Page types | Video / Reddit / Quora in top 10 | PAA | AI Overview | Engines agree? | Opportunity (Estimated) |
|---|---|---|---|---|---|---|---|---|
| 1 | guided self reflection (C2) | positivepsychology 1, reddit 2, youtube 3, openup 4, betterup 5, medium 6, silkandsonder 7, youtube 8, calm 9, dayoneapp 10 | Question listicles, guided-meditation videos | 2 videos, 1 Reddit | not observable | not observable | n/a (FC only) | **Med.** The SERP reads the term as "questions" plus "meditation". A page combining a definition, a 3-step method and an embedded live example (one question at a time) can differentiate. Competitor brands present: Calm, Day One. |
| 2 | self reflection questions (C1) | betterup 1, positivepsychology 2, reddit 3, openup 4, wesleyan.edu 5, passionplanner 6, youtube 7, medium 8, indeed 9, breeze-wellbeing 10 | "100 / 25 / 31 / 45 questions" listicles | 1 video, 1 Reddit | not observable | not observable | n/a | **Med–High difficulty.** BetterUp and Indeed hold DR. GenMyo's angle is categorised question sets by life moment (it already has 10 /reflection-questions/* pages) plus a hub. Target modifiers ("for adults", "for growth", "daily"). |
| 3 | self reflection exercises (C1/C2) | medium 1, positivepsychology 2, bravethinking 3, reddit 4, yale.edu 5, blackwallsttimes 6, hive 7, sumonsleeve 8, idealist 9, symondsresearch 10 | Blogs, edu resources | 1 Reddit | not observable | not observable | n/a | **Med–Low.** Fragmented, no app vendors. Good target for /guided-reflection. |
| 4 | feeling stuck in life (C6) | **samhsa.gov 1**, reddit 2, guidelighthealth 3, bbc 4, youtube 5, tinybuddha 6, psychcentral 7, tonyrobbins 8, empoweredtherapy 9, themeaningmovement 10 | Gov/clinical, publisher how-tos, therapy practices | 1 video, 1 Reddit | not observable | not observable | **Yes.** Tavily ("…what to do") shares TinyBuddha, PsychCentral, BBC, MeaningMovement, YouTube and SAMHSA; adds Mel Robbins FB, r/GetMotivated, Medium | **High (YMYL).** SAMHSA at #1 signals Google's sensitive-query handling. Head term is hard. Target "and career", "at 40", "in my head", "but busy". |
| 5 | feeling lost in life (C7) | samhsa 1, reddit 2, guidelighthealth 3, ayotheauthor 4, greatergood.berkeley 5, themeaningmovement 6, andrepel 7, youtube 8, mentalhealthhope 9, thriveworks 10 | Same as C6 | 1 video, 1 Reddit | not observable | not observable | n/a | **High head / Med tail.** No GenMyo page exists. Create /feeling-lost-in-life targeting "with no purpose" and "what to do". |
| 6 | feeling disconnected from yourself (C8) | reddit 1, lukincenter 2, calm 3, bluesquarecounseling 4, drlesliehemedes 5, **clevelandclinic 6**, goodencenter 7, crossroadcounselor 8, **nhs.uk 9**, refreshpsychiatry 10 | Therapy practices, clinical DPDR pages | 1 Reddit | not observable | not observable | n/a | **High + YMYL.** Calm (B2C competitor) ranks #3. Possible, but the page must clearly separate everyday disconnection from dissociation and signpost care. |
| 7 | emotional check in (C5) | nyctherapeuticwellness 1 ("for adults"), newpath 2, tasshin 3, do2learn 4, pinterest 5, bgca 6, attachmentproject 7, reddit 8, thepathway2success 9, thethoughtco.in 10 | Worksheets/SEL for kids, therapy blogs | Pinterest, Reddit | not observable | not observable | n/a | **Med–Low for adult intent.** Only #1 serves adults. GenMyo's /emotional-check-in can win "for adults" with an interactive check-in and visual chart. |
| 8 | how to become more self aware (C3) | nickwignall 1, reddit 2, positivepsychology 3, tonyrobbins 4, youtube 5, medium 6, nicenews 7, wearebeloved 8, **quora 9**, starmeadowcounseling 10 | Expert blogs, UGC | 1 video, Reddit, Quora | not observable | not observable | n/a | **Med.** UGC (Reddit + Quora) in the top 10 means the content bar is beatable. |
| 9 | how to gain clarity in life (C10) | zenhabits 1, reddit 2, marieforleo 3, medium 4, linkedin (Chopra) 5, **quora 6**, tinybuddha 7, instagram 8, bemorewithless 9, ramenpotential 10 | Personal-dev blogs, UGC, social | Reddit, Quora, Instagram | not observable | not observable | n/a | **Low–Med.** Soft. /guided-reflection-clarity is a direct target. |
| 10 | busy but unfulfilled (C10) | coachforlife.in 1, gassho 2, facebook 3, pinterest 4, timesofindia 5, linkedin 6, medium 7, primaraldtv 8, reddit 9, coachforlife 10 | Small coach blogs, social posts | FB, Pinterest, Reddit | not observable | not observable | n/a | **Low (best in set).** No authority pages. /feeling-stuck-but-busy should be able to reach the top 5 (Estimated). |
| 11 | constantly overwhelmed (C9) | reddit 1, tcacounseling 2, mhanational 3, **nimh.nih.gov 4**, treatmyocd 5, youtube 6, hbsp.harvard 7, hbr 8, psychologytoday 9, verywellmind 10 | Clinical/authority | Reddit, video | not observable | not observable | n/a | **High.** Go after tails only. |
| 12 | ai journaling (C11) | reddit 1, mindsera 2, play.google (Reflection) 3, reflection.app 4, rosebud blog 5, dayora 6, mylifenote 7, myentries 8, aijournalapp 9, reneespace 10 | App homepages, vendor "best of" lists, app stores | Reddit #1 | not observable | not observable | **Yes.** Tavily "ai journaling app": Dayora, Rosebud press, Reflection, Mindsera, Life Note, Reflectly (App Store) | **Med–High.** Vendor-dominated. Every listicle is written by a competitor (Mindsera, Rosebud, Life Note, Reflection). GenMyo is in none of them. Target "free", "that writes back free", "no app". |
| 13 | ai journaling app (C11) | reddit 1, reflection.app 2, dayora 3, holstee 4, rosebud 5, mindsera 6, play.google 7, mylifenote 8, reneespace 9, memexlab 10 | Same | Reddit | not observable | not observable | Yes | Same as #12. Holstee is the one non-vendor list worth outreach. |
| 14 | rosebud alternative (C12) | reflection.app 1, soonlab (game) 2, reddit 3, lound 4, nilo (game) 5, architectapp 6, play.google 7, pixy 8, aicentralresources 9, summerengine (game) 10 | Vendor comparison pages. **~4 of 10 are about Rosebud AI game maker** | Reddit | not observable | not observable | **Partly.** Tavily "rosebud journal alternative" is all journaling: Glimmo, Lound, Life Note, Renée Space, Dayora, Reflection, USA Today 10Best | **High conversion, Low–Med difficulty.** /alternatives/rosebud should use "Rosebud *journal* / *AI journal* alternative" in the title and H1 to sidestep the game-engine ambiguity. |
| 15 | stoic journal app alternative (C12) | (Tavily) mylifenote 1, balancejournal 2, holstee 3, Play 4, App Store 5, getstoic 6, medium 7 … | Vendor comparisons, app stores | – | not observable | not observable | Tavily only | **Low–Med.** Only 2 dedicated comparison pages. /alternatives/stoic can compete. |
| 16 | guided reflection app (C12/C2) | Play (Reflection) 1, reflection.app 2, youtube (Reflection) 3, reddit 4, jotform 5, theliven 6, compnav 7, holstee 8, youtube 9, reflection.app/premium 10 | **Reflection.app owns 5 of 10** | 2 videos | not observable | not observable | **Yes.** Tavily adds FutureNote "7 best self-reflection apps", Child Mind Institute "Mirror" app, Rosebud list | **Med.** Reflection.app owns the term, but Reddit "any apps that actually help with emotional overwhelm and self-reflection" (#4) is an open conversation to join. Note the **name collision: Child Mind Institute's "Mirror" journaling app** vs "The Mirror Project". |
| 17 | whatsapp journaling (C13) | reddit 1, lifehacker 2, news.ycombinator 3, medium 4, pausa.co 5, quora 6, instagram 7, youraijournal 8, faq.whatsapp 9, nagmelater 10 | DIY how-tos, Show HN, tiny vendors | Reddit, Quora, IG | not observable | not observable | **Yes.** Tavily: Journey (blog.journey.cloud "Chat with your Journey journal on WhatsApp") #1, HN, Lifehacker, Your AI Journal, Reddit, Pausa | **Highest-fit, softest SERP.** Competitors: Journey (WhatsApp integration), Pausa, Your AI Journal ($29.99/yr per Tavily answer), plus Today Has Been / Rory / Purpose Quest (WS). Tavily's AI answer **names Lifehacker, Journey and Your AI Journal, not GenMyo**, so there is a direct GEO gap. |
| 18 | employee wellbeing platform (B1) | wellness360 1, **gartner 2**, wellsteps 3, bamboohr 4, peopleinsight 5, fitonhealth 6, allianzcare 7, motivosity 8, corehealth 9, linkedin 10 | Vendor homepages, review aggregators, listicles | – | not observable | not observable | **Yes** (Tavily: Gartner, Everstage, Wellness360, People Insight, Motivosity, BambooHR, WellSteps, FitOn) | **High.** Not winnable organically near-term. Get listed on Gartner Peer Insights, People Insight "60 apps", Capterra and the UK listicles (GoJoe, Champion Health). None of the brief's named B2B competitors (Unmind, Spring, Headspace for Work, Calm Business, Modern Health, Wellhub, Lyra, Kona, Thryve, Yulife) rank top 10 here. The SERP is owned by wellness-challenge platforms and HR suites. |
| 19 | employee wellness programs (B4) | opm.gov 1, risepeople 2, pmc.ncbi 3, uagc.edu 4, patientcarelink 5, shrm 6, workhuman 7, cyfn.ca 8, wellable 9, dol.gov 10 | Gov, edu, research, HR publishers | – | not observable | not observable | n/a | **Very high, low intent.** Skip the head term. |
| 20 | corporate wellbeing platform (B1) | gartner 1, wellness360 2, corehealth 3, personifyhealth 4, gopivotsolutions 5, flimp 6, myshyft 7, vibly 8, betterme 9, peopleinsight 10 | Same | – | not observable | not observable | n/a | **High.** Same play as #18. |
| 21 | anonymous employee wellbeing survey (B5) | surveymonkey 1, workhuman 2, bamboohr help 3, **reddit "is an employee survey really anonymous?" 4**, dradeolamead 5, webmdhealthservices 6, thehappinessindex 7, workl 8, teamazing 9, **shrm "How anonymous is that survey?" 10** | Survey vendors, HR guidance, distrust threads | Reddit | not observable | not observable | n/a | **Med. Strong angle.** Two of 10 results are about *distrust* of anonymity. A GenMyo page explaining aggregate-only reporting (with thresholds and what HR never sees) answers that directly. |
| 22 | eap alternatives (B6) | alternativeseap 1, talkspace business 2, cabana 3, samatahealth 4, **springhealth 5**, shortlister 6, sonder 7, meditopia 8, **lyrahealth 9**, heycompono 10 | Vendor "why us vs EAP" pages | – | not observable | not observable | n/a | **Med.** Spring Health and Lyra (named competitors) rank. A non-clinical "EAP complement: why 95% don't use it" page is differentiated. Do not claim clinical equivalence. |
| 23 | whatsapp employee engagement (B7) | teamazing 1, workproud 2, researchgate 3, gomintor 4, reddit 5, bowaba 6, joinblink 7 (risks), linkedin 8, leap10x 9 (blue-collar), slashdot 10 | Comms vendors, research, risk posts | Reddit | not observable | not observable | n/a | **Low–Med. B2B P0.** No *wellbeing* vendor ranks. GenMyo can own "WhatsApp employee wellbeing check-ins". |
| 24 | employee wellbeing for remote teams (B10) | (Tavily) **wellhub 1**, wellable 2, shrm 3, wellsteps 4, rewardgateway 5, chapmaninstitute 6, targetcare 7, indeed 8 … | Vendor blogs, HR guidance | – | not observable | not observable | Tavily only (Firecrawl 429) | **Med.** Wellhub (named competitor) at #1. Add a remote/distributed-teams section to /for-business. |
| 25 | Brand: "genmyo" | (Tavily) **genmyo.ai 1**, genmyo.ai/privacy 2, Gen-Myo Niseko chalet 3, Instagram (Elihu Genmyo Smith, Zen teacher) 4, Wikipedia Ono Genmyo 5, scam.sg GENMYO PTE LTD 6, recordowl 8, Gemmyo jewellery 10 | Brand + collisions | – | – | – | Tavily only | Brand is #1 but shares the SERP with a Japanese chalet, two Zen figures and a jewellery brand. An Organization schema, `sameAs` links and a Wikidata entry would help disambiguation. |
| 26 | Brand: "genmyo mirror project" | genmyo.ai 1, linkedin.com/company/genmyo 2, genmyo.ai/how-it-works 3, then DIY "smart mirror" projects | Brand | – | – | – | Tavily only | Owned. Note the generic "Mirror Project" collision (EURIX, smart-mirror DIY). |

**genmyo.ai index visibility (`site:` check).** Firecrawl `site:genmyo.ai` failed (HTTP 429) and remains Unknown via Google. WebSearch with domain restricted to genmyo.ai returned **only 2 URLs** (`/` and `/blog`) for two different topical queries. Tavily surfaced `/`, `/privacy` and `/how-it-works` for brand queries. Third-party mentions found: wellfound.com/company/genmyo and linkedin.com/company/genmyo. **No ranking cluster pages (/feeling-stuck-in-life, /ai-journaling, /alternatives/rosebud etc.) appeared in any engine sample.** This suggests weak indexing or weak authority for the 40+ content routes. Verify in Search Console (Coverage + Performance).

**Named-competitor presence across the 24 non-brand SERPs (count of SERPs where seen):**

| Competitor | B2C SERPs seen | Notes |
|---|---|---|
| Reflection.app | 6 (ai journaling, ai journaling app, rosebud alt., guided reflection app ×5 slots, guided self reflection app) | Strongest B2C SEO competitor: homepage, Play, App Store, YouTube and comparison pages |
| Rosebud | 4 | Own blog listicles plus Play listing |
| Mindsera | 3 | "7 best AI journaling apps 2026" ranks #2 for "ai journaling" |
| Life Note (mylifenote.ai) | 4 + WS | Mass "X alternative" and "best AI journaling" programme. The SEO playbook to beat. |
| Calm | 3 (guided self reflection, feeling disconnected, emotional check-in via WS) | Blog content, not the product |
| Day One | 1 (guided self reflection #10) | "300+ questions" post |
| Stoic | 1 (own brand) | – |
| Reflectly | 1 (App Store, Tavily) | – |
| How We Feel, Wysa, Headspace, Jour, Untold | 0 in sampled SERPs | – |
| Journey (journey.cloud) | 1: **#1 on Tavily for "whatsapp journaling"** | Direct WhatsApp competitor |
| B2B: Spring Health, Lyra | 1 each (eap alternatives) | – |
| B2B: Wellhub | 1 (#1 remote teams) | – |
| B2B: Unmind, Headspace for Work, Calm Business, Modern Health, Thryve, Yulife, Kona | 0 in sampled top 10s (Modern Health and Yulife appear in WS for "measure employee wellbeing") | B2B SERPs are owned by wellness-challenge platforms and HR suites, not mental-wellbeing apps |

---

## 15. Content Gap Analysis

#### 5. Content gap analysis

##### 5.1 Format gap

| Format | GenMyo | Rosebud | Reflection.app | Mindsera | Day One | Unmind / Wysa | Gap? |
|---|---|---|---|---|---|---|---|
| Blog / guides | 2 posts + ~35 static cluster pages | 183 + 26 hubs | 71 + 135 | 58 | 315 + 235 | Blog / webinars | **Yes** (volume, dates, authors) |
| Comparison / vs / alternatives | 2 thin | ~15 listicles | 105 + 15 profiles | ≥4 long | 1 | - | **Yes** |
| "Best X" roundups | 0 | Many | /best-journaling-apps | 2 | - | - | **Yes** |
| Prompt / question library hub | 10 leaf pages, no hub | Prompt posts | 135 + 81 tag pages | 53 frameworks | Prompts | - | **Yes** (hub + taxonomy) |
| Interactive tool / quiz | /quiz, /emotional-check-in | - | - | - | Challenges | Wysa /quizzes, Unmind /roi | Partial (add B2B ROI) |
| Research / data | /100-conversations (method not public) | /science, /carebench | - | Science article | - | Wysa clinical-evidence, barometers; Unmind impact | **Yes** (methodology, downloadable) |
| Case studies | None | - | - | /reviews | - | Wysa 5, Unmind /case-studies | **Yes** (B2B) |
| Security / trust / AI-safety page | Trust pack (gated?), /privacy | HIPAA-aligned | Compliance on home | - | - | Unmind /security, /ai-trust-and-safety; Wysa /ai-safety | **Yes** (public URL) |
| Pricing page | None ("free" in FAQ) | Home (/pricing 404) | /pricing | Home | /pricing | Quote | Partial: a consumer "Is it free?" page plus B2B pilot pricing range |
| Author / expert pages | /team, /founders-story | 15 /author pages | 77 guide authors | - | Podcast | Named clinicians | **Yes** (bylines, reviewers) |
| Video | None observed | - | YouTube (#9 for guided reflection app) | - | Podcast | Webinars | **Yes** |
| Localization | English only | - | - | /de, /ja | - | - | Long-term (India: Hindi) |

##### 5.2 Journey (funnel) gap

| Stage | GenMyo coverage | Competitor coverage | Severity |
|---|---|---|---|
| Awareness ("feeling stuck", "self reflection questions") | Many pages, but thin static body and no hub; ranks for none | Rosebud hubs, publishers | **High** (pages exist, need depth and authority) |
| Consideration ("best ai journaling app", "guided reflection app", "is ai journaling private") | /free-ai-journaling, /is-ai-journaling-private, /ai-journaling-vs-therapy | Reflection FAQ/compare, Mindsera/Life Note roundups | **Critical** |
| Decision ("rosebud alternative", "X vs Y", pricing) | 2 alternative pages with stale facts | Life Note, Reflection 105 pages | **Critical** |
| B2B Consideration / Decision ("eap alternative", ROI, security, case studies) | One long /for-business page | Unmind /roi, /eap, /security; Wysa case studies; Spill EAP alternatives | **High** |
| Retention / advocacy | /stories, /100-conversations | Rosebud weekly reports; Day One challenges / podcast | Medium |

##### 5.3 Prioritised gap list

**Quick Wins** (0–4 weeks; edits or single pages)

| # | Gap | Covered by (evidence) | Why close it |
|---|---|---|---|
| QW1 | Fix /alternatives/rosebud facts: free plan ended, Bloom $12.99/mo or $107.99/yr, weekly caps. Retitle to "Rosebud journal alternative". | Reflection.app, Life Note pages state the free plan ended; help.rosebud.app usage limits | Accuracy (honesty rule) and higher intent post-free-plan-removal |
| QW2 | Fix /alternatives/stoic pricing ($9.99 is unverified; 3rd-party shows $6.99 Premium and $12.99 Premium+AI). Lead with "no streaks". | apppricinglab, Headway review; getstoic.com shows streaks/badges | Accuracy. Life Note owns #1 with a fuller page. |
| QW3 | Remove the "[needs source…]" placeholder on /for-business | Live page | Trust / E-E-A-T, buyer credibility |
| QW4 | Create the /reflection-questions hub (index) linking the 10 leaves + /guided-reflection-* | BetterUp, PositivePsychology own "self reflection questions" | A hub consolidates authority; leaves are currently orphan-ish |
| QW5 | Add a dated "last updated", author/reviewer and outbound citations to /ai-journaling-vs-therapy and /is-ai-journaling-private | Rosebud /author pages; PMC/ScienceDirect rank #2/#7 | Mindsera-style dated honesty gets AI citations |
| QW6 | Free-tier comparison table on /free-ai-journaling | Day One /pricing, Reflection /pricing, Mindsera home (Measured) | Captures "ai journal app free" (Reflection #3, Rosebud #4) |

**Strategic Builds** (1–3 months)

| # | Gap | Covered by | Why |
|---|---|---|---|
| SB1 | "Best AI journaling and reflection apps (2026)": Format 2, 6–7 real options, disclosure | Mindsera, Life Note, Rosebud listicles dominate | Highest commercial-investigation volume in the niche (Estimated) |
| SB2 | /alternatives/mindsera, /alternatives/day-one, /alternatives/reflection (Format 1), plus /compare/rosebud-vs-mindsera (Format 4) | Reflection.app 105 pages; Mindsera / Life Note vs-articles | Decision-stage capture |
| SB3 | B2B URL set: /for-business/eap-alternative, /for-business/security (public trust page), /for-business/ai-safety, /for-business/pilot (scope, cost range, timeline) | Unmind /eap, /security-at-unmind, /ai-trust-and-safety, /roi; Spill and Talkspace EAP-alternative pages | Buyers search these terms; one long page can't rank for all |
| SB4 | 100 Conversations: public methodology section + downloadable PDF + dataset summary (n, dates, coding method) | Wysa barometers / reports; Headspace 80+ publications; Unmind impact-and-evidence | Turns a proprietary claim into a citable research asset (link magnet, AI citation) |
| SB5 | "WhatsApp employee wellbeing" explainer and guide (privacy, Meta processor role, DPDP/GDPR, rollout) | Only directories (Thryve, WellHR) | Open lane where GenMyo is literally the category |

**Long-term** (3–6+ months)

| # | Gap | Covered by | Why |
|---|---|---|---|
| LT1 | Earned roundup inclusion (Zapier, Holstee, iTechGuides, Wirecutter-type) + G2/Capterra B2B listing | parse.gl: those domains feed AI answers. Unmind-alternative SERP = G2 / Gartner | AI-answer share |
| LT2 | Pilot case studies (anonymised, with consent) per buyer type | Wysa portfolio (employer, healthcare, public health) | B2B proof |
| LT3 | Regular dated blog cadence (2–4 per month) with author bylines | Rosebud 183, Day One 315 | Freshness and topical authority |
| LT4 | Hindi/regional-language reflection pages (India WhatsApp base) | Mindsera /de /ja | Differentiated, low competition (Estimated) |
| LT5 | Short video (YouTube): "what a 2-minute WhatsApp reflection looks like" | Reflection.app YouTube ranks #9 for "guided reflection app" | SERP video slot, social proof |

##### 5.4 Content calendar (Quick Wins)

| Target date | Item | Owner hint |
|---|---|---|
| 2026-11-07 | QW3 remove placeholder; QW1 Rosebud facts fix | Content |
| 2026-11-12 | QW2 Stoic facts fix + "no streaks" section linking /philosophy-streaks | Content |
| 2026-11-17 | QW6 free-tier comparison table on /free-ai-journaling | Content |
| 2026-11-24 | QW4 /reflection-questions hub page + breadcrumb update | Content + dev |
| 2026-12-01 | QW5 dates, bylines and citations on vs-therapy and privacy pages | Content |

**Success metrics:**
- GSC impressions for "rosebud journal alternative", "stoic app alternative", "guided reflection app" and "free ai journal".
- First appearance of genmyo.ai in the 22-query sample (re-run monthly).
- Count of AI-answer mentions (parse.gl-style or manual ChatGPT/Perplexity checks).
- /join starts from /alternatives/* (GA4).

### 15.1 Programmatic / thin-content check of GenMyo's templated page families

#### 7. Programmatic thin/duplicate check (GenMyo templated families)

**Method:** `curl` of the prerendered HTML (what crawlers get before JS) for 9 sampled pages. Lines of 4 or more words were extracted, and lines shared by all sampled pages were treated as sitewide boilerplate (Measured). JS-rendered output may contain more text; WebFetch saw about 1,300 words on /ai-journaling-vs-therapy. Verify with a rendered crawl.

| Page | Static text words | Unique (page-specific) words | Shared non-sitewide lines with sibling |
|---|---|---|---|
| /reflection-questions/feeling-stuck-at-work | 979 | 227 | 5 of 15 lines shared with siblings |
| /reflection-questions/after-a-breakup | 957 | 205 | 5 of 14 |
| /reflection-questions/sunday-night | 930 | 178 | 5 of 14 |
| /guided-reflection-morning | 849 | 149 | 2 of 10 vs -career |
| /guided-reflection-career | 851 | 151 | 2 of 10 |
| /philosophy-streaks | 850 | 150 | 2 of 10 |
| /philosophy-no-morning-routine | 847 | 147 | 2 of 10 |
| /feeling-stuck-in-life | 885 | 185 | 2 of 10 |
| /feeling-stuck-but-busy | 862 | 162 | 2 of 10 |

**Verdict:** **thin risk HIGH** in the static HTML.
- About 650–700 words of every page is the identical 13-question sitewide FAQ (plus FAQPage JSON-LD repeated on every URL).
- Unique body is **about 150–230 words**, below the guardrail of "300+ words of genuine content".
- /reflection-questions/* share about a third of their non-sitewide lines: the identical "Why use guided WhatsApp reflection?", "Free · No app setup required" and "Stop looping. Start reflecting." blocks.
- The positive: each /reflection-questions page has a distinct 6-question ItemList, an "anonymized excerpt", and "Last reviewed" plus "Methodology: Qualitative Analysis" labels. That is a Tier-1 (product-generated) evidence block, which is defensible if expanded.

**Recommendations:**
1. Expand each page's evidence block to 300+ unique words: context, why each question works, a sample 2-minute exchange, a related-state cross-link, and when to seek help.
2. Replace the repeated full FAQ with 3–4 page-specific FAQs. Keep the sitewide FAQ only on /how-it-works and home, and stop emitting identical FAQPage JSON-LD on 50+ URLs.
3. Cycle 8–15 semantic variants of the shared CTA and "Why WhatsApp" blocks.
4. Ensure the body content is in the prerendered HTML, not only in client JS.
5. Hold new families (e.g. more /reflection-questions/*) until the existing 10 clear the bar.
6. Hand a sample to `content-quality-auditor`.

---

## 16. Recommended SEO Site Architecture

*Skill: `site-structure-optimizer` (architecture mode, then linking mode). Phase 1 changes **no URLs**: it adds hubs, index pages and links. URL changes are only proposed for true duplicates, with 301 maps.*

#### 5. Site structure (site-structure-optimizer)

**Mode:** architecture first, then linking. **Site type:** small B2C SaaS/product marketing site with a content hub and a B2B landing (62 URLs). **Model:** flat hub-and-spoke, target depth of 3 or less.

##### 5a. Current state (Measured, crawl + linkgraph)

- **62 pages** crawled.
- Internal links: 1,014 total, about **16.4 per page** (Measured: 1014/62). Most of them are the same nav/footer set.
- Depth: depth 0 = 1, depth 1 = 15, depth 2 = 10, **unreachable = 36**. Max reachable depth is 2, and no important page is deeper than 3.
- Internal PageRank: the 15 nav/footer pages ≈ 0.052 each. The depth-2 hubs (`/feeling-stuck`, `/guided-reflection`) ≈ 0.0097. Orphans ≈ 0.0024.
- **Inbound counts:**
  - `/feeling-stuck`: 8 (emotional-check-in, feeling-disconnected, how-it-works, philosophy, and 4 orphaned reflection-questions pages)
  - `/guided-reflection`: 10
  - `/self-awareness`: 4
  - `/faq`: **1** (/join)
  - each blog post: **1** (/blog)
  - `/crisis`: 2

**Current tree (Measured):**
```
/ (L0)
├── Nav/footer, L1 (linked from all 62 pages): /how-it-works /for-business /partners /quiz /stories /join /philosophy
│     /privacy /terms /founders-story /emotional-check-in /100-conversations /for-good /blog /team
├── L2 via the "Guides on Inner Wellness & Growth" block (on /how-it-works, /philosophy, /emotional-check-in, /feeling-disconnected):
│     /feeling-stuck /guided-reflection /self-awareness /inner-alignment /quiet-wellness /feeling-disconnected
├── L2 others: /faq (from /join only)  /crisis (from /join, /for-business)  /blog/* (from /blog only)
└── ORPHANS (36, reachable only via sitemap.xml / llms.txt):
      /reflection-questions/* (10)   /guided-reflection-* (7)   /philosophy-* (6)
      /feeling-stuck-in-life /feeling-stuck-but-busy /feeling-stuck-in-your-20s /stuck-in-a-job
      /just-do-something-doesnt-work /knowing-what-you-want /languishing-vs-burnout-vs-depression
      /ai-journaling-vs-therapy /is-ai-journaling-private /free-ai-journaling
      /alternatives/rosebud /alternatives/stoic /linktree
```

**Scores (skill formulas, inputs Measured):**
- **Architecture score:** 100 − 10×36 orphans − 0 islands − 0 deep pages − 5×3 inconsistent URL-parent families (`/philosophy-*` vs `/philosophy`, `/guided-reflection-*` vs `/guided-reflection`, `/feeling-stuck-*` + `/stuck-in-a-job` vs `/feeling-stuck`, while `/reflection-questions/*` and `/alternatives/*` are nested) = **0/100** (floored).
  - Islands: none in the strict sense. `/reflection-questions/*` link out to the pillars ("Back to … Pillar"), but nothing links in, so they count as orphans.
- **Linking structure score:** 100 − 10×36 orphans − … = **0/100** (floored). The single cause is the missing hub→spoke links.
  - **Estimated post-fix score:** around 85–90, once orphans are 0 and the URL families stay inconsistent (−15).

**Anchor-text check (Measured, all anchors across 62 pages):**
- The top anchors are nav labels: "How It Works" 125, "For business" 125, "Home" 124, "GenMyo for Good" 64, "Our Philosophy" 63.
- CTA anchors: "Start your reflection on WhatsApp →" 41, "Reflect on WhatsApp - Free" 28.
- Generic anchors ("read more", "click here", empty) = 4. That passes.
- **Jargon anchors:** "Back to Guided Reflection Pillar" (6) and "Back to Feeling Stuck Pillar" (4) should be rewritten as "More guided reflection practices" / "Feeling stuck: the full guide".
- Descriptive contextual anchors into guides do exist ("What to Do When Feeling Stuck →", "A Guide to Inner Alignment →"), but only on 4 pages. Overall anchor score: **6/10** (Estimated).

##### 5b. Orphan disposition (linking mode)

| Orphan(s) | Disposition |
|---|---|
| `/guided-reflection-*` (7) | Keep and link from the `/guided-reflection` hub plus sibling links. |
| `/philosophy-*` (6) | Keep and link from `/philosophy`, using its "Read more essays" section. Flag a possible merge of `/philosophy-inner-alignment` into `/inner-alignment` (§6). |
| `/feeling-stuck-in-life`, `/feeling-stuck-but-busy`, `/feeling-stuck-in-your-20s`, `/stuck-in-a-job`, `/just-do-something-doesnt-work`, `/knowing-what-you-want`, `/languishing-vs-burnout-vs-depression` | Keep and link from `/feeling-stuck`. Flag the overlap pairs in §6. **Do not delete without GSC data.** |
| `/reflection-questions/*` (10) | Keep and link from a new `/reflection-questions` index page (currently there is no index URL; build one) and from the matching hub. |
| `/ai-journaling-vs-therapy`, `/is-ai-journaling-private`, `/free-ai-journaling` | Keep and link from `/faq`, `/privacy` (→ is-ai-journaling-private) and `/how-it-works`. These are strong commercial-intent pages. |
| `/alternatives/rosebud`, `/alternatives/stoic` | Keep and link from a new `/alternatives` index page and the footer ("Compare"). |
| `/linktree` | Recommend noindex and removal from the sitemap; social bios keep linking to it. Low value, decision needed. |

##### 5c. Recommended architecture: phase 1 keeps every URL (no migration risk)

```
/                                   L0  B2C home
├── /how-it-works   /quiz   /join   /stories   /faq          L1 (B2C core; add /faq to footer)
├── /guides                          L1  NEW index of all hubs (nav: "Guides")
│   ├── /feeling-stuck               L2  HUB → feeling-stuck-in-life, -but-busy, -in-your-20s, stuck-in-a-job,
│   │                                     just-do-something-doesnt-work, knowing-what-you-want, languishing-vs-burnout-vs-depression
│   ├── /guided-reflection           L2  HUB → guided-reflection-morning/-end-of-day/-weekly-review/-clarity/
│   │                                     -decision-making/-overwhelm/-career, /self-awareness
│   ├── /emotional-check-in          L2  HUB → /feeling-disconnected, /quiet-wellness, /inner-alignment
│   ├── /reflection-questions        L2  NEW index → 10 situation pages
│   └── /ai-journaling (hub idea; currently 308s to /emotional-check-in, so a decision is needed) → ai-journaling-vs-therapy,
│                                         is-ai-journaling-private, free-ai-journaling, /alternatives/*
├── /philosophy                      L1  HUB → 6 philosophy-* essays
├── About: /founders-story /team /100-conversations /for-good /blog(/*)     L1
├── /for-business                    L1  B2B hub (own header CTA "Book a pilot"; links /100-conversations, /privacy, /crisis policy)
│   └── /partners                    L2  (Guides/Mentors recruitment, linked from /for-business + footer)
└── Utility: /privacy /terms /crisis(noindex) /linktree(noindex)
```

**URL map (key rows):**

| Page | URL (keep) | Parent | Nav location | Priority |
|---|---|---|---|---|
| Guides index | `/guides` (new) | / | Header "Guides" | High |
| Feeling stuck hub | `/feeling-stuck` | /guides | Guides menu + footer | High |
| Guided reflection hub | `/guided-reflection` | /guides | Guides menu + footer | High |
| Reflection questions index | `/reflection-questions` (new) | /guides | Guides menu | Medium |
| Philosophy hub | `/philosophy` | / | Header | Medium |
| FAQ | `/faq` | / | Footer (missing today) | High |
| Alternatives index | `/alternatives` (new) | /guides | Footer "Compare" | Medium |
| For business | `/for-business` | / | Header (B2B) | High |

**Nav spec:**
- **Header (6 items):** How it works · Guides · Stories · Philosophy · For business · **[Start free →]** (CTA, rightmost). The logo links to `/`.
- **Footer columns:**
  - Product (How it works, Quiz, FAQ, Privacy)
  - Guides (Feeling stuck, Guided reflection, Emotional check-in, Reflection questions, Compare)
  - Company (Founder's story, Team, 100 Conversations, For Good, Blog)
  - Business (For business, Partners)
  - Legal (Terms, Crisis support)
- **Breadcrumbs:** visible on every guide and blog page, mirroring the hub (Home › Feeling stuck › Article).

**B2C / B2B separation:**
- Today `/for-business` shares the B2C nav, and the home page has a B2B section ("Wellbeing your people actually use.").
- Keep one domain. Give `/for-business` a B2B sub-nav (How it works for teams, What HR sees, Security, Pilot) and a B2B CTA.
- Keep B2B pages out of the B2C "Guides" hubs.
- **Phase 2 (optional, only with a 301 map):** consolidate flat-hyphen URLs into nested paths (`/philosophy/streaks`, `/guided-reflection/morning`, `/feeling-stuck/in-your-20s`) to make the parents consistent. **Not recommended now:** the gain is small and every move needs a 301 plus updates to the sitemap, llms.txt and internal links.

**Mermaid site map (current, with orphans):**
```mermaid
graph TD
  subgraph Nav["Nav/footer (all pages)"]
    H[Home] --> HIW[/how-it-works/]
    H --> FB[/for-business/]
    H --> PH[/philosophy/]
    H --> ECI[/emotional-check-in/]
    H --> BL[/blog/]
    H --> J[/join/]
    H --> Q[/quiz/]
  end
  subgraph Hubs["L2 hubs (from 4 pages)"]
    HIW --> FS[/feeling-stuck/]
    HIW --> GR[/guided-reflection/]
    PH --> SA[/self-awareness/]
    ECI --> FD[/feeling-disconnected/]
    ECI --> IA[/inner-alignment/]
    BL --> BP1[/blog/conversation-after-workshop/]
    BL --> BP2[/blog/100-honest-conversations/]
    J --> FAQ[/faq/]
  end
  subgraph Orphans["ORPHANS: 0 inbound links (36)"]
    RQ[/reflection-questions/* x10/]
    GRS[/guided-reflection-* x7/]
    PHS[/philosophy-* x6/]
    FSS[/feeling-stuck-* + stuck-in-a-job + 3 more x7/]
    AIJ[/ai-journaling-vs-therapy, is-ai-journaling-private, free-ai-journaling/]
    ALT[/alternatives/rosebud, /alternatives/stoic/]
    LT[/linktree/]
  end
  RQ -. "one-way: Back to … Pillar" .-> GR
  RQ -.-> FS
```

##### 5d. Contextual link plan (source → target, anchor). Every target was verified 200 in the crawl.

| # | Source | Target | Anchor | Priority |
|---|---|---|---|---|
| 1 | /feeling-stuck | /feeling-stuck-in-life | why you feel stuck in life | P0 |
| 2 | /feeling-stuck | /feeling-stuck-but-busy | stuck but busy | P0 |
| 3 | /feeling-stuck | /feeling-stuck-in-your-20s | feeling stuck in your 20s | P0 |
| 4 | /feeling-stuck | /stuck-in-a-job | stuck in a job you've outgrown | P0 |
| 5 | /feeling-stuck | /languishing-vs-burnout-vs-depression | languishing vs burnout vs depression | P0 |
| 6 | /guided-reflection | /guided-reflection-morning | morning reflection questions | P0 |
| 7 | /guided-reflection | /guided-reflection-end-of-day | end-of-day reflection questions | P0 |
| 8 | /guided-reflection | /guided-reflection-weekly-review | 10-minute weekly review | P0 |
| 9 | /guided-reflection | /reflection-questions (new index) | reflection questions for specific moments | P0 |
| 10 | /philosophy | /philosophy-streaks | why we don't do streaks | P1 |
| 11 | /philosophy | /philosophy-no-morning-routine | you don't need a 5 AM routine | P1 |
| 12 | /faq | /ai-journaling-vs-therapy | AI journaling vs therapy | P1 |
| 13 | /privacy | /is-ai-journaling-private | is AI journaling private? | P1 |
| 14 | /how-it-works | /free-ai-journaling | journal with AI for free, no app | P1 |
| 15 | /emotional-check-in | /reflection-questions/sunday-night | Sunday night anxiety questions | P1 |
| 16 | /blog/what-a-hundred-honest-conversations-taught-us | /feeling-stuck | feeling stuck guide | P1 |
| 17 | /100-conversations | /for-business | GenMyo for teams | P2 |
| 18 | /blog/the-conversation-after-the-workshop | /for-business | wellbeing after the workshop, for teams | P2 |
| 19 | footer (sitewide) | /faq, /guides, /alternatives | FAQ / Guides / Compare | P0 |
| 20 | each spoke | its hub + 2 siblings | descriptive titles (replace "Back to … Pillar") | P0 |

---

#### 6. Cannibalization clusters (titles/H1/H2 Measured; overlap judgment Estimated; check GSC queries before merging)

| Cluster | URLs (title) | Overlap evidence | Recommendation |
|---|---|---|---|
| Feeling stuck (general) | `/feeling-stuck` ("Feeling Stuck? The Practical Guide…"), `/feeling-stuck-in-life` ("Why You Feel Stuck in Life…"), `/blog/what-a-hundred-honest-conversations-taught-us` ("…About Feeling Stuck") | The /feeling-stuck description says "why you feel stuck in life", the exact head term of the second page. | Make `/feeling-stuck` the pillar for the head term, and retarget `/feeling-stuck-in-life` to "stuck in life at 30/40 / life direction", or merge it with a 301 (decision needed). The blog post links to the pillar. |
| "Just do something" | `/feeling-stuck` H2 "Why does forcing yourself to 'just do something' fail?" vs `/just-do-something-doesnt-work` | Same subtopic. | Shorten the section on the pillar to a summary plus a link to the spoke. |
| Career / work | `/stuck-in-a-job`, `/reflection-questions/feeling-stuck-at-work`, `/guided-reflection-career`, `/reflection-questions/before-a-career-change` | 4 pages on career stuckness. | Make `/stuck-in-a-job` the article and the question pages the tools; cross-link them and differentiate the titles (questions vs guide). Consider merging `/guided-reflection-career` into `/reflection-questions/before-a-career-change`. |
| Inner alignment | `/inner-alignment` ("What is Inner Alignment & How to Feel Aligned Again") vs `/philosophy-inner-alignment` ("Inner Alignment: The Core of The Mirror Project") | Same head term, both thin (950 / 924 words with 667 of FAQ). | **Merge `/philosophy-inner-alignment` into `/inner-alignment` with a 301** (strong candidate), or retitle it "Why GenMyo is built around inner alignment" and noindex it. |
| Philosophy | `/philosophy` (H2 "Why doesn't GenMyo give advice or use streaks?"; description "Wellness got loud") vs `/philosophy-streaks`, `/philosophy-why-wellness-got-loud` | The hub answers the spokes' questions inline. | Keep the hub summaries short and link out. Spoke titles are distinct enough. |
| Overwhelm / decision / sleep | `/guided-reflection-overwhelm` vs `/reflection-questions/overwhelmed`. `/guided-reflection-decision-making` vs `/reflection-questions/before-a-big-decision`. `/guided-reflection-end-of-day` ("…for Better Sleep") vs `/reflection-questions/cant-sleep` | Three parallel pairs: a "guided reflection" format vs a "reflection questions" format on the same need. | Decide on **one format per need**. Recommended: keep `/reflection-questions/*` as the question-list format and turn each `/guided-reflection-*` into a practice/how-to, or 301 the weaker of each pair once GSC data is in. Flag for decision. |
| Disconnected | `/feeling-disconnected` vs `/reflection-questions/feeling-numb` ("Feeling Numb or Disconnected") | Shared modifier. | Cross-link them. Retitle the questions page "Feeling numb: reflection questions". |
| AI journaling | `/free-ai-journaling`, `/ai-journaling-vs-therapy`, `/is-ai-journaling-private` (orphans), while `/ai-journaling` and `/whatsapp-journaling` **308 → `/emotional-check-in`** | The redirects send "AI journaling" intent to a check-in page, while a dedicated AI-journaling page sits orphaned. | Point `/ai-journaling` → `/free-ai-journaling` (or a new AI-journaling hub) instead. Decision needed: the redirects live in `vercel.json`. |
| Guided reflection | `/guided-reflection` hub vs `/how-it-works` (title "…3 Steps, 2 Minutes, in WhatsApp") vs home (title "AI Guided Reflection on WhatsApp") | Home and hub both target "guided reflection". | Home targets "AI guided reflection on WhatsApp" (product). The hub targets "guided reflection questions / how to do guided reflection" (informational). Make the titles show that split. |

**Coordinator additions to the architecture:**
- **`/for-business/*` sub-tree** for B2B search demand, all linking up to `/for-business` and converting to the pilot call:
  - `/whatsapp-wellbeing`
  - `/eap-alternative`
  - `/anonymous-wellbeing-check-ins`
  - `/measuring-employee-wellbeing`
  - `/security`
  - `/pilot`
- **`/whatsapp-journaling` as a real page.** It currently 308s to `/emotional-check-in`. Remove that redirect only once a dedicated page exists. This is the single most product-specific B2C term.
- **`/research` hub.** `/100-conversations` plus future dated findings, each with a methods box.
- **`/alternatives` index.** Rosebud, Stoic, Mindsera, Day One and Reflection, plus `/best-ai-journaling-apps` with a disclosure.

---

## 17. Topical Authority and Content Strategy

**Principle.** GenMyo shouldn't become a generic wellness listicle site. It already has about 45 content URLs; most are orphaned and roughly 70% boilerplate. **Fix and connect before you publish more:**
1. Repair the existing clusters: hub links, unique content, remove the global FAQ, real breadcrumbs.
2. Add a **small** set of high-intent pages tied to the product.
3. Build citable first-party research.

The six topic hypotheses from the brief, validated against the evidence:

| Cluster (pillar) | Validated? | Evidence | Verdict |
|---|---|---|---|
| 1 Self-reflection (`/guided-reflection` + `/self-reflection-questions` hub) | ✅ | Large Autocomplete tail; SERP has no product that *does* guided reflection | Core. Build the hub over the 10 orphaned question pages |
| 2 Feeling stuck (`/feeling-stuck`) | ✅ (long tail) | Head term is clinical/government-heavy (SAMHSA, NHS); age and career variants are soft | Keep; consolidate overlaps (§6 cannibalisation) |
| 3 Emotional awareness (`/emotional-check-in`) | ✅ | Adult intent is under-served (kids/SEL SERP) | Core; fix the 68% claim first |
| 4 Inner wellness (`/quiet-wellness`, `/inner-alignment`, `/philosophy-*`) | ⚠️ Low demand | Few autocomplete signals; mostly brand-philosophy pages | Merge `/inner-alignment` + `/philosophy-inner-alignment`; keep the rest as brand/trust content, not acquisition |
| 5 AI and guided reflection (`/whatsapp-journaling`, `/free-ai-journaling`, `/alternatives/*`) | ✅ **Highest conversion** | Commercial and comparison intent; Rosebud free-plan change | Priority acquisition cluster |
| 6 Business wellbeing (`/for-business/*`) | ✅ (specific tails only) | "whatsapp employee engagement", "anonymous wellbeing survey", "eap alternatives"; head terms owned by Gartner/G2 | Build 4–6 focused pages + earn G2/Capterra listings |

### 17.1 Editorial opportunity matrix: 25 ranked opportunities (rows 23–25 added from the demand research in §7.2; by demand they rank first)

Priority is Estimated, from the §8 weighted scores plus effort. "Evidence" names the research artefact. Every page follows the same rules:
- A 25–50-word answer block in the first 100 words.
- One CTA: `/join` for B2C, the pilot call for B2B.
- No clinical promises.
- A dated byline.

| # | Proposed headline | Primary keyword | Secondary / long-tail | Intent | Audience | Objective | Differentiating angle | Search competition (observed) | AI citation potential | Internal links | Product page / CTA | Priority | Evidence |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | Guided Reflection on WhatsApp: How It Works (and Why No App) | whatsapp journaling | guided reflection whatsapp, journaling on whatsapp, ai reflection whatsapp | Solution/Product | S2, S1 | Own the category | Only purpose-built guided-reflection product in the SERP | Low (Lifehacker, HN, Reddit, small vendors) | **High**: Claude answered "no consumer WhatsApp product" (false negative) | /how-it-works, /join, /privacy | /join "Start your first reflection" | **P0** | §7 C13; §11 test |
| 2 | Rosebud Journal Alternative (2026): Free, No App, Honest Comparison | rosebud journal alternative | rosebud free alternative, rosebud app alternative | Commercial | S2 | Capture switchers | Free and WhatsApp-native; dated, sourced facts; "where Rosebud is better" section | Low-Med | High (comparison shape) | /alternatives, /best-ai-journaling-apps, /join | /join | **P0** (refresh) | §13 QW1 |
| 3 | Best AI Journaling & Self-Reflection Apps (2026), with Our Bias Disclosed | best ai journaling app | best journaling app free, ai journal app review | Commercial | S2 | Enter the list AI answers copy | Disclosure line; 6–7 real options incl. non-AI; "when not to use GenMyo" | Med (vendor listicles only) | **High**: AI answers cite listicles | /alternatives/*, /free-ai-journaling | /join | **P0** | §13 SB1; §12 citations |
| 4 | Busy but Unfulfilled? Why It Happens and 5 Questions to Ask Yourself | busy but unfulfilled | why do i feel empty even when life is good | Problem-aware | S1 | Top-of-funnel in exact ICP language | Question-led; ends in a 2-minute reflection | **Low** | High (question) | /feeling-stuck hub, /guided-reflection-clarity | /join | **P0** (expand existing `/feeling-stuck-but-busy`) | §7 C10 |
| 5 | Free AI Journal That Writes Back (No App, No Card) | ai journal app that writes back free | ai journaling app free, free ai journaling | Commercial/BOFU | S2 | Convert free-seekers | Free-tier comparison table (Day One, Reflection, Mindsera, Rosebud trial) | Med | Med-High | /best-ai-journaling-apps | /join | **P0** (refresh `/free-ai-journaling`, de-orphan) | §13 QW6 |
| 6 | Emotional Check-In Questions for Adults (Printable + 2-Minute Version) | emotional check in questions for adults | emotional check in chart for adults | Solution | S3 | Win the adult gap | Adult-specific; optional WhatsApp version | Med (kid-skewed) | High (list) | /emotional-check-in | /join | **P1** (add section to existing page) | §7 C5 |
| 7 | Self-Reflection Questions: 60+ Questions by Situation (hub) | self reflection questions for adults | for personal growth, for journaling, daily | Solution | S1–S4 | Hub for 10 orphaned question pages | Situational (breakup, decision, career, Sunday night) | Med-High | High (list) | all `/reflection-questions/*` | /join | **P1** (new hub) | §13 QW4; §16 |
| 8 | Alternatives to Journaling If You Hate Writing | journaling alternatives | alternative journaling methods | Solution | S2 | Capture lapsed journalers | No blank page, no streaks, conversational | Unknown (not sampled) | High | /philosophy-streaks, /whatsapp-journaling | /join | **P1** | §7 C14 |
| 9 | Is AI Journaling Private? What Happens to Your Words | is ai journaling private | is ai journaling safe | Solution | S2 | Remove the privacy objection | Plain-language data flow, processor list, deletion SLA | Med (Reflection /faq #5) | **High** | /privacy, /join | /join | **P1** (refresh, de-orphan) | §11; §22 #18–19 |
| 10 | AI Journaling vs Therapy: When Each Helps (Reviewed by a Clinician) | ai journaling vs therapy | ai journaling for mental health | Comm. investigation | S2, S3 | Trust + safe positioning | Named credentialed reviewer; clear "not therapy" boundary | Med (Rosebud #6, PMC #2) | High | /crisis (signpost), /privacy | /join | **P1** (refresh + reviewer) | §11 rec 7 |
| 11 | Feeling Stuck in Your Career: Questions That Actually Help | feeling stuck in life and career | why do i feel stuck in my career, stuck in a job | Problem-aware | S1 | Long tail of the stuck cluster | Career-specific reflection sequence | Med | High | /feeling-stuck hub, /stuck-in-a-job | /join | **P1** (merge `/guided-reflection-career` + `/stuck-in-a-job` if overlapping) | §6 cannibalisation |
| 12 | Feeling Lost in Life With No Purpose: A Gentle Starting Point | feeling lost in life with no purpose | feeling lost in life what to do | Problem-aware | S4 | Fill a missing page | Non-clinical, question-led; signpost help | High (SAMHSA, Greater Good) | Med | /knowing-what-you-want | /join | **P2** | §7 C7 |
| 13 | How to Understand Your Emotions (Including If No One Taught You) | how to understand my emotions | as a man, how to know my emotions | Problem-aware | S3 | Emotion literacy | Affect-labelling explained simply, with citations | High | Med-High | /emotional-check-in | /join | **P2** | §7 C4 |
| 14 | Stoic Alternative Without Streaks or Badges | stoic journal app alternative | stoic app alternative | Commercial | S2 | Switchers | Verified pricing; "no streaks" proof | Low (2 dedicated pages) | Med | /philosophy-streaks | /join | **P1** (refresh) | §13 QW2 |
| 15 | What We Learned From 108 Guided Reflections (Methods Included) | (brand/research) | wellness research report | Research | Media, AI engines | Citable first-party asset | Public method, limitations, aggregate CSV | n/a | **High** (first-party data) | /research hub, blog | /join | **P1** | §11 rec 6; §22 #2–6 |
| 16 | WhatsApp Employee Wellbeing: A Practical Guide for HR (Privacy, Rollout, Measurement) | whatsapp employee engagement | whatsapp for employee engagement, blue-collar | Solution (B2B) | HR, frontline | Own the B2B lane | Aggregate-only reporting; processor/DPDP/GDPR FAQ | **Low-Med** | High | /for-business, /for-business/security | Pilot call | **P0 (B2B)** | §8.2 |
| 17 | EAP Alternatives (and Complements) for Startups and Small Teams | eap alternatives | modern eap alternatives, average eap utilisation rates | Commercial (B2B) | HR, founders | BOFU B2B | Positioned as **non-clinical complement**; cited utilisation data | Med (Spring, Lyra, Talkspace) | High | /for-business/pilot | Pilot call | **P1 (B2B)** | §13 SB3 |
| 18 | Anonymous Wellbeing Check-Ins: How Aggregate-Only Reporting Works | anonymous employee wellbeing survey | how to measure employee wellbeing | Solution (B2B) | P&C managers | Answer the "is it really anonymous?" objection | Published minimum cohort size + suppression rules | Med | High | /for-business | Pilot call | **P1 (B2B)** | §3 personas; §22 #20 |
| 19 | Employee Wellbeing Survey Questions (and Why Surveys Alone Miss Things) | employee wellbeing survey questions | staff wellbeing survey questions | Solution (B2B) | P&C managers | B2B traffic magnet | Reflection prompts vs surveys | High-Med | Med | /for-business/anonymous-wellbeing-check-ins | Pilot call / trust pack | **P2 (B2B)** | §7 B36–B39 |
| 20 | GenMyo for Business: Security & Data Handling | (navigational/trust) | - | Trust (B2B) | Procurement | Remove buyer objection | Processor list, retention, cohort thresholds | n/a | Med | /for-business | Pilot call | **P1 (B2B)** | §13 SB3 |
| 21 | Daily Reflection Questions for Adults (Morning, Evening, Weekly) | daily reflection questions for adults | day reflection questions, end of day | Solution | S1 | Consolidate 3 orphaned guided-reflection pages | One strong page vs 3 thin | Med | High (list) | /guided-reflection | /join | **P2** (consolidate) | §6 cannibalisation |
| 22 | Why Do I Feel Disconnected From Myself? (Non-Clinical Guide) | feeling disconnected from yourself | feeling distant from yourself | Problem-aware | S3 | Keep existing page safely | Non-clinical framing; clear signposting; exclude dissociation terms | High + YMYL | Med | /emotional-check-in, /crisis | /join | **P3** (safety review) | §7 C8 |
| 23 | **How to Stop Overthinking: A 2-Minute Guided Reflection** (+ Hindi version) | how to stop overthinking | …at night, …negative thoughts, 3-3-3 rule for overthinking, overthinking meaning in hindi | Problem-aware | S1, S5 (India-first) | Capture the largest fit demand | Question-led technique; no clinical claims; ends in a WhatsApp reflection | Med-High (books, psych publishers) | **High** (PAA questions) | /feeling-stuck, /guided-reflection-overwhelm, /reflection-questions/cant-sleep | /join | **P0** (added after §7.2) | Trends IN: overthinking top topic; PAA §10.3 |
| 24 | **How to Start Journaling (Without the Blank Page)** | how to start journaling | for beginners, what to write, 3-3-3 journaling method, journaling prompts | Solution-aware | S2 | Catch rising demand | Start with one question; WhatsApp option | Med | **High** (how-to) | /whatsapp-journaling, /journaling-alternatives, /reflection-questions | /join | **P0** (added after §7.2) | Trends IN +1,950%, SG Breakout |
| 25 | **Signs of Burnout: A Non-Clinical Self-Check** + **Workplace Burnout: What HR Can Measure Without Reading Messages** | signs of burnout / workplace burnout | five symptoms of burnout, how to tell if I'm burnt out, burnout at work | Problem-aware / B2B | S1 + HR | Bridge B2C and B2B | Self-check plus signposting; aggregate-only for employers | High (health publishers) | Med-High | /languishing-vs-burnout-vs-depression, /for-business | /join · pilot call | **P1** (added after §7.2) | Trends IN ~76; SG #1 topic |

**Don't publish:** generic "wellness tips" listicles, crisis or clinical-treatment pages, or programmatic location pages before the market is confirmed.

### 17.2 Comparison-page plays and data records (page-play-builder)

#### 6. Comparison-page plays (page-play-builder, comparison mode)

Positioning input (User-provided via brief and site): free, WhatsApp-native, question-led guided reflection; no app, account, or streaks; private; not therapy.

##### 6.1 Claim-accuracy audit of the existing pages

| Page | Claim on GenMyo page | Current evidence | Verdict |
|---|---|---|---|
| /alternatives/rosebud | "Limited free tier, $12.99/month" | Rosebud home: Bloom $12.99/mo, $107.99/yr; CTA "Start free trial". Reflection.app and Life Note (3rd-party): no free plan since 30 Sep 2026. Help docs link "Changes to the Free Plan". | **Outdated.** Say "Free trial; paid plans from $12.99/mo or $107.99/yr (as of Nov 2026)" and link the source |
| /alternatives/rosebud | "Requires sign-up and a tour" | Sign-up + app download confirmed. "Tour" not verified. | Drop "tour" or flag `[needs source]` |
| /alternatives/rosebud | "Web, iOS, Android app" | App badges and web sign-up on home | OK |
| /alternatives/rosebud | Rosebud has "mood tracking on interactive calendars", "habit tracker grids", "desktop dashboards" | Home lists weekly reports, goals and patterns; calendar/habit grids not confirmed on home | `[needs source]` |
| /alternatives/rosebud | GenMyo "100% free" | GenMyo FAQ: free, no card | OK, but add "free to start" plus any limits, to stay consistent with the B2B pilot cost |
| /alternatives/stoic | "Free basic / $9.99 month" | Official site lists no price. 3rd-party: Premium about $6.99/mo or $39.99/yr; Premium+AI about $12.99/mo or $99.99/yr (varies by region) | **Unverified / likely inaccurate.** Use a range with source and date, or "paid tiers via app store" |
| /alternatives/stoic | Streaks and points | Home: "Streaks, badges, and milestone rewards" | OK (say "badges", not "points") |
| /alternatives/stoic | "Static templates & buttons" interaction | Home: AI features that personalise responses (optional) | **Misleading.** Acknowledge optional AI. |
| /alternatives/stoic | "Industry gold standard" | Subjective | Soften or source |
| Both | Comparison tables have only 4 rows | Competitor norm: 12–16 rows (Reflection, Mindsera) | Expand: privacy/AI training, memory, voice, export, data deletion, crisis scope, languages, best-for |

##### 6.2 Competitor data records (single source of truth, reuse across pages)

```yaml
competitor: Rosebud
url: https://www.rosebud.app/
positioning: "Accelerate your personal growth with the world's best AI journal"  # Measured 2026-11-03
pricing:
  bloom_monthly: "$12.99/mo"            # Measured, rosebud.app home
  bloom_annual: "$107.99/yr (~$8.99/mo)" # Measured, rosebud.app home
  thrive: "larger weekly AI budget; iOS/Play only"  # Measured, help.rosebud.app/ai-analysis/usage-limits
  free_plan: "ended 2026-09-30; free trial"  # 3rd-party (reflection.app compare page, blog.mylifenote.ai/rosebud-review) -> confirm on help.rosebud.app 'Changes to the Free Plan' [needs source: official page]
usage_limits: "weekly AI usage budget, resets weekly"  # Measured, help doc
platforms: [web, iOS, Android]  # Measured
account_required: true          # Measured (sign-up CTAs)
strengths: [long-term memory across entries, voice journaling, guided IFS/CBT journals, named expert endorsements, HIPAA-aligned claim]
weaknesses: [paid after trial, weekly AI caps, app+account]
best_for: "people who want a long-term AI journal with memory and therapy-adjacent guided journals"
genmyo_best_for: "people who won't install another app and want a 2-minute question-led reflection in WhatsApp"
```

```yaml
competitor: Stoic
url: https://www.getstoic.com/
positioning: "Your Journal for a Healthier Mind"   # Measured
pricing: "not listed on site; ~$6.99/mo Premium, ~$12.99/mo Premium+AI (varies)"  # 3rd-party (apppricinglab.com/iap/apple/1312926037, makeheadway.com/blog/stoic-app-review) [needs source: official]
features: [morning/evening check-ins, prompts, quotes, streaks/badges, meditation/breathing, optional AI]  # Measured
trust: ["4.8 rating, 4M+ downloads", "YC S19", "TechCrunch"]  # Vendor-claimed
best_for: "people who like a structured, gamified daily routine with quotes and tracking"
```

```yaml
competitor: Mindsera
url: https://www.mindsera.com/
pricing: {free: "Curious (no AI)", paid: "Genius $14.99/mo or $129/yr"}  # Measured, home
features: [emotional analysis, chat with journal, 52+ mental-model frameworks, Big Five, voice, export]  # Measured
trust: ["80,000+ users (claimed)", "Guardian/Forbes logos (claimed)"]
best_for: "analytical thinkers who want frameworks and deep written analysis"
```

```yaml
competitor: Reflection.app
url: https://www.reflection.app/
pricing: {free: "Free Forever, unlimited entries", premium: "$8/mo or $5.75/mo annual, 7-day trial"}  # Measured, /pricing
features: [AI Coach follow-ups, Voice Call, Ask Your Journal, 100+ Guided Journeys, MCP]  # Measured
trust: ["4.8 / 3,000+ reviews", "ISO 27001, SOC 1/2, GDPR (claimed)"]
best_for: "people who want a full-featured journal app with guided programs and a strong free tier"
```

```yaml
competitor: Day One
url: https://dayoneapp.com/
pricing: {basic: "$0 (1 device)", silver: "$49.99/yr", gold: "$74.99/yr incl. AI"}  # Measured, /pricing
best_for: "long-term life logging with photos, sync, E2E encryption"
```

##### 6.3 Play A: refresh `/alternatives/rosebud` (Format 1, singular)

- **Keywords:** "rosebud journal alternative", "rosebud ai journal alternative", "free rosebud alternative", "app like rosebud without download". Avoid the bare "rosebud alternative", where game-maker results dominate.
- **Title:** "Rosebud Journal Alternative: Free, No App, Inside WhatsApp | GenMyo"
- **Outline:**
  1. TL;DR (2–3 sentences, dated "as of Nov 2026")
  2. Why people look for a Rosebud alternative (paid after trial, weekly AI caps, another app). Cite sources.
  3. What Rosebud does well (memory, voice, guided journals)
  4. 12-row table (platform, account, price, free option, AI memory, voice, export/delete, AI-training policy, streaks/notifications, crisis scope, languages, best for)
  5. Who should stay with Rosebud. Who should try The Mirror.
  6. "Switching": nothing to migrate, reply STOP/DELETE
  7. FAQ (FAQPage)
  8. CTA
- **Internal links:** /alternatives/stoic, the new /best-ai-journaling-apps, /is-ai-journaling-private, /how-it-works.
- **Blocker:** Confirm the free-plan change on Rosebud's own "Changes to the Free Plan" page before publishing.

##### 6.4 Play B: `/best-ai-journaling-apps` (Format 2, plural / roundup)

- **Keywords:** "best ai journaling apps 2026", "ai journal app free", "best guided reflection app".
- **Rule:** 6–7 real options with GenMyo first and a disclosure ("We built The Mirror, so we're not neutral", the Reflection.app pattern).
- **Options:** The Mirror (GenMyo), Rosebud, Reflection, Mindsera, Day One, Stoic, Life Note. Optionally Apple Journal as the free baseline.
- **Outline:**
  1. Criteria framework (friction, privacy/training, price/free tier, AI depth, memory, scope/safety)
  2. Summary table
  3. One section per app with honest best-for
  4. Recommendations by use case ("no app", "therapy-adjacent", "analytical", "life logging")
  5. FAQ
  6. Date-stamped update log
- **Data:** All from the §6.2 records. Anything unverified is flagged `[needs source]` and must not ship.
- **Guardrail:** Do not create multiple near-duplicate year-variant URLs (Life Note's the-6-, -7-, -8-best… cannibalisation). Use one evergreen URL with a dated update.

##### 6.5 Play C: `/alternatives/stoic` refresh + `/alternatives/mindsera` (Format 1)

- **Stoic:** Lead with "a Stoic app alternative without streaks". Link /philosophy-streaks. Show the price as a sourced range. Acknowledge optional AI and the quotes library as Stoic strengths.
- **Mindsera:** Angle is "frameworks vs a few good questions". Concede Mindsera's depth (52+ frameworks, Big Five). GenMyo is best for low-effort, conversational reflection.

##### 6.6 Play D: B2B `/for-business/eap-alternative` (Format 1 adapted; "complement" not "replacement")

- **Keywords:** "eap alternative", "modern eap alternatives", "eap low utilisation", "whatsapp employee wellbeing".
- **Honesty constraint:** GenMyo is not clinical care. The page must say it **complements** an EAP (the site already says "Does it replace our EAP?").
- **Outline:**
  1. Why EAP utilisation is low (sourced)
  2. What a prevention/reflection layer adds
  3. Comparison: EAP vs app-based wellbeing (Headspace/Calm/Unmind) vs WhatsApp reflection (GenMyo): access, anonymity, data employers see, clinical scope, rollout effort
  4. Pilot
  5. Security
  6. FAQ
- **Competitor facts:** Unmind (ISO 27001, /roi; Measured), Headspace Orgs (80+ publications, outcomes; Vendor-claimed), Calm Business (quote-based; 3rd-party). No invented prices.
- **"Unmind alternative":** Lower priority. That SERP is all review sites, so the effort goes into a G2/Capterra listing.

### 17.3 Ethical third-party (borrowed-authority) surfaces, and what to copy from competitors

#### 8. Ethical third-party (parasite / borrowed-authority) surfaces

Canonical anchor: https://www.genmyo.ai/ (and specific cluster URLs).

| Platform | Intent fit | Placement | Guardrail (site-reputation-abuse / ToS) |
|---|---|---|---|
| **Reddit** (r/Journaling, r/digitaljournaling, r/productivity, r/careerguidance) | Reddit ranks #1–#4 for "best journaling app", "guided reflection app", "mindsera vs rosebud", "self reflection questions" (Measured) | Founder or team account participates with disclosed affiliation. Share question sets; link only where genuinely asked. | Read each sub's self-promo rules. No sockpuppets or vote manipulation. Disclose the affiliation. Mental-health subs need extra care: never position GenMyo as treatment. |
| **LinkedIn Articles** (founder) | B2B: EAP, employee wellbeing, "workshop follow-through" | Republish 100 Conversations findings and the HR pilot learnings, with a link to the canonical report | Must be a genuinely useful standalone article. Link to the canonical URL, not keyword-stuffed. |
| **Medium** (publication, e.g. a self-improvement publication) | "Feeling stuck" and "reflection questions" content ranks on Medium (Measured: #7–#8 on several queries) | Republish selected cluster essays with `rel=canonical` to genmyo.ai | Use the canonical import tool. No thin spun variants. |
| **Product Hunt** | Product Hunt /products/stoic/alternatives and /rosebud/alternatives rank (Measured / WebSearch) | Launch The Mirror. Get listed as an alternative on the Rosebud, Stoic and Mindsera PH pages via genuine user listing. | Follow PH launch rules. No paid upvotes. |
| **G2 / Capterra / AlternativeTo** | "unmind alternative" (G2 #2), AlternativeTo for Rosebud journal | Create vendor profiles: GenMyo (B2B) on G2; The Mirror on AlternativeTo as an alternative to Rosebud and Stoic | Only real reviews. No incentivised fake reviews (FTC/G2 rules). |
| **YouTube** | Reflection.app's YouTube ranks #9 for "guided reflection app" | 60–90s screen recordings of a real reflection (with consent or a synthetic demo account) | Do not show real user content without consent. |

Flagged out of bounds: AI-generated mass posts, undisclosed founder astroturfing in mental-health communities, and paid "best app" placements without disclosure.

---

#### 9. Where GenMyo has a differentiated angle (and its limits)

| Angle | Evidence it is differentiated | Caveat |
|---|---|---|
| **WhatsApp-native, no app, no account** | All direct competitors require an app or account (Rosebud, Reflection, Mindsera, Day One, Stoic homepages) | Thryve and WellHR also run on WhatsApp. Claim "question-led reflection on WhatsApp", not "the only WhatsApp wellbeing tool". |
| **Question-led (no blank page)** | Reflection.app and Mindsera also market AI follow-up questions | Differentiate on *one question at a time, 2 minutes, no dashboard*, not on "AI asks questions" |
| **No streaks / no nudges** | Stoic uses streaks and badges; Day One Basic lists streaks | Strong, well-documented philosophy cluster (/philosophy-streaks). Under-linked from the alternatives pages. |
| **Truly free** | Rosebud is now trial-only (3rd-party); Mindsera's free tier has no AI | Must state any limits honestly |
| **Privacy (no AI training, STOP/DELETE)** | Reflection and Mindsera make similar claims; Reflection lists ISO/SOC | GenMyo needs a public, specific privacy/processor page (Meta as processor) to compete |
| **Human mentors (B2B)** | Unmind and Headspace offer therapists and coaches at scale | GenMyo's mentors are optional and non-clinical. Frame as "human follow-through", not care. |
| **100 Conversations research** | Proprietary qualitative data; no direct consumer competitor has an equivalent "stuck" study | Needs public methodology (n, dates, coding) before it is citable. The "64%" is currently unsupported on-page. |

#### 10. Competitor content patterns worth copying

- **Headlines:** Benefit plus identity ("A journal that listens, and talks back"; "AI journal that reflects back"). GenMyo's "Wellness apps read your mood. We read your story." fits the pattern, but the brand/entity name is absent from the static H1.
- **Internal linking:** Reflection.app links about 26 sibling comparisons per vs page. Rosebud's /resources hubs fan out to blog posts. GenMyo's clusters share an identical nav/footer and lack contextual cross-links and hub pages.
- **CTAs:** Competitors use a single, repeated "Start free trial" plus app badges. GenMyo's "Start your reflection on WhatsApp" is clear. Add a "see a sample reflection" secondary CTA (lowers anxiety, as Reflection's "Create your first entry" does).
- **Trust:** Named clinicians and experts (Rosebud, Mindsera, Headspace), compliance badges (Reflection, Unmind ISO 27001), ratings counts, press logos, published outcomes (Headspace). GenMyo's honest "we don't claim certifications we don't hold" is a plus. Pair it with a named advisor/reviewer and public methodology.

#### 11. Plan

- **Immediate** (≤2 weeks): QW1–QW3. Fix the competitor facts on the 2 alternatives pages and remove the /for-business placeholder. Start the G2 and AlternativeTo profiles.
- **Short-term** (1–3 months):
  - QW4–QW6.
  - SB1 (best-apps roundup), SB2 (Mindsera / Day One alternatives + Rosebud vs Mindsera).
  - SB3 (B2B EAP-alternative, security, AI-safety, pilot URLs).
  - Thin-content remediation of the template families (§7).
- **Long-term** (3–6+ months): SB4 (public 100 Conversations methodology/PDF), SB5 (WhatsApp employee wellbeing guide), LT1 (earned roundup inclusion for AI answers), LT2 (case studies), LT3 (blog cadence with bylines), LT4 (Hindi), LT5 (video).

### 17.4 GEO recommendations and example answer blocks

#### 9. Prioritised GEO recommendations

| # | Priority | Action | Why (evidence) | KPI / measurement |
|---|---|---|---|---|
| 1 | **P0 (this week)** | Remove the "[needs source…]" placeholder on /for-business. Remove or substantiate the 68% claim on /emotional-check-in. Add a methods note for 89%/74% on /100-conversations, or reword 74% as self-reported. Remove the visible "Commercial Comparison / Link Magnet / Informational" eyebrows | Trust defects visible to crawlers and buyers (§6) | 0 unsupported numeric claims in a site crawl. Route claims to `offer-claims-registry` |
| 2 | **P0** | Make the canonical host consistent: canonicals, sitemap, llms.txt and JSON-LD URLs should equal the final URL. Change the 307 to 301/308. Remove the duplicate static meta description and og:title from index.html | Every canonical currently redirects | 100% of sitemap URLs return 200 with a self-canonical |
| 3 | **P1** | Entity hardening: one Organization node with `sameAs` (X @GenmyoAI, LinkedIn company, Wellfound, Crunchbase, Product Hunt once live), `legalName` "GenMyo Pte. Ltd.",, `founder` → Person (`sameAs` LinkedIn **and** the Wikipedia URL, after the client confirms it is the same person), `alternateName` ["GenMyō","Genmyo"], a real logo. Harmonise the founder title and years. Create a Wikidata item once 2+ independent sources exist. Build `memory/entities/genmyo.md` via `entity-registry` | Brand queries resolve to MyoGen, Genmo or MyoMirror. No Wikidata entity | Monthly brand-query test (Claude + Tavily): "GenMyo" resolves to GenMyo in ≥3 of 4 brand prompts within 90 days |
| 4 | **P1** | Third-party presence sprint: Product Hunt launch ("Guided reflection inside WhatsApp"); AlternativeTo entries as an alternative to Rosebud, Stoic, Reflectly and Day One; topai.tools, futuretools and toolspedia submissions; G2 and Capterra profiles for GenMyo for Business; Crunchbase | These are the domains engines cite in §4 and §8 | 8+ indexed third-party profiles. Share of probe prompts mentioning GenMyo (baseline: Claude 1/31, Tavily 4/37, Google top-10 0/1) |
| 5 | **P1** | Create the missing answer pages from §7b: "Guided reflection on WhatsApp", "Alternatives to journaling if you hate writing", "Best AI self-reflection tools (with a disclosure line)", "Wellbeing for frontline and deskless teams without an app", "EAP alternatives for startups and small teams". Each should open with a 25–50-word block, include a comparison table, cite sources and show a date | 5 "N" gaps in AI Query Coverage | Coverage from 11/20 to ≥17/20 Y. Re-probe the same prompts at weeks 4, 8 and 12 against a control set |
| 6 | **P1** | Turn /100-conversations into a citable research asset: named author or analyst, methods appendix (recruitment, question wording, coding scheme, coder count, how 89% and 74% were derived, limitations), `datePublished`, Dataset `creator`/`license`, a downloadable aggregate CSV, and a "How to cite" line | GenMyo's only first-party data. Engines favour first-party data that has a method | Referring domains to /100-conversations. Report cited in any probe |
| 7 | **P2** | Bylines and review: "Written by" plus "Reviewed by [credentialed psychologist or counsellor]" with a bio on cluster pages, especially /languishing-vs-burnout-vs-depression and /ai-journaling-vs-therapy. Publish an editorial policy and a corrections log | Ept01/02/10 and T05/T06 Fail. A-group answers prefer therapist-authored sources | Re-run CORE-EEAT Ept and T dimensions. Share of A-group prompts surfacing GenMyo |
| 8 | **P2** | Add 2–4 external citations per cluster page (e.g. arXiv 2604.06477 on structured vs free-form reflection, arXiv 1710.05259 on guided vs unguided reflection, expressive-writing literature). Add a visible "Last updated" and `dateModified` to home, /emotional-check-in, /how-it-works and /100-conversations | R02/R03/R06 Fail | ≥1 citation per 500 words |
| 9 | **P2** | Homepage first 150 words: put a definitional sentence directly under the H1. Reconcile "creates personalised content" with "no advice / no content library" | C02 Warn. Mixed positioning signals | GEO score for `/` from 41 to ≥60 (Estimated re-score) |
| 10 | **P3** | Update llms.txt and llms-full.txt to include /for-business and the guided-reflection and philosophy URLs. Optionally name Claude-SearchBot, Claude-User and Perplexity-User in robots.txt | B2B absent from the LLM index file (optional aid only) | Hygiene; not reported as a ranking lever |
| 11 | **P3** | Comparison pages: add a disclosure ("We make The Mirror Project; here's when Rosebud is the better choice") and a feature table. Keep the fair "Where Rosebud excels" sections | Claude flagged vendor bias in every listicle answer | /alternatives/* appearing in "X alternatives" probes |
| 12 | **P3** | Monitoring: re-run this prompt database (same wording, same tools) monthly. Log results to the repo's existing `guide/ai_citation_log.md` | Surfacing changes on a weekly-to-monthly scale | AI share-of-voice trend vs Rosebud, Reflection, Mindsera, WellHR and Thryve |

##### 9a. Example rewritten answer blocks (recommendations only; facts limited to what genmyo.ai states)

1. **What is guided reflection on WhatsApp?**
   > Guided reflection on WhatsApp is a short self-reflection session delivered as a chat: instead of facing a blank journal page, you answer one question at a time. The Mirror Project by GenMyo works this way. It is free, needs no app or account, takes about two minutes, and is not therapy.

2. **GenMyo vs a journaling app**
   > A journaling app gives you a blank page, templates and an archive to manage. The Mirror Project by GenMyo asks the questions for you, one at a time, inside WhatsApp, with no streaks, no reminders and nothing to install. Choose a journaling app if you want a long-term archive. Choose GenMyo if starting is the hard part.

3. **How can HR measure wellbeing without reading private conversations?**
   > Separate individual reflection from reporting. With GenMyo for Business, employees reflect privately on WhatsApp in about two minutes a day, and employers see only anonymous, aggregate cohort trends such as participation and reflection rhythm, never an individual's chat. The minimum cohort size for reporting is agreed on the pilot call.

4. **Is GenMyo therapy?**
   > No. GenMyo is an AI-guided self-reflection tool for general wellness. It is not therapy, not a diagnostic tool and not a crisis service. Crisis language is routed to helplines (for example 988 in the US, Samaritans 116 123 in the UK, AASRA in India) rather than to a normal Mirror session.

5. **What did GenMyo's 100 Conversations report find?** (publish only after the method is documented)
   > GenMyo analysed 108 anonymised guided reflections collected on WhatsApp between January and June 2026. 89% of participants found one well-formed question more useful than direct advice. The most common theme was career stagnation and alignment anxiety (42%).

Slop self-check applied: no superlatives, no "unlock/elevate/journey" phrasing, and every fact can be traced to a genmyo.ai page.

---

## 18. Conversion Rate Optimization Audit

**Constraint (business-confirmed):** the `/join` registration form stays mandatory, with no direct-to-WhatsApp links. The audit confirmed **no `wa.me` links exist anywhere** (Measured). CRO therefore works *within* the form.

**Evidence base:**
- **GA4 aggregate (User-provided, 90 days):** 478 users, 954 sessions, 160 key events, mostly `join_form_submit` on `/join`. The figures are polluted by dev traffic before the GA host gating.
- **Code review of `/join` and `/for-business`**
- **On-page measurements:** `/join` has 214 words and the H1 "GenMyō".

**No conversion rate is stated:** the WhatsApp start (`whatsapp_conversation_started`) is not yet measured.

| # | Finding | Evidence | Recommendation | Priority |
|---|---|---|---|---|
| CRO-1 | **Homepage says "No download, no form"** but a form is required | `Index.tsx:200`; claim #23 | "No download. A 30-second sign-up, then WhatsApp." Expectation mismatch at the form is a classic abandonment cause | **P0** |
| CRO-2 | `/join` is thin and generic: H1 "GenMyō", 214 words, title "Start on WhatsApp - GenMyo \| GenMyo" | §6 (31/80) | H1 states the outcome ("Your first reflection takes about 2 minutes"). Add 3-line "what happens after you submit" (QR/button → say hello) and a privacy line *next to* the phone field | **P0** |
| CRO-3 | Why each field is asked isn't visible (DOB, country) | Product principle "personalisation with purpose" (`PRODUCT.md`) | Inline helper text per field ("helps us pace questions for your stage of life") | P1 |
| CRO-4 | Privacy reassurance doesn't sit at the point of the ask; the hero "We read your story" implies human readers | Claims #16/#17 | Under the hero: "Private by design: no human reads your reflections unless you ask." Make sure the wording matches actual operations first (§22 #16) | **P0** |
| CRO-5 | Social proof: anonymous testimonials with **5-star icons** but no rating source | Claim #13 | Remove the stars; keep quotes with "shared with permission" only if true; add the **real** reflection count with an as-of date | P1 |
| CRO-6 | Homepage outcome dashboards ("+18% wellbeing in 6 weeks") unlabelled | Claims #9/#10 | Label "Illustrative preview", as /for-business already does | **P0** |
| CRO-7 | Cluster-page CTAs: 3 `/join` CTAs, but pages are orphaned and generic ("Stop looping. Start reflecting.") | §6 | Context-specific CTA ("Answer these 5 questions on WhatsApp, about 2 minutes") passing a short `context` slug (encoded; T-12) to pre-fill `/join` | P1 |
| CRO-8 | Quiz → join path exists (`quiz_complete` → `/join` with context) | §27 event map | Make `/quiz` the soft entry for cold traffic (ads, social, problem-aware SEO) | P1 |
| CRO-9 | Desktop is 61% of sessions (GA4, User-provided); the handoff is a QR code on desktop | GA4 device rows | Track `redirect_source` (qr vs button) as a custom dimension; test a "send me the link on WhatsApp" alternative only if it's compliant with opt-in policy | P2 |
| CRO-10 | Messaging behaviour unclear ("Daily: receive your prompt" vs "only when you initiate") | Claim #24 | Decide and state it once; this is a top pre-sign-up anxiety for a WhatsApp product | **P0** |

---

## 19. B2C Conversion Funnel

| Stage | Measured today? | Likely drop-off risk (Estimated) | Fix |
|---|---|---|---|
| Google / AI discovery → landing page | GA4 sessions by source (User-provided); GSC queries and clicks (§7.0: 74% brand) | Near-zero non-brand visibility (§1) | §23 quick wins (indexing), §17 content |
| Landing → understanding GenMyo | Engagement rate (GA4) | Slogan H1 has no "what it is" sentence; dual naming | Definitional sentence under the H1 (GEO rec 9) |
| Understanding → trust and privacy | - | "We read your story" vs privacy; unlabelled dashboards; 68%/74% claims | CRO-4, CRO-6, §22 fixes |
| Trust → CTA click (`cta_whatsapp_click` → `/join`) | ✅ | "No form" expectation mismatch | CRO-1 |
| `/join` view → form start → steps (`join_beat`) → submit | ✅ (`join_page_view`, `join_form_start`, `join_beat`, `join_form_submit`) | Field anxiety (DOB, phone) | CRO-2, CRO-3; read `join_beat` abandonment per step |
| Submit → WhatsApp opens (`whatsapp_redirect`) | ✅ intent only | Desktop QR friction | CRO-9 |
| WhatsApp opens → first message sent (`whatsapp_conversation_started`) | ❌ **Not wired** (backend) | Unknown, and it's the single most important number | **P0:** Mirror backend calls `/api/ga4-mp` |
| First reflection completed (`reflection_completed`) | ❌ Not wired | Unknown | Same endpoint |
| Continued engagement (D7/D30) | Backend only | Unknown | Cohort report in the Mirror backend; never send reflection content to GA4 |

---

## 20. B2B Conversion Funnel

| Stage | Today | Objection to answer | Recommendation |
|---|---|---|---|
| Search / AI recommendation → `/for-business` | Head terms owned by Gartner, G2, HR suites | "Who are you?" | Rank for specific tails (§8.2); G2/Capterra/Gartner Peer Insights listings |
| Understanding the offer | Strong H1, comparison table, labelled illustrative dashboards (57/80) | "Another app?" | Lead with "no app for employees; WhatsApp they already use" |
| Trust and evidence | **Visible `[needs source…]` placeholder**; calculator stats derived from ASSOCHAM 2015 ×0.9/×0.6; "Apollo 2012" not found; no case studies or logos | Effectiveness proof | Remove the placeholder **now**; cite or drop the calculator multipliers; add a "what we will measure in your pilot" plan in place of invented outcomes |
| Privacy and reporting | "Aggregate only, above a minimum cohort size" (size not stated) | "Can HR read conversations?" | Publish the cohort threshold and suppression rules; `/for-business/security` with processor list (Meta/WhatsApp, LLM provider, AWS), retention, DPA |
| Implementation and cost | No price or pilot scope | Cost, effort, integration | `/for-business/pilot`: duration, cohort size, price range or "free pilot", timeline, what HR does |
| Pilot enquiry | Form fires `business_form_submit` **before a `mailto:` opens**, so it's intent only | - | Server-side form endpoint → CRM; mark the real submission as the key event; add a booking link (Calendly-style) |
| Sales conversation | Offline | - | Import pilot-call-booked / pilot-signed as offline conversions |

### 20.1 Messaging and positioning experiments (test hypotheses, not winners)

Run as controlled A/B tests on the homepage hero and `/for-business`, one variable at a time:
- **Primary metric:** B2C `join_form_submit` per session, then `whatsapp_conversation_started` once wired; B2B real pilot submissions.
- **Guardrail metric:** bounce/engagement.
- **Readback:** at least 2 full weeks, or until a pre-set sample size.

No variant is predicted to win.

**B2C hero headlines**

| # | Headline | Psychological motivation | Intended audience |
|---|---|---|---|
| H1 | Understand what's actually going on inside. | Curiosity + relief from confusion | S1, S3 |
| H2 | A quieter way to understand yourself, inside WhatsApp. | Calm, low effort, familiarity | S2 (app-fatigued) |
| H3 | Busy, but something feels off? Two minutes, one honest question at a time. | Problem recognition in ICP language | S1 |
| H4 | Not another app. A space to hear yourself think. | Anti-app identity, autonomy | S2 |
| H5 | Journaling, without the blank page. | Removes the core journaling pain | S2 |

**B2C CTAs** (all lead to `/join`)

| # | CTA | Motivation |
|---|---|---|
| C1 | Start my first reflection (about 2 min) | Clarity on effort |
| C2 | Try one question now, free | Low commitment |
| C3 | Begin on WhatsApp, no app needed | Familiarity, no install |
| C4 | Find out what's on your mind | Curiosity |
| C5 | Take the 2-minute reflection | Time-boxed |

**B2B hero headlines**

| # | Headline | Motivation | Audience |
|---|---|---|---|
| B-H1 | Employee wellbeing your people actually use, on WhatsApp. (current: control) | Adoption pain | HR Director |
| B-H2 | Wellbeing insight without reading anyone's messages. | Privacy objection first | P&C, legal |
| B-H3 | The wellbeing program with no app to roll out. | Implementation effort | EX manager, SMB |
| B-H4 | Reach frontline and remote teams where they already are. | Reach gap | Distributed/frontline orgs |
| B-H5 | See how your teams are really doing, aggregate-only and anonymous. | Measurement + anonymity | CHRO |

**B2B CTAs**

| # | CTA | Motivation |
|---|---|---|
| B-C1 | Book a 20-minute pilot call | Specific, small commitment |
| B-C2 | Get the privacy & security pack | Procurement-stage buyers |
| B-C3 | Try The Mirror yourself (2 min) | Experience before sales (from `business-page.md`) |
| B-C4 | See a sample aggregate report | Proof of output (label illustrative) |
| B-C5 | Plan a 6-week pilot | Concrete scope |

---

## 21. Backlink and Digital Authority Analysis

*Skills: `domain-authority-auditor` (CITE) and `offsite-signal-analyzer` (backlinks mode). No backlink export or link database was available, so referring-domain counts, anchor mix and toxic ratio are **N/A** and not estimated.*

#### 1. Authority / CITE assessment (domain-authority-auditor)

**Status:** `NEEDS_INPUT`
**Verdict:** `UNDECIDED`
**Score state:** `NOT_SCORED`
**Raw score:** omitted
**Final score:** omitted

##### 1.1 Declared setup
- **Canonical domain.** www.genmyo.ai is the served host (HTTP 200, Vercel). The apex genmyo.ai is the brand and the declared canonical. **Measured conflict:** the apex returns **307 Temporary Redirect** to `https://www.genmyo.ai/`, but every page's `<link rel="canonical">`, `og:url`, sitemap `<loc>` and Organization `url` point to `https://genmyo.ai/…`. Canonical signals therefore point at a URL that temporarily redirects. See fix F1.
- **Observation date:** 2026-11-03.
- **Market:** English, global. The primary market is unconfirmed. The site carries India, UK, US and Singapore crisis lines, the business page cites Indian statistics and DPDP, and GA4 shows Singapore, Sydney and London testimonials.
- **Entity stage:** early-stage startup. Wellfound lists 1–10 employees and the schema gives `foundingDate` 2025.
- **Profile:** `product-service`.
- **Peer cohort (proposed; NOT locked).** reflection.app, mindsera.com, rosebud.app, getstoic.com, and Today Has Been (WhatsApp diary).
  - Inclusion rule: consumer AI-guided reflection or journaling products with an English public site that surface for the same queries in today's SERP sample.
  - Exclusion: clinical or therapy platforms.
  - **Why it is not locked:** all five are later-stage and have no same-stage evidence, and no backlink or visibility data exists for any of them. The cohort must be confirmed by the owner and paired with a link export before scoring.

##### 1.2 Item states (40 IDs)

| Dim | Item | State | Evidence (2026-11-03) |
|---|---|---|---|
| C | C01 Referring domains volume | unknown | No backlink index/export |
| C | C02 RD quality | unknown | No DA/DR data (never estimated) |
| C | C03 Link equity distribution | unknown | No export |
| C | C04 Link velocity | unknown | No history; Wayback offline |
| C | C05 AI citation frequency | unknown | No locked AI-prompt panel. GA4 shows chatgpt.com 11 sessions and perplexity 1 session in 90 days (a lead, not evidence). |
| C | C06 AI citation prominence | unknown | Same as C05 |
| C | C07 Cross-engine citation | unknown | 2 engines referred traffic (lead only) |
| C | C08 Citation sentiment | unknown | No panel |
| C | C09 Editorial link ratio | unknown | No export |
| C | C10 Link source diversity | unknown | No export |
| I | I01 Knowledge graph presence | fail (observed) | Wikidata search for "GenMyo" finds only Genmyō-ji Temple and Genmyoan hotel; there is no GenMyo entity. The founder **Rajit Punshi** has Wikidata Q7286174 and an enwiki article, but neither mentions GenMyo. |
| I | I02 Brand search volume | unknown | No keyword tool |
| I | I03 Brand SERP ownership | fail (observed, single sample) | WebSearch for "GenMyo", "genmyo whatsapp" and "The Mirror Project GenMyo" returned **zero** genmyo.ai results. They returned Genmo (genmo.ai), MyoGen, Genmoji and so on. The site is indexed: a site-restricted query returns `/` and `/blog`. |
| I | I04 Schema.org coverage | pass (partial) | Organization, WebSite, Service and FAQ on home; Article, Dataset, HowTo and FAQ on clusters. 10 templates lack page JSON-LD (per GA4/SEO audit S6). |
| I | I05 Author entity recognition | partial | Team page has Person schema with LinkedIn `sameAs`. `/100-conversations` and `/emotional-check-in` have **no named author or reviewer**. The founder's identity is verifiable via Wikipedia. |
| I | I06 Domain tenure | unknown | Wayback unavailable. Youth is neutral. |
| I | I07 Cross-platform consistency | partial | Spellings GenMyo, GenMyō and "Genmyo AI" all appear. `sameAs` lists LinkedIn, IG and X but not Wellfound. Gaurav Singh's LinkedIn differs between schema (`gaurav-singh-5392a7272`) and the visible link (`gaurav-singh345`). |
| I | I08 Niche consistency | unknown | No history |
| I | I09 Unlinked brand mentions | fail (observed) | The only third-party mention found is the Wellfound company page. GDELT returned 0 articles for "genmyo.ai". No press, Product Hunt or directory listing was found. |
| I | I10 Query-brand association | unknown | No autocomplete tool |
| T | T01 Link naturalness | unknown | No export |
| T | T02 Dofollow ratio | unknown | No export |
| T | **T03 Link-traffic coherence (veto)** | unknown | No positive evidence of incoherence. Low volume cannot fail it. |
| T | T04 IP/network diversity | unknown | No export |
| T | **T05 Backlink uniqueness (veto)** | unknown | No evidence of any manipulation network |
| T | T06 WHOIS/registration | pass (neutral) | DNS TXT shows Microsoft 365 tenant verification, SPF (GoDaddy `secureserver.net`, `-all`) and google-site-verification (Measured, doh.py) |
| T | T07 Technical security | pass | HTTPS, HSTS `max-age=63072000`, X-Frame-Options DENY. Unknown paths return a real 404 (Measured). |
| T | T08 Content freshness | pass | Two blog posts dated 2026-11-03 (uncommitted); `/for-business` modified 2026-10-08 |
| T | **T09 Penalty/deindex (veto)** | unknown | GSC is not connected. The site is indexed (site-restricted search). There is no positive evidence of a penalty. |
| T | T10 Review & reputation | fail (observed) | No third-party review platform listing found |
| E | E01 Organic visibility | unknown | No tool; 0 of 20 sampled non-brand queries surfaced genmyo.ai |
| E | E02 Organic traffic | User-provided proxy | GA4 google/organic: 267 sessions in 90 days (polluted) |
| E | E03 SERP features | unknown | Not observable via WebSearch |
| E | E04 Technical crawlability | pass | robots.txt allows AI crawlers; llms.txt; prerendered HTML. Load time not measured. |
| E | E05 Multi-platform footprint | partial | LinkedIn company, Instagram @genmyoai, X @GenmyoAI and Wellfound are linked. Recent activity was not verified (LinkedIn/IG/Wellfound block fetch). |
| E | E06 Authoritative media | fail (observed) | None found |
| E | E07 Topical depth | unknown | Around 40 cluster pages exist; ranking unknown |
| E | E08 Topical breadth | unknown | No niche sub-topic map scored |
| E | E09 Geographic reach | unknown | GA4 country split not in the aggregate export |
| E | E10 Share of voice | unknown | No panel |

**Unknown items (typed):**
- `CITE-C01`–`CITE-C10`: `unknown`
- `CITE-I02`, `CITE-I06`, `CITE-I08`, `CITE-I10`: `unknown`
- `CITE-T01`–`CITE-T05`, `CITE-T09`: `unknown`
- `CITE-E01`, `CITE-E03`, `CITE-E07`–`CITE-E10`: `unknown`

**Vetoes:** none verified. T03, T05 and T09 are unknown, and no positive manipulation or penalty evidence was found.

##### 1.3 Top fixes (owner · evidence needed · rerun condition)

| # | Fix | Owner | Rerun when |
|---|---|---|---|
| F1 | **Pick one host.** Either serve the apex (make www 308 → apex) or switch canonicals, sitemap, `og:url` and schema to `https://www.genmyo.ai/`. Use a **permanent** 308/301, not 307. | Web | After deploy: curl check plus GSC "User-declared vs Google-selected canonical" |
| F2 | **Brand disambiguation.** "GenMyo" collides with Genmo (genmo.ai), MyoGen and Genmoji. Use "GenMyo - The Mirror Project, AI reflection on WhatsApp" consistently. Create a Wikidata item for GenMyo (instance of: business; founded by: Q7286174; official website; sameAs). Add Wellfound to `sameAs`. | Marketing | 4 weeks later: re-run brand queries and `kg.py search GenMyo` |
| F3 | **Founder entity link.** Connect GenMyo to Rajit Punshi through independent sources (interviews, podcast bios, LinkedIn). **Do not edit his Wikipedia article yourself.** It carries a November 2026 notability tag and an October 2011 BLP-sourcing tag, so COI edits would raise deletion risk. Use the Talk page with independent sources only. | Founder | When third-party coverage exists |
| F4 | Connect GSC; get a backlink export (Ahrefs Webmaster Tools and Bing Webmaster Tools are free for verified sites). | Ops | Then re-run CITE with a locked cohort |
| F5 | Fix the Gaurav Singh LinkedIn URL mismatch. Add a named author and reviewer to research and YMYL pages (see §6). | Web/Content | Next deploy |

---

#### 2. Off-site signals (offsite-signal-analyzer)

##### 2.1 Mode: `backlinks` - NEEDS_INPUT (no backlink export)

- Referring domains, anchor mix, toxic ratio and link velocity are **N/A**: no `~~link database` and no export. Per the skill gate these are not estimated.

**Keyless unlinked-mention read (Measured, 2026-11-03):**

| Source | Finding |
|---|---|
| Wellfound `wellfound.com/company/genmyo` | Exists. Search snippets describe it as "AI-guided self-reflection via private WhatsApp… The Mirror Project… not therapy or crisis service", 1–10 employees, hiring. It ranks **#1 for "guided reflection whatsapp"** in the WebSearch sample, so it is the strongest third-party asset today. Direct fetch returned 403. |
| GA4 referrers (User-provided) | linkedin.com 26 sessions, wellfound.com 25, t.co 3, l.wl.co 6. This confirms LinkedIn, X and WhatsApp-link presence. |
| Wikipedia / Wikidata | Founder article and Q7286174 exist with **no GenMyo mention** |
| GDELT news | `"genmyo.ai"`: 0 articles in 90 days. `"Rajit Punshi"`: 0. `"GenMyo"`: rate-limited, Unknown. |
| Hacker News (Algolia) | `"genmyo"`: 0 hits |
| Product Hunt | No GenMyo listing. The "Mirror" name is crowded there (Mirror, Mental Mirror, Mirror Mind, Optimust Mirror). |
| `"genmyo.ai" -site:genmyo.ai` | 0 relevant results; all hits were Genmo, GenMyArt and similar |
| Wayback | Unknown (service offline) |

**Link-building / citation actions (no paid links, no mass outreach):**
1. **Claim and complete owned third-party profiles first.** Make Wellfound, LinkedIn and Crunchbase (create one) carry the identical one-line description and link to `https://genmyo.ai/` (or the chosen canonical host).
2. **Product Hunt launch** under a disambiguated name ("GenMyo: The Mirror Project - AI reflection on WhatsApp"). Use it once, with real makers present on launch day.
3. **Curated directories and roundups.** Submit to AlternativeTo (as an alternative to Rosebud, Reflection, Stoic and Today Has Been), There's An AI For That, Futurepedia and similar. Pitch the "best AI journaling apps" roundup authors who already rank (mindsera.com, reflection.app and mylifenote blogs list competitors). Offer a factual entry, not a link swap.
4. **Make `/100-conversations` linkable** only after the methodology fixes in §6. Original data is the main earned-link asset, but it is currently unsupported enough to be a reputational risk if journalists cite it.
5. **Partner and resource pages.** Ask Guide and Mentor partners (`/partners`, `/for-good`) and any pilot organisation to link from their own sites with consent.

### 21.1 Digital PR and citation targets (relevance-led; no paid links, no mass outreach)

#### 3. Digital PR / citation target list (relevance-led, no spam)

| Target type | Examples (verify fit before pitching) | Why relevant to GenMyo | Angle / asset |
|---|---|---|---|
| AI-tool directories | Product Hunt; There's An AI For That; Futurepedia; AlternativeTo; Toolify | AI answer engines and buyers lean on these. Competitors (Reflection, Rosebud, Stoic, Today Has Been) are already listed. | Accurate listing: "WhatsApp-native, no app, not therapy" |
| Journaling-app roundup authors | Mindsera "7 best AI journaling apps 2026"; Reflection.app "AI journaling apps guide"; mylifenote "best free journaling apps"; Simply Psychology (AI journaling vs therapy) | These pages rank for the exact queries GenMyo targets (§4) | Ask for inclusion as the "no-app / WhatsApp" option; offer a demo number |
| Workplace wellbeing / HR press (India + APAC) | People Matters, HR Katha, ETHRWorld, Employee Benefits (UK), Personnel Today, HRD Asia | B2B `/for-business`; these outlets already cover WhatsApp-based HR and wellbeing tools (results in the "employee wellbeing whatsapp" SERP) | Founder op-ed on "aggregate-only wellbeing without surveillance". Publish pilot results **only when real**. |
| Behavioural-science / inner-wellness newsletters | Substack writers on reflection and clarity (e.g. the "When You Feel Stuck" and "Writing as a Tool for Clarity" authors that surfaced in today's SERPs); Ness Labs; Psyche/Aeon ideas pieces | Audience fit for "story over mood" and "question over advice" | Guest essay with a transparent method note |
| Podcasts | Psychology of Your 20s; Mel Robbins-style self-development shows; Indian startup and HR podcasts; operational-risk/resilience podcasts (founder's 20-year network) | "Feeling stuck in your 20s" SERP is dominated by podcasts | Founder story: risk and resilience applied to inner resilience |
| Founder-network / risk industry | ORX, Asian Banker community (per founder's Wikipedia) | Authentic credibility bridge; independent sources for the entity link | Talk on resilience and wellbeing at work |
| Academic / HCI | arXiv authors on AI-supported emotional reflection (e.g. 2504.20342); Stanford d.school "Reflecting with AI" | Credibility for research claims; possible collaboration to validate the 89%/74% findings properly | Offer an anonymised, consented dataset under ethics review |

Rule: one personalised pitch per target, a factual asset, and **no link buying, link exchanges or mass outreach**.

---

## 22. Research and Claims Verification

*Wellness / YMYL-adjacent review. No claim is assumed false. Internal qualitative findings are distinguished from independent research. GenMyo is not therapy, diagnosis or a crisis service; no crisis-intent acquisition is recommended.*

#### 6. Claims verification (wellness / YMYL)

Status key: **Supported** (independent or verifiable) · **Internal-qualitative** (GenMyo's own data, method disclosed but not independently verifiable) · **Illustrative-unlabelled** · **Inconsistent** · **Needs substantiation**. No claim is assumed false. "Live" means it was confirmed on www.genmyo.ai on 2026-11-03.

| # | Claim | Page / URL | Source file | Evidence offered | Consistent with other pages? | Status | Recommendation |
|---|---|---|---|---|---|---|---|
| 1 | "150+ guided reflections completed" | / (live) | `src/pages/Index.tsx:340` | None (no date, no source) | Compatible with 108 analysed Jan–Jun | Needs substantiation | Add an "as of <date>" stamp and define "completed". Keep the count updated from the backend. |
| 2 | "108 anonymized guided reflections… January–June 2026" titled "The **100** Conversations Report" | /100-conversations (live), /blog | `ConversationsReport.tsx`, `Blog.tsx` | Method: "identifiers scrubbed programmatically", "qualitative coding" | Title says 100, body says 108 (minor) | Internal-qualitative | Add a method box: recruitment, consent wording, who or what coded (human vs model), coding scheme, inclusion and exclusion. Explain the "100" name. |
| 3 | "89% found a better question more useful than more advice" | /100-conversations, /blog post, Article schema | same | None beyond #2. Question wording and denominator not given. | Consistent (89% everywhere) | Internal-qualitative / Needs substantiation | Publish the exact prompt or question, n answering, and the coding rule. Phrase it as "89% of 108 participants in our early cohort (self-report)". |
| 4 | "74%… drop in **physical tension markers** after externalising their primary dilemma" | /100-conversations, blog post "74% reported less physical tension" | same | None. The product is text-only WhatsApp, so no physiological measure is described. | Report says "indicated"; blog headline says "reported" | **Needs substantiation (high)** | "Physical tension markers" implies a physiological measurement. Unless one was taken, rewrite as "74% said they felt less tense (self-report)", with the question wording. |
| 5 | Theme shares 42/28/18/8/4% and word counts ("stuck (78)"…) | /100-conversations | `ConversationsReport.tsx` | Word-frequency method named | Internally consistent (themes sum to 100) | Internal-qualitative | State whether multi-coding was allowed and the unit (per transcript or per message) |
| 6 | Dataset schema: "The 100 Conversations Report Dataset", licence CC BY 4.0 | /100-conversations (JSON-LD) | `ConversationsReport.tsx:24-35` | No downloadable data or `distribution` | Claims an open dataset that is not published | Inconsistent | Remove the Dataset schema, or publish an aggregate CSV (no transcripts) with a distribution URL. Otherwise use `Report`/`Article` only. |
| 7 | "In our 100-conversations research, **68%** of participants said they felt emotionally clearer after one structured check-in than after an entire week of attempting to keep a journal" | /emotional-check-in (live) | `EmotionalCheckIn.tsx:131` | None. **68% does not appear in the report**, and the report describes no journaling comparison arm. | **Inconsistent** with /100-conversations | **Inconsistent / Needs substantiation (high)** | Remove, or add the finding with method to the report first. A comparative claim against journaling needs a comparison design. |
| 8 | "Nearly two thirds named their mental and emotional wellness first"; "almost everyone… had abandoned [apps]" | /blog (founder essay) | `Blog.tsx:103-110` | "When we asked people…" with no n, date or method | Not in the report | Needs substantiation | Add n, date and how they were asked, or soften to an anecdotal framing |
| 9 | Homepage cohort dashboard "+18% wellbeing in 6 weeks", Reflecting 78%, Avg resilience 64, Participation 84%, Benchmark line | / (live; WebFetch confirms no label) | `Index.tsx:114-150` (TeamViz) | None | /for-business labels **similar** visuals "Illustrative preview. Not a claimed pilot result." The homepage does not. | **Illustrative-unlabelled (high)** | Add the same "Illustrative preview. Not a claimed result." caption on the homepage, or remove "+18% in 6 weeks" (it reads as an outcome claim). |
| 10 | Homepage "Mirror Portrait": Resilience 42, Clarity 58 ▲6, Purpose 61 ▲8, "+14% growth from baseline", "Recovery after stress is stabilising" | / (live) | `Index.tsx:30-110` (PortraitCard) | None | No measurement method for "resilience" is described anywhere | Illustrative-unlabelled; also an implied validated-scale claim | Label "Example view". If resilience scores are a real feature, document the scale and its validation, or avoid numeric psychological scores. |
| 11 | /for-business dashboards (W1–W6 bars; Participation 74, Cadence 68, Resilience 61) | /for-business | `ForBusiness.tsx:15-70, 201-310` | Labelled "Illustrative preview. Not a claimed pilot result."; "What we will not invent" box | Consistent within page | Supported (correctly labelled) | Keep. Use this as the pattern for #9 and #10. |
| 12 | Employee calculator: 42.5% "common mental health condition", 38.25% "suffering in silence", 25.5% "not showing any signs of distress"; "*Sources: ASSOCHAM 2015, Lancet Psychiatry 2019, Apollo 2012" | /for-business | `ForBusiness.tsx:80-182` | Three citations, no links | 42.5% matches **ASSOCHAM 2015**, a self-reported survey of ~1,250 private-sector employees on depression or generalised anxiety, not "a common mental health condition" in general. **Lancet Psychiatry 2019** exists (GBD India: 197.3M people, 14.3% with a mental disorder in 2017) but is general-population, not employees. **Apollo 2012**: no matching study found. 38.25% = 0.9 × 42.5% and 25.5% = 0.6 × 42.5%, so these are **derived figures** whose multipliers are unexplained. | - | **Needs substantiation (high)** | Link each source. Restate 42.5% as "self-reported depression or anxiety among surveyed private-sector employees (ASSOCHAM 2015, n≈1,250)". Show the derivation for 38.25% and 25.5%, cite the source of the 90% and 60% factors, or remove them. "Not showing any signs of distress" is ambiguous (25.5% of all employees, yet derived from the affected group). Replace Apollo 2012 with a verifiable source, or drop it. |
| 13 | Testimonials: three anonymous quotes ("an early user, Singapore / Sydney / London") with **5-star icons** | / (live) | `Index.tsx:503-545` | No names, dates, consent or source platform | - | Needs substantiation | Keep anonymity, but add "Shared with permission; lightly edited" only if true, and keep consent records. Remove the 5-star graphics: they imply a rating that does not exist. |
| 14 | "A real, anonymised exchange from The Mirror Project" | /how-it-works | `HowItWorks.tsx:142` | None | Privacy says humans don't read reflections unless flagged | Needs substantiation | Confirm the user consented to publication, and say so ("shared with the user's permission"). Otherwise label it a representative example. |
| 15 | Stories: Aisha, David, Priya, Chris | /stories | `Stories.tsx` | Narrative personas | No "composite / fictional" disclosure found in source | Illustrative-unlabelled | Add "These are composite, illustrative stories, not real users." |
| 16 | "No human at GenMyo reads your reflections unless you explicitly flag… or raise a safety concern" | /privacy, /faq, home FAQ | `Privacy.tsx`, `FAQ.tsx:46`, `FAQSection.tsx` | Policy statement | Tension with (a) #2's "qualitative coding of 108 transcripts" (who coded?), (b) the homepage "Talk to a real guide… a matched mentor, **already briefed**", (c) #14 published transcript | **Inconsistent (wording)** | State whether research coding was automated, and how mentors are briefed (explicit opt-in sharing of a summary?). Add a research/aggregate-analysis use clause and the consent mechanism to /privacy. |
| 17 | "We read your story." (H1) | / (hero) | `Index.tsx:297-299` | - | Reads as humans reading, against #16 | Inconsistent (perception) | Consider "The Mirror reads your story, privately", or add a privacy line directly under the hero |
| 18 | "Not used to train AI / foundation models" | /privacy, /faq, /for-business | same | "API endpoints that explicitly exclude…" | Consistent across pages | Needs substantiation | Name the model or API provider(s) and link their data-use terms. Add a processor list (Meta/WhatsApp, AWS, LLM provider). |
| 19 | Retention: "as long as your account is active"; reply DELETE for "permanent, irreversible deletion" | /privacy | `Privacy.tsx` | Policy statement | /for-business defers retention to the trust pack; consistent | Supported (as policy) / Needs substantiation (operational) | State the deletion SLA (e.g. within 30 days) and backup purge timing. Note the secondary AWS and Google Form copies made at registration. |
| 20 | "Employers receive anonymous, aggregate trends only, and only above a minimum cohort size" | /for-business | `ForBusiness.tsx:417` | - | Consistent with home | Needs substantiation | Publish the minimum cohort size (e.g. n≥10) and suppression rules |
| 21 | "Free, **2-minute** guided reflection" / "about two minutes" | Home, FAQ, how-it-works, business, schema | multiple | - | **Consistent** everywhere. "6 minutes" was not found. Stories' "seven minutes" is narrative. | Supported (as design target) | Fine. Avoid implying every session finishes in 2 minutes ("about 2 minutes at your pace" is already used). |
| 22 | "3 Steps" (how-it-works title) vs homepage 4 stages (First / Daily / Over time / When ready) vs emotional-check-in HowTo "three-step" with 4 practice questions | /how-it-works, /, /emotional-check-in | `HowItWorks.tsx:45`, `Index.tsx:199-203`, `EmotionalCheckIn.tsx:45` | - | Mildly inconsistent | Inconsistent (minor) | Align: "3 steps to start" vs "4 stages over time", and HowTo step count matching the visible steps |
| 23 | "Say hello on WhatsApp… **No download, no form.**" | / | `Index.tsx:200` | - | **Contradicts** the mandatory `/join` registration form | **Inconsistent (high)** | Change to "No download. A short sign-up, then WhatsApp." (the form must remain) |
| 24 | "Daily: Receive your prompt" vs "We only message you when you initiate a session" vs "Reply STOP to cease all automated prompt outreach" | /, /faq, /privacy, clusters | `Index.tsx:201`, `FAQ.tsx:66`, `FAQSection.tsx:47`, `Privacy.tsx` | - | **Inconsistent**: proactive daily prompts vs user-initiated only | Inconsistent | Decide the actual behaviour (opt-in daily prompt?) and use one sentence everywhere. This also matters for WhatsApp Business messaging policy. |
| 25 | "No app, no account, no card" | /ai-journaling (now 301 → /emotional-check-in) | `AIJournaling.tsx:157` | - | Registration creates a record | Inconsistent (low; page redirected) | Delete or update the component so the copy does not resurface |
| 26 | Founder: "more than twenty years in risk and resilience… largest institutions and regulators… leaving in 2011" | /founders-story | `FoundersStory.tsx:27,133` | Self-description | Partly corroborated by Wikipedia (founder of The Operational Risk Practice, Singapore; ORX board; Oprisk "Top 50 Faces" 2008–09). The article itself carries sourcing and notability tags. | Supported (partially, independent) | Link LinkedIn and ORX bio. Do not cite Wikipedia as the proof. |
| 27 | "A framework we have spent years building, grounded in behavioural science and neuroscience" | /founders-story | `FoundersStory.tsx:172` | None | - | Needs substantiation | Name the frameworks or advisors (e.g. which behavioural-science models), or soften to "informed by". |
| 28 | Team credentials ("psychology-informed frameworks"…) | /team | `Team.tsx:247,271` | LinkedIn links | Gaurav Singh's LinkedIn URL differs between schema and visible link | Needs substantiation (minor) | Fix the URL. YMYL pages (`/emotional-check-in`, `/languishing-vs-burnout-vs-depression`, `/ai-journaling-vs-therapy`) have **no author or reviewer**. Add a named author and, if available, a qualified reviewer (credentials shown) and a review date. Never invent a reviewer. |
| 29 | Blog research posts dated 2026-11-03 with kicker "Research finding · November 2026" | /blog | `Blog.tsx:135-185` (uncommitted) | Method note: "directional research finding… not a clinical trial" | Good caveat. Data window Jan–Jun 2026. | Internal-qualitative (well caveated) | Keep the caveat and copy it to /100-conversations and /emotional-check-in |
| 30 | Non-clinical positioning: "not therapy, not diagnosis, not a crisis service"; crisis numbers 988 / 116 123 / India lines | Site-wide, llms.txt | multiple | - | Consistent | Supported | Keep. Verify crisis numbers quarterly. |

**Highest-risk claims to fix before any PR push:** #7 (68% not in the report), #4 ("physical tension markers"), #9 and #10 (unlabelled outcome-like homepage dashboards), #12 (derived workforce statistics, unverifiable Apollo 2012), #23 ("no form"), #24 (messaging behaviour), and #16/#17 (human-reading wording vs coding and mentor briefing).

**Specific consistency check requested in the brief:**
- **Homepage reflection count:** "150+ guided reflections completed" has no date. It is compatible with the 108 analysed Jan–Jun, but needs an as-of date.
- **100 Conversations sample:** the title says 100, the body says **108**. Minor; explain it in the methods box.
- **Emotional Check-In statistics:** "68%" does **not** appear in the report. **Inconsistent.** Remove it or substantiate it.
- **Testimonials:** anonymous, with 5-star graphics that imply a rating that doesn't exist.
- **Business dashboards:** correctly labelled on `/for-business`; the homepage equivalents are not.

---

## 23. Prioritized Quick Wins (0–14 days)

| # | Task | Priority | Impact | Effort | Dependency | KPI | Horizon |
|---|---|---|---|---|---|---|---|
| Q1 | Choose the canonical host; make the redirect **308**; align `siteUrl`, sitemap, robots `Sitemap:`, llms.txt and JSON-LD to it (T-01) | P0 | High | Low (Vercel setting + 1 constant) | Host decision | 100% of sitemap URLs return 200 + self-canonical | Week 1 |
| Q2 | Commit and deploy the local fixes (duplicate meta, `/crisis` noindex, sitemap with `/faq`, branded 404) (T-18) | P0 | High | Low | Review of 20 modified files; **remove UTMs from internal links first (T-13)** | 1 description and 1 og:url per page (curl) | Week 1 |
| Q3 | Fix the trust defects: remove the `[needs source…]` placeholder; remove or substantiate 68%; reword 74% as self-report; label homepage dashboards illustrative; "no form" copy; messaging-behaviour sentence; remove star icons | P0 | High (trust, CORE-EEAT R/T) | Low | Content owner | 0 unsupported numeric claims on live pages | Week 1 |
| Q4 | Hub-to-spoke links + "More in this guide" component; real breadcrumbs; hide internal category eyebrows (T-02/03/09) | P0 | High | Medium (1 component) | - | Orphans 36 → 0 (`linkgraph.py`) | Week 2 |
| Q5 | Show the global FAQ only on `/` and `/faq`; 3–5 page-specific Q&As elsewhere; remove the FAQ from `/crisis` (T-07) | P1 | High | Low | - | Unique-word share on cluster pages > 60% | Week 2 |
| Q6 | Fix `/alternatives/rosebud` and `/alternatives/stoic` facts (dated, sourced; "Rosebud journal alternative" title) | P0 | Med-High | Low | Verify Rosebud's official free-plan page | No `[needs source]` competitor claims | Week 1–2 |
| Q7 | After Q1: resubmit the sitemap in Search Console; set up **Bing Webmaster Tools**; request indexing for the hub pages | P0 | High | Low | Q1, Q4 | GSC "Discovered – not indexed" 35 → 0; indexed 38 → 90+ | Week 1–2 |
| Q8 | Wire `whatsapp_conversation_started` + `reflection_completed` from the Mirror backend; exclude `crisis_hold=true` from key-event reporting | P0 | High (true conversion) | Medium | Mirror team; `GA4_MP_API_SECRET` | Handoff rate visible | Week 1–2 |
| Q9 | Titles/metas for `/`, `/join`, `/how-it-works`, blog posts (options in §6), **plus `/emotional-check-in` (224 impr., 0.9% CTR) and `/philosophy` (223 impr., 0.4% CTR)** | P1 | Medium | Low | - | Titles ≤ 60 chars, no double brand; CTR on those two pages > 3% (GSC) | Week 2 |
| Q10 | Organization schema `sameAs` (LinkedIn, Instagram, X, Wellfound), `founder`, `alternateName`; one schema graph per page | P1 | Medium (entity) | Low | Confirm founder Wikipedia identity before linking | Schema lint clean; brand SERP disambiguation | Week 2 |
| Q11 | `/join` copy: outcome H1, "what happens next", field helper text, privacy line | P0 | High (conversion) | Low | - | `join_form_start → submit` rate (GA4) | Week 2 |
| Q12 | Get a PSI API key and record CWV baselines; compress og-image (1.17 MB), logo PNG (77 KB at 30 px) | P2 | Medium | Low | Free key | CWV pass/fail recorded | Week 2 |

---

## 24. 30-Day Growth Plan (days 15–30)

| Task | Priority | Impact | Effort | Dependency | KPI | Horizon |
|---|---|---|---|---|---|---|
| **NEW `/overthinking`** ("How to stop overthinking: a 2-minute guided reflection"; H2s: at night, negative thoughts, the 3-3-3 rule; non-clinical) **+ a Hindi version** | P0 | High (largest fit demand, §7.2) | Medium | Q1, Q4 | GSC impressions/clicks for overthinking queries (IN) | Day 30 |
| **NEW `/how-to-start-journaling`** ("…without the blank page": 5 starter questions → WhatsApp) | P0 | High (rising demand) | Medium | Q1, Q4 | GSC impressions for "how to start journaling" | Day 30 |
| Build `/whatsapp-journaling` as a real page (remove the 308 only when live) | P0 | High | Medium | Q1–Q2 | Impressions for "whatsapp journaling" (GSC) | Day 30 |
| `/self-reflection-questions` hub + `/alternatives` index + `/guides` index | P1 | High | Medium | Q4 | Orphans 0; hub impressions | Day 25 |
| Refresh `/free-ai-journaling` (free-tier table), `/is-ai-journaling-private` (processor list), `/emotional-check-in` (adult questions section) | P1 | Med-High | Medium | Q3 | GSC impressions per page | Day 30 |
| `/for-business/whatsapp-wellbeing` + `/for-business/security` + `/for-business/pilot` | P0 (B2B) | High | Medium | Processor list, cohort threshold decision | Business-page engaged sessions; real pilot submissions | Day 30 |
| Pilot form → server endpoint/CRM (replace `mailto:`) | P1 | High | Medium | - | Real pilot submissions (key event) | Day 30 |
| Third-party presence sprint: Product Hunt listing, AlternativeTo (as alternative to Rosebud/Stoic/Day One/Reflectly), AI-tool directories, Crunchbase; G2/Capterra for business | P1 | High (GEO) | Medium | Stable positioning copy | 8+ indexed third-party profiles | Day 30 |
| Bylines + "Reviewed by" (credentialed reviewer) on YMYL-adjacent pages; editorial policy + corrections page | P1 | Medium | Medium | Recruit reviewer | CORE-EEAT Ept/T re-score | Day 30 |
| First monthly AI-visibility re-run (same 58 prompts, same tools) logged to `guide/ai_citation_log.md` | P2 | Measurement | Low | - | Mentions/citations vs baseline (0) | Day 30 |

## 25. 60-Day Growth Plan (days 31–60)

| Task | Priority | Impact | Effort | Dependency | KPI | Horizon |
|---|---|---|---|---|---|---|
| `/best-ai-journaling-apps` (disclosed roundup) + `/alternatives/mindsera`, `/alternatives/day-one` | P1 | High | Medium-High | Verified competitor data records (§17.2) | Impressions/positions; `/join` starts from /alternatives (GA4) | Day 45 |
| Consolidate cannibalising pages (`/inner-alignment` ↔ `/philosophy-inner-alignment`; guided-reflection ↔ reflection-questions pairs) with 301s | P2 | Medium | Medium | GSC query data (≥4 weeks) | Fewer pages competing per query | Day 50 |
| `/100-conversations` → `/research` hub: methods appendix, aggregate CSV, author, "how to cite"; 2 dated research posts | P1 | High (citations) | Medium | Data owner sign-off | Referring domains / unlinked mentions | Day 60 |
| Burnout: refresh the orphaned `/languishing-vs-burnout-vs-depression` into a non-clinical "signs of burnout" self-check; NEW `/for-business/workplace-burnout` | P1 | Med-High | Medium | Reviewer in place | GSC impressions for burnout queries (IN/SG) | Day 50 |
| B2B: `/for-business/eap-alternative` (complement framing), `/anonymous-wellbeing-check-ins`; retitle `/for-business` with "employee engagement" wording | P1 | Med-High | Medium | Security page live | Pilot-call bookings | Day 60 |
| CRO A/B tests: hero headline (H1–H5) and `/join` copy | P1 | Medium | Low-Med | Q8 wired (primary metric = WhatsApp starts) | Delta vs control (Promote/Keep-testing/Rollback/Unproven) | Day 60 |
| Digital PR: 3–5 relevant pitches (§21.1), founder-led LinkedIn articles, 1 podcast | P2 | Medium | Medium | Research asset ready | Earned mentions, referring domains | Day 60 |

## 26. 90-Day Growth Plan (days 61–90)

| Task | Priority | Impact | Effort | Dependency | KPI | Horizon |
|---|---|---|---|---|---|---|
| Cadence: 2–4 dated, bylined pieces/month from the editorial matrix (§17.1), refreshing before publishing new | P1 | High (topical authority) | Ongoing | Reviewer in place | Non-brand clicks (GSC), pages with impressions | Ongoing |
| Monthly AI-visibility + rank re-run; quarterly CITE re-audit once a backlink export exists | P2 | Measurement | Low | Backlink tool or GSC links export | AI share-of-voice vs Rosebud/Reflection/Mindsera/WellHR/Thryve | Monthly |
| Wikidata item for GenMyo once ≥2 independent sources exist | P2 | Medium (entity) | Low | Earned coverage | Brand SERP disambiguated; `kg.py reconcile` resolves | Day 90 |
| Market pages, India-first (GSC §7.0): Hindi versions of the top 2–3 pages; Singapore B2B burnout/engagement page | P2 | Medium | Medium | Team confirms India/SG commercially | IN/SG impressions and clicks (GSC) | Day 90 |
| Short video: "what a 2-minute WhatsApp reflection looks like" (YouTube) | P3 | Medium (SERP video slot, GEO) | Medium | Consent for any real exchange | Video views; SERP video presence | Day 90 |
| Anonymised, consented pilot case study | P1 (B2B) | High | Medium | First pilot complete | B2B conversion rate | Day 90 |

> **No ranking, traffic or conversion outcome is promised.** Read every change against a control with a fixed readback window (§27).

---

## 27. Recommended Tracking and KPIs

*Skills: `performance-monitor` (report mode, then alert mode) and `rank-tracker` (first baseline).*

### 27.1 Ranking baseline and tracking set

#### 4. Observed ranking footprint (rank-tracker, first baseline)

Every row: **"observed via WebSearch, single sample, not a rank-tracker measurement"**. The engine is the WebSearch tool (US-only index; locale, device and language not controllable), observed 2026-11-03. Firecrawl live SERP was unavailable (keyless quota exhausted, HTTP 429). No prior baseline exists, so **there are no deltas**.

| # | Query | genmyo.ai observed? | Observed position | Who ranks instead (top observed) |
|---|---|---|---|---|
| 1 | GenMyo | No | not in returned set (~10) | MyoGen, MYO genes, MyoGene Bio (name collision) |
| 2 | "genmyo.ai" -site:genmyo.ai | No | - | Genmo (genmo.ai), GenMyArt |
| 3 | The Mirror Project GenMyo | No | - | "The Mirror" game platform, Revit |
| 4 | genmyo whatsapp | No | - | Genmoji, GenosOS |
| 5 | genmyo reflection (site-restricted to genmyo.ai) | Yes | 1 (`/blog`), 2 (`/`) | Indexing check only: **pages are indexed** |
| 6 | Rajit Punshi | No | - | Wikipedia (no GenMyo mention) and mirrors |
| 7 | whatsapp journaling | No | - | Lifehacker AU, Today Has Been (Product Hunt, TrendHunter), Purpose Quest |
| 8 | guided reflection whatsapp | No (Wellfound profile is #1) | - | wellfound.com/company/genmyo, Reflection.app |
| 9 | ai guided reflection | No | - | arXiv, Stanford d.school, education sites |
| 10 | ai journaling whatsapp | No | - | dev.to, Purpose Quest (G2), n8n, Rory AI (PH), folk |
| 11 | emotional check in | No | - | Worksheets, ANZMH, NHS PDF, Carepatron |
| 12 | emotional check-in questions for adults | No | - | NeuroLaunch, Calm, Alo Moves |
| 13 | feeling stuck in life | No | - | ChoosingTherapy, Harley Therapy, Meaning Movement |
| 14 | feeling stuck in your 20s | No | - | Medium, podcasts (Psychology of Your 20s, Mel Robbins) |
| 15 | reflection questions after a breakup | No | - | Business Insider, marriage.com, Symmetry Counseling |
| 16 | rosebud alternative | No | - | AlternativeTo, OpenAlternative (mostly Rosebud the game AI) |
| 17 | employee wellbeing whatsapp | No | - | Discovery, Personnel Today, WellHR (G2) |
| 18 | anonymous employee wellbeing whatsapp pilot India HR | No | - | Habuild, AEA RCT registry, WellHR, Sukha |
| 19 | ai journaling vs therapy | No | - | Rosebud blog ×3, Simply Psychology, mylifenote |
| 20 | is ai journaling private | No | - | Day One, Stoic, privateclaude, Reflection.app |
| 21 | languishing vs burnout vs depression | No | - | Calm, BetterUp, Bed Threads |
| 22 | free ai journaling no app | No | - | folk, Mindsera, mylifenote, Reflection |
| 23 | "100 Conversations Report" reflection | No | - | 1001 Conversations and others (the report is not discoverable by its own title) |

**Read:**
- genmyo.ai is indexed, but in this sample it does not surface for **any** brand or non-brand query.
- The brand query problem (I03) matters more than the cluster pages: "GenMyo" is treated as a misspelling of Genmo/MyoGen.
- This matches the GA4 pattern of organic traffic landing on home and brand pages (likely Google-specific brand navigation). **Validate in GSC**; this sample is not Google.

##### 4.1 Recommended tracking set (Google, GSC plus a weekly SERP check; locale: IN, SG, GB, US desktop and mobile)

- **Brand (5):** genmyo · genmyo ai · genmyō · mirror project whatsapp · genmyo for business
- **B2C money/intent (12):** whatsapp journaling · journaling on whatsapp · guided reflection whatsapp · ai guided reflection · ai journaling whatsapp · ai journaling free no app · rosebud alternative · stoic app alternative · emotional check in · emotional check-in questions · reflection questions · daily reflection prompts
- **B2C problem/cluster (5):** feeling stuck in life · feeling stuck in your 20s · stuck in a job · languishing vs burnout vs depression · reflection questions after a breakup
- **Trust (2):** ai journaling vs therapy · is ai journaling private
- **B2B (4):** employee wellbeing whatsapp · anonymous employee wellbeing tool · employee mental wellbeing program india · eap alternative small company
- **Controls (3, unaffected by GenMyo changes):** "what is journaling" · "gratitude journal prompts" · "mindfulness meaning". Use these to separate algorithm or seasonality noise from GenMyo-caused movement.

**Competitor watchlist:** reflection.app · rosebud.app · mindsera.com · getstoic.com · todayhasbeen (WhatsApp) · Purpose Quest · folk · Day One (privacy queries) · WellHR / Sukha / Discovery Healthy Company (B2B WhatsApp wellbeing).

**Cadence:**
- Brand and money terms: weekly.
- Cluster terms: every 2 weeks.
- B2B terms: monthly.
- GEO prompt panel (10 fixed prompts × ChatGPT, Perplexity, Gemini, Claude): monthly. Log each engine's result in `guide/ai_citation_log.md`.

**Ledger commands for the team to start tracking** (not run here, because the audit writes nothing):
```bash
py -3 -I "$P/scripts/connectors/ledger.py" record genmyo.ai --source rank --data '{"whatsapp journaling": null, "guided reflection whatsapp": null, "genmyo": null}'
py -3 -I "$P/scripts/connectors/ledger.py" diff genmyo.ai --source rank
py -3 -I "$P/scripts/connectors/ledger.py" trend genmyo.ai --source rank --field "guided reflection whatsapp"
```
Use GSC average position (Measured) as the values once GSC is connected. Never record WebSearch observations as positions.

### 27.2 Measurement plan, event map, dashboard, alerts and readback rules

#### 5. Measurement plan (performance-monitor)

##### 5.1 `report` mode - snapshot (User-provided GA4 aggregate, 2026-07-19 → 2026-10-14)

**Data caveats:**
- Dev, localhost and Vercel-preview traffic polluted the property until the production-host gate (T1). The gate is coded but, per the audit, the deploy is pending, so the clean window starts at deploy date.
- Key events began 2026-09-07. They are event counts, not users.
- 2026-09-11 is missing.

| Section | Metric | Jul (13 days) + Aug | Sep + Oct 1–14 | Change (Calculated, not a controlled read) |
|---|---|---|---|---|
| Traffic | Sessions | 569 (130 + 439) | 390 (210 + 180) | −31% (the Aug 15 spike of 67 sessions and the window lengths confound this) |
| Traffic | Views | 1,235 | 1,031 | −17% |
| Traffic | Engagement rate | 61.5% / 52.8% | 50.0% / 64.4% | Oct up; dev traffic contaminates both |
| Conversions | Key events | 0 (not instrumented) | 160 (72 + 88) | Not comparable: instrumentation began 09-07 |
| Acquisition | Direct share | 53.5% (90-day) | - | Target: falling as UTMs roll out |
| Acquisition | Organic sessions | 267 / 90 days (~89/month) | - | 6.7 key events per 100 sessions vs 22.7 direct |
| Rankings | - | See §4 (first baseline, WebSearch only) | | GSC needed |
| GEO/AI | AI-assistant sessions | 12 / 90 days | - | Unproven (tiny n) |
| CITE | - | NOT_SCORED (§1) | | |
| CORE-EEAT | - | Not yet evaluated here (reported by GEO/content agent) | | |
| Backlinks | - | N/A (no export) | | |
| Content | Cluster pages in top-25 by views | 1 (`/emotional-check-in`, 7 views, 42.9% engagement) | | |

**Decision:** every movement above is **Unproven**. There is no control, and pollution plus instrumentation changes dominate. Re-baseline on the first 28 clean days after the T1 deploy.

##### 5.2 KPI definitions

| KPI | Definition | Source | Baseline (label) |
|---|---|---|---|
| Qualified sessions | Sessions on production host, excluding the internal-traffic filter | GA4 | Unknown (re-baseline post-T1) |
| CTA → Join rate | `join_page_view` users ÷ `cta_whatsapp_click` users | GA4 funnel | Unknown |
| Join start rate | `join_form_start` ÷ `join_page_view` (users) | GA4 | Unknown |
| **Registration rate (primary on-site KPI)** | `join_form_submit` (crisis_hold=false) users ÷ `join_page_view` users | GA4 | Unknown. Polluted proxy: 156 key events on `/join` with correct title over 90 days (User-provided). |
| Save-failure rate | `join_form_submit_fallback` ÷ (submit + fallback) | GA4 | New event; baseline after deploy |
| Handoff rate | `whatsapp_redirect` ÷ `join_form_submit`, split by `redirect_source` (button vs qr) | GA4 | Unknown |
| **Activation (north-star)** | `whatsapp_conversation_started` ÷ `join_form_submit` (stitched by `lead_id`) | GA4 MP from Mirror backend | **Not measurable**: backend does not call `/api/ga4-mp` yet |
| Reflection completion | `reflection_completed` ÷ `whatsapp_conversation_started` | GA4 MP | Not measurable |
| Crisis-routed registrations | count of `join_form_submit` with `crisis_hold=true` | GA4 | Report separately; **exclude from conversion KPIs** |
| Organic key-event rate | Organic registrations ÷ organic sessions | GA4 + GSC | 6.7/100 (polluted) |
| AI-assistant sessions | Channel group "AI assistants" | GA4 | 12 / 90 days |
| B2B pilot intent | `business_form_submit` users ÷ `business_page_view` users | GA4 | Unknown (`/for-business` real traffic ~35 views / 90 days) |
| Brand SERP ownership | genmyo.ai results on page 1 for "genmyo" | GSC / SERP check | 0 (WebSearch sample) |

##### 5.3 Event map (verified in source)

| Funnel step | Event | Fires (file) | Site-measurable? | Notes |
|---|---|---|---|---|
| B2C 1 | `cta_whatsapp_click` | Global delegated click on links to `/join`; params `button_location`, `cta_text`, `page_path` (`src/lib/analytics.ts`) | Yes | Name says WhatsApp but it actually measures CTA → /join (correct, since the form is mandatory) |
| B2C 2 | `join_page_view` | `/join` mount (`Join.tsx:320`); `entry_source` = first CTA in session | Yes | |
| B2C 3 | `join_form_start` | First field focus (`Join.tsx:325`) | Yes | `form_field_focus` also fires per field |
| B2C 3a | `join_beat` | `reached` / `completed` / `abandoned` per conversational step (`JoinConversation.tsx`) | Yes | Drop-off diagnostic; register `beat` and `beat_action` as custom dimensions |
| B2C 4 | `join_form_submit` (key event) | **Only when the primary register API returns `response.ok`** (`Join.tsx:631-633`). Also fires on a successful crisis-hold registration (`crisis_hold: true`, `Join.tsx:561`). | Yes | Audit item T5 is now resolved in code. **New issue:** crisis registrations count as key events. Filter `crisis_hold=false` in KPI reports, or rename the crisis path event. |
| B2C 4b | `join_form_submit_fallback` | Primary API non-OK or network error; backups (email, Google Form, AWS) still run | Yes | Not a key event; monitor as a reliability guardrail |
| B2C 5 | `whatsapp_redirect` | Success-screen button or QR (`Join.tsx:737/751`, `JoinConversation.tsx:982`); `redirect_source` | Yes (intent only) | A click does not prove WhatsApp opened |
| B2C 6 | `whatsapp_conversation_started` | Server-side `POST /api/ga4-mp` (allow-listed; rejects phone, email, name, context) | **Backend-only**, not wired | P0: Mirror backend must call it on the first inbound message with `lead_id`, `ga_client_id`, `ga_session_id` |
| B2C 7 | `reflection_completed` | Same endpoint | **Backend-only**, not wired | Never send reflection text or emotion labels |
| Side | `quiz_start` / `quiz_complete` | `/quiz` | Yes | Quiz → join assist path |
| Legacy | `cta_view`, `reflection_started`, `perk_claimed`, `desktop_qr_shown`, `form_start` | Legacy helpers | Yes | Clean up or document; avoid double-counting in explorations |
| B2B 1 | `business_page_view` | `ForBusiness.tsx:547` | Yes | Duplicates `page_view`; fine for funnel |
| B2B 2 | `business_trust_table_view`, `business_mirror_demo_click`, `business_trust_pack_cta` | `ForBusiness.tsx` | Yes | Engagement signals |
| B2B 3 | `business_form_start` (+ `form_start` business_pilot) | `BusinessPilotForm.tsx:102-103` | Yes | |
| B2B 4 | `business_form_submit` (+ `business_trust_pack_request`) | `BusinessPilotForm.tsx:204-213` | **Intent only** | It fires **before** a `mailto:` opens, so it does not prove an email was sent. True pilot leads are backend/CRM-only (inbox). Recommend a server endpoint or form backend, then mark a confirmed `business_demo_request` as the key event. |
| B2B 5 | Pilot call booked / pilot signed | CRM | Backend-only | Import as offline conversion or track manually |

**Constraint respected:** the `/join` registration form stays mandatory. No recommendation adds direct-to-WhatsApp links. Homepage copy that says "No download, no form" conflicts with this (see §6).

##### 5.4 Funnel dashboard spec (GA4 Exploration + Looker Studio)

1. **B2C funnel (closed, users).** `cta_whatsapp_click → join_page_view → join_form_start → join_beat(completed, last) → join_form_submit[crisis_hold=false] → whatsapp_redirect → whatsapp_conversation_started → reflection_completed`.
   - Breakdowns: device, `entry_source`, `redirect_source`, session default channel group (with AI-assistant and merged social groups), landing page.
2. **Join beat drop-off.** Bar chart of `join_beat` `abandoned` by `beat_index`.
3. **Reliability panel.** `join_form_submit_fallback` share and `/api/ga4-mp` 4xx/5xx counts (Vercel logs).
4. **Acquisition.** Sessions and registration rate by channel group. UTM coverage = share of non-direct sessions.
5. **B2B.** `business_page_view → business_form_start → business_form_submit` plus CRM-confirmed leads (manual monthly input).
6. **Search and GEO.** GSC clicks, impressions and position for the tracking set; AI-assistant sessions; monthly AI-citation prompt log.
7. **Safety (separate tab, aggregate only).** Count of `crisis_hold=true` registrations. Never joined to any identifier view.

##### 5.5 `alert` mode spec (thresholds **Estimated**, from the skill quick reference; there is no volatility baseline yet, so re-tune after 8 clean weeks)

| Alert | Trigger | Priority | Check |
|---|---|---|---|
| Organic traffic | −15% WoW (warning) / −30% WoW (critical) vs trailing 28-day same-weekday median | High / Critical | Daily |
| **Steep-decline (always on)** | Organic sessions or aggregate tracked-keyword rank >30% below trailing 28-day median | Critical | Daily |
| Registrations | `join_form_submit` (crisis_hold=false) users −30% WoW, or 0 for 48h | Critical | Daily |
| Save failures | `join_form_submit_fallback` share >10% of submits in 24h | Critical (data loss / UX) | Daily |
| Activation | `whatsapp_conversation_started` ÷ `join_form_submit` <50% of trailing median (once wired), or 0 for 24h | Critical | Daily |
| Keyword positions (GSC) | >3 drop (warning) / >5 drop (critical) on brand and money terms | Medium / High | Daily → weekly |
| Indexed pages (GSC) | −5% (warning) / −20% (critical) | High | Weekly |
| Core Web Vitals | Any template "Needs improvement" / "Poor" (CrUX / PSI) | Medium / High | Weekly |
| AI-citation loss | Any key prompt loses a GenMyo citation (warning) / >20% of the panel (critical) | Medium / High | Monthly panel (weekly once there are wins) |
| Security | Any GSC security issue | Critical | Daily |

- **Routing:** email to founder and web lead. Critical alerts also go to WhatsApp/Slack.
- **Cooldown:** 24h.
- **Maintenance windows:** deploy days.
- **A fired alert opens a readback; it is not a verdict.**

##### 5.6 Readback rules (measurement-protocol)

**Windows, fixed before each change:**

| Change type | Readback days |
|---|---|
| Content refresh | 7 / 14 / 28 / 56 |
| New content | 14 / 28 / 56 / 90 |
| Technical fix (e.g. F1 canonical/redirect, S1 meta) | daily × 7, then 28 |
| GEO / AI surfacing | weekly |

**Required fields:** change ref and hash, owner, baseline/candidate/control windows, primary and guardrail metrics, decision, caveats, and next readback date.

**Decision rule (judged on delta vs control keywords or pages, not raw delta):**
- **Promote:** beats control past the pre-set bar with guardrails intact.
- **Keep-testing:** trending, but only under a pre-registered continuation rule.
- **Rollback:** loses by the same bar, or breaches a safety, legal or data guardrail. This can be immediate.
- **Unproven:** everything else. No significance is not proof of no effect.

**Coordinator notes:**
- **GA4 "AI assistants" channel group.** Place it above Referral. Regex: `chatgpt\.com|openai\.com|perplexity\.ai|copilot\.microsoft\.com|copilot\.com|gemini\.google|bard\.google\.com|claude\.ai|anthropic\.com|deepseek\.com|poe\.com|edgeservices\.bing\.com`
- **Never use UTMs on internal links** (T-13). Use `data-cta-location` (already supported by the analytics click delegation) and event parameters.
- **Privacy.** Never send reflection text, emotion labels, phone, email or crisis details to GA4. `/api/ga4-mp` already rejects these (Measured in source).

---

## 28. Final Strategic Recommendations

1. **Fix discoverability before you produce more.** About 45 pages exist and almost none can rank. The two P0 issues (host conflict, orphans) plus the undeployed local fixes are the cheapest large win in this audit.
2. **Own "guided reflection on WhatsApp" as a category.** It's pre-demand: no Autocomplete modifiers, and an AI engine answered that no such consumer product exists. Use one definitive page, consistent naming, third-party listings that repeat the same one-line description, and a Wikidata item once you've earned it.
3. **Go where the demand is, and where intent is commercial and SERPs are soft.**
   - **Demand:** India's biggest fit topics are **overthinking, burnout and starting journaling** (§7.2). Build one strong, non-clinical page for each.
   - **Commercial and soft SERPs:** alternatives, the free/"writes back" AI-journaling tail, and ICP-language problem pages ("busy but unfulfilled").
   - **Avoid:** "feeling stuck in life", "therapy" and other head terms owned by government and health publishers.
4. **Make trust the moat in a YMYL-adjacent category:**
   - Every number has a method and a date.
   - Every illustration is labelled.
   - Named authors and a credentialed reviewer.
   - A published processor list and cohort threshold.
   - A strict non-clinical boundary and no crisis-intent acquisition.
5. **Run B2B as its own motion.** Six focused `/for-business/*` pages, G2/Capterra presence, a server-side pilot form and real pilot evidence. HR buyers never feed the consumer funnel or its metrics.
6. **Measure the real conversion.** Wire `whatsapp_conversation_started` (GSC is connected and already shows the baseline). Until then, no channel or page can be judged on activation.

**Decisions only the team can make:**
- Canonical host (www or apex).
- Confirm **India first, Singapore second** (what Search Console shows) as the commercial priority.
- Actual WhatsApp messaging behaviour (proactive daily prompt or user-initiated).
- Minimum reporting cohort size.
- Whether the Rajit Punshi Wikipedia article is the founder.
- Whether to keep or noindex `/linktree`.
- Whether to build `/whatsapp-journaling` (and drop its redirect).

---

## 29. Sources, Methodology and Data Limitations

### 29.1 Methodology

- **Orchestration:** 16 `aaron-marketing` SEO/GEO skills invoked explicitly in the user-mandated order. Their instructions were executed by 5 parallel research agents (technical/on-page/structure/markup; keywords/SERP; competitors/gap/page plays; GEO/CORE-EEAT; authority/claims/rank/performance), then synthesised by the coordinator.
- **Spot-checks by the coordinator:**
  - Live redirect status of `/whatsapp-journaling`, `/ai-journaling` and `/reflection-prompt-generator` (308, Measured).
  - The apex 307 (Measured).
  - PSI retry (429).
  - `git status` (20 uncommitted modified files plus new guide files; this audit added only this report).
- **Follow-ups in the owner's Chrome (Claude in Chrome), after the main run:**
  - Google Search Console (Performance, Generative AI features, Page indexing).
  - Google Trends (via its own data endpoints).
  - Google "People also ask".
  - ChatGPT (temporary, unpersonalised), Perplexity (incognito), Gemini (temporary), Bing Copilot Search, Google AI Overviews.
  - Google Ads had no account, so Keyword Planner was not used. Bing Webmaster Tools was not set up.
- **Date and context:** all live observations 2026-11-03. Default engine locale unless a country is stated. Single samples (SERPs and AI answers vary); re-run before acting on any one result.

### 29.2 Data limitations

| Data | Status | Impact |
|---|---|---|
| Search Console (queries, impressions, CTR, position, countries, indexing) | **Read in-browser after the main run (§7.0)**, 3-month window; no API export | Confirms brand-only organic traffic, India/Singapore as the main markets, and 62 non-indexed pages (35 discovered-not-indexed, 24 alternate-canonical) |
| Keyword volume / KD / CPC (Keyword Planner, Ahrefs, Semrush) | **Unavailable** (no Google Ads account; relative demand from Trends only, §7.2) | Opportunity and True Difficulty scores NOT_SCORED; weighted scores are Estimated |
| Backlinks / referring domains / DA | **Unavailable** (GSC's Links report is available to the owner but was not read) | CITE NOT_SCORED; backlinks mode NEEDS_INPUT. Next step: export GSC → Links |
| Core Web Vitals (PSI/CrUX) | **Unavailable** (PSI daily quota 429; GSC's Core Web Vitals report exists but was not read) | Performance read from curl sizes only (Estimated risk). Next step: GSC → Core Web Vitals |
| Google Trends | Read in-browser after the main run (§7.2), IN + SG, 12 months; relative only | Relative interest for ~40 terms in IN and SG; absolute volumes still need Keyword Planner |
| PAA / SERP features | **Not observable** with the API tools; Google AI Overviews observed for 5 prompts in-browser (§11.3) | Other feature claims omitted |
| ChatGPT, Perplexity, Gemini, Copilot, AI Overviews | **Tested in the user's Chrome (§11.3)**, single samples. Gemini partial (errors); Copilot app needed sign-in, so Bing Copilot Search used; Perplexity brand query hung | Results are single observations localised to India; re-run monthly |
| GA4 | Aggregate export only, polluted by dev traffic before host gating; no geography | Baselines are directional |
| Firecrawl / Tavily / GDELT / Wayback | Partly rate-limited or offline | Fallbacks noted per section (WebSearch, `sitemap.py`) |

### 29.3 Source lists by research stream

> Paths starting `scratchpad/…` refer to the research agents' temporary working files. They are **not retained** with this report; the findings they support are reproduced in the sections above.

#### Keywords and SERPs

#### Limitations / NEEDS_REFRESH

- **Volume, KD, CPC: Unknown for all 240 rows.** Connect GSC (striking-distance 5–20) and an SEO tool before any final prioritisation. Opportunity = NOT_SCORED.
- **PAA, AI Overview and featured snippets: not observable.** A manual incognito SERP check (US + one target market) for the P0/P1 queries is needed to label AI Overview presence.
- **Rate limits.** Firecrawl's keyless tier returned HTTP 429 after 21 queries (retry ~24 h), and Tavily hit its hourly cap after 13 queries. Missing: `site:genmyo.ai` on Google, SG/IN SERP for "feeling stuck in life" and "employee wellbeing platform" (SG), and SERPs for "emotional check in questions for adults", "how to understand my emotions" and "ai self reflection prompts". Mark these `NEEDS_REFRESH`.
- Reddit evidence partly comes via third-party mirrors (reddit.sentinel-team.org, reddit.birdcat.cafe). Thread titles were cross-checked against direct reddit.com URLs in Firecrawl where possible.
- Many WS-surfaced "best of" pages are competitor-authored or look AI-generated (e.g. *.pages.dev). Competitor claims, such as Rosebud's free-plan retirement on 2026-09-30, are **unverified**.

#### Sources (accessed 2026-11-03)

**Tools / endpoints**
- Google Autocomplete via `suggest.py`: suggestqueries.google.com (unofficial). Raw outputs in `scratchpad/audit/kw/*.txt` (86 files).
- Firecrawl keyless search: raw output in `scratchpad/audit/serp/firecrawl.txt`.
- Tavily keyless search: raw output in `scratchpad/audit/serp/tavily.txt`.
- Wikimedia Pageviews API (en.wikipedia, monthly, 2025-11 → 2026-10). Introspection: 6,280 → 5,448 (↓, Jan peak 8,263). Self-awareness: ~9.3k flat (Sep spike 12,345). Employee_assistance_program: 1,014 → 693 (↓ ~32%). Workplace_wellness: ~770–1,057 (↔). **Proxy only.**

**SERP / page URLs cited**
- https://positivepsychology.com/introspection-self-reflection/
- https://www.betterup.com/blog/self-reflection-questions
- https://www.reddit.com/r/productivity/comments/repygu/what_are_some_good_selfreflective_questions_to/
- https://dayoneapp.com/blog/self-reflection/
- https://www.calm.com/blog/the-power-of-reflection-and-setting-intentions
- https://www.samhsa.gov/
- https://www.bbc.com/articles/czj4pldxr88o
- https://psychcentral.com/blog/feeling-stuck-in-life-tips-to-move-forward
- https://www.reddit.com/r/selfimprovement/comments/13swh69/feeling_stuck_at_29_ive_missed_out_on_so_much_in/
- https://www.reddit.com/r/GetMotivated/comments/1gl7ljn/how_to_overcome_the_feeling_of_being_stuck_in
- https://www.quora.com/Im-feeling-stuck-in-life-What-should-I-do-next
- https://nowyouretalkingtherapy.co.uk/feeling-stuck-in-life-is-it-anxiety-depression-or-something-else
- https://www.nhs.uk/nhs-services/mental-health-services/where-to-get-urgent-help-for-mental-health
- https://greatergood.berkeley.edu/article/item/feeling_lost_here_are_four_steps_to_finding_your_path
- https://www.reddit.com/r/getdisciplined/comments/d0d7pf/need_advice_how_do_u_get_over_the_feeling_of/
- https://www.reddit.com/r/emotionalneglect/comments/1obwlom/title_i_feel_disconnected_from_myself_and_reality/
- https://www.calm.com/blog/feeling-disconnected
- https://my.clevelandclinic.org/health/diseases/9791-depersonalization-derealization-disorder
- https://www.nhs.uk/mental-health/conditions/dissociative-disorders/
- https://www.nyctherapeuticwellness.com/emotional-check-ins-for-adults-10-questions-to-ask-yourself/
- https://nickwignall.com/self-aware-people/
- https://www.quora.com/How-do-I-increase-my-self-awareness-to-know-what-areas-I-must-improve
- https://www.quora.com/How-can-you-have-clarity-on-what-you-really-want-in-life
- https://www.reddit.com/r/selfimprovement/comments/1458eio/what_are_the_best_methods_for_gaining_sharp/
- https://coachforlife.in/busy-but-unfulfilled-productivity-escape/
- https://timesofindia.indiatimes.com/life-style/relationships/work/the-real-reason-youre-always-busy-but-still-unfulfilled/articleshow/121616607.cms
- https://www.reddit.com/r/selfimprovement/comments/a3uw5n/i_live_a_good_life_but_i_feel_deeply_unfulfilled/
- https://www.reddit.com/r/simpleliving/comments/12uaaap/how_do_i_stop_feeling_overwhelmed_all_the_time/
- https://hbr.org/2019/10/how-to-deal-with-constantly-feeling-overwhelmed
- https://www.reddit.com/r/digitaljournaling/comments/1d6vm97/best_aiassisted_digital_journal/
- https://mindsera.com/articles/the-7-best-ai-journaling-apps-in-2026-tested
- https://www.reflection.app/
- https://www.reflection.app/blog/ai-journaling-apps-compared
- https://www.rosebud.app/blog/top-6-ai-journaling-app-for-mental-wellness
- https://www.dayora.ai/
- https://blog.mylifenote.ai/ai-journaling-apps-compared/
- https://blog.mylifenote.ai/rosebud-journal-alternative/
- https://blog.mylifenote.ai/stoic-app-alternative
- https://www.reddit.com/r/ProductivityApps/comments/1d1l2vm/ai_journaling_mindsera_or_rosebud/
- https://lound.ai/blog/best-rosebud-alternatives-2026/
- https://www.glimmo.io/blog/rosebud-alternatives
- https://balancejournal.app/blog/stoic-alternative
- https://www.holstee.com/blogs/mindful-matter/best-journaling-apps
- https://www.reddit.com/r/productivity/comments/1ougco6/any_apps_that_actually_help_with_emotional/
- https://www.futurenoteapp.com/blog/best-self-reflection-apps-2026
- https://childmind.org/science/applied-technologies/mirror
- https://www.reddit.com/r/digitaljournaling/comments/1cm38vw/journaling_with_whatsapp_ai/
- https://lifehacker.com/tech/use-whats-app-as-a-personal-journal
- https://news.ycombinator.com/item?id=41625402
- https://blog.journey.cloud/chat-with-your-journey-journal-on-whatsapp
- https://www.pausa.co/whatsapp-journal
- https://www.youraijournal.com/
- https://www.quora.com/How-can-I-use-WhatsApp-as-my-personal-online-diary
- https://alternativeto.net/software/today-has-been/about/
- https://www.producthunt.com/products/rory-ai-beta-ai-journaling-companion
- https://www.gartner.com/reviews/market/employee-well-being-solutions
- https://www.wellness360.co/corporate-wellness-platform/
- https://peopleinsight.co.uk/wellbeing-apps-workplace/
- https://www.bamboohr.com/platform/employee-experience/wellbeing
- https://www.gojoe.com/blog/best-employee-wellbeing-platforms-uk
- https://www.championhealth.co.uk/insights/the-best-employee-wellbeing-platforms-in-the-uk-2026
- https://www.keka.com/best-employee-wellness-software
- https://www.perkbox.com/au/platform/wellbeing
- https://www.opm.gov/policy-data-oversight/worklife/employee-wellness-programs/
- https://www.surveymonkey.com/learn/employee-feedback/anonymous-employee-surveys/
- https://www.reddit.com/r/careerguidance/comments/dme4ps/is_an_employee_survey_really_anonymous/
- https://www.shrm.org/topics-tools/news/employee-relations/how-anonymous-employee-satisfaction-survey
- https://business.talkspace.com/articles/eap-alternatives
- https://www.springhealth.com/blog/why-spring-health-versus-traditional-eap-alternatives
- https://www.lyrahealth.com/resources/new-approach-to-eap/
- https://sonder.io/resources/blog/average-eap-utilisation-rates/
- https://meditopia.com/en/forwork/articles/modern-eap-alternatives
- https://www.teamazing.com/blog/whatsapp-employee-communication-engagement/
- https://workproud.com/blog/whatsapp-for-employee-communication/
- https://www.joinblink.com/intelligence/the-risks-of-using-whatsapp-for-work
- https://www.leap10x.in/blogs/whatsapp-blue-collar-employee-engagement-beyond-training/
- https://www.reddit.com/r/startups/comments/1qbvvla/do_companies_actually_use_whatsapp_for_internal/
- https://wellhub.com/en-us/blog/wellness-and-benefits-programs/remote-work-wellness
- https://www.vendr.com/marketplace/headspace
- https://g2.com/products/unmind/pricing
- https://www.pluxee.in/blog/top-employee-wellness-programmes-in-india/
- https://www.genmyo.ai/ , https://www.genmyo.ai/blog , https://www.genmyo.ai/privacy , https://genmyo.ai/how-it-works
- https://www.linkedin.com/company/genmyo , https://wellfound.com/company/genmyo
- https://scam.sg/companies/202608773E/genmyo-pte-ltd , https://recordowl.com/company/genmyo-pte-ltd
- https://reflection.ed.ac.uk/reflectors-toolkit/reflecting-on-experience/5r-framework
- https://fond-web-dz5.pages.dev/journaling/why-cant-i-stick-with-journaling
- https://blog.mylifenote.ai/using-ai-for-therapy-and-self-healing-in-2026-capabilities-limits-safe-workflows/

#### Competitors

#### 12. Sources (accessed 2026-11-03)

| Name | URL | Supports | Confidence |
|---|---|---|---|
| GenMyo sitemap | https://genmyo.ai/sitemap.xml | 59-URL inventory | High (Measured) |
| GenMyo home | https://www.genmyo.ai/ | Positioning, trust, CTAs | High |
| GenMyo for-business | https://www.genmyo.ai/for-business | B2B structure, placeholder, pilot | High |
| GenMyo alternatives/rosebud | https://www.genmyo.ai/alternatives/rosebud | Claims audited | High |
| GenMyo alternatives/stoic | https://www.genmyo.ai/alternatives/stoic | Claims audited | High |
| GenMyo ai-journaling-vs-therapy | https://www.genmyo.ai/ai-journaling-vs-therapy | Structure, citations | High |
| GenMyo how-it-works, blog | https://www.genmyo.ai/how-it-works, https://www.genmyo.ai/blog | Steps, FAQ; 2 posts | High |
| GenMyo templated pages (raw HTML) | e.g. https://genmyo.ai/reflection-questions/after-a-breakup | Thin/dup analysis | Medium-High (static HTML only) |
| Rosebud home | https://www.rosebud.app/ | Headline, pricing, trust | High |
| Rosebud usage limits | https://help.rosebud.app/ai-analysis/usage-limits | Bloom/Thrive, weekly caps | High |
| Rosebud sitemap | https://www.rosebud.app/sitemap.xml (via connector) | 229 URLs, 183 blog, 26 resources | High |
| Rosebud review (Life Note) | https://blog.mylifenote.ai/rosebud-review/ | Free plan ended 30 Sep 2026 | Medium (competitor source) |
| Reflection.app home / pricing / sitemap | https://www.reflection.app/, https://www.reflection.app/pricing | Features, pricing, 772 URLs, 105 vs pages | High |
| Reflection vs Rosebud | https://www.reflection.app/best-journaling-apps-compared/reflection-vs-rosebud | Comparison format; Rosebud free plan retired | Medium-High |
| Mindsera home / sitemap | https://www.mindsera.com/, https://mindsera.com/sitemap.xml | Pricing, features, 214 URLs | High |
| Mindsera Rosebud vs Mindsera | https://mindsera.com/articles/rosebud-vs-mindsera | Long-form honest vs format | High |
| Stoic home / sitemap | https://www.getstoic.com/ | Features, streaks, trust; ~1,940 daily-prompt pages | High |
| Stoic pricing (3rd-party) | https://apppricinglab.com/iap/apple/1312926037, https://makeheadway.com/blog/stoic-app-review/ | ~$6.99 / $12.99 per month | Medium |
| Day One pricing / sitemap | https://dayoneapp.com/pricing/ | $0 / $49.99 / $74.99; 723 URLs | High |
| parse.gl AI visibility | https://www.parse.gl/prompts/p/what-is-the-best-journaling-app--bef312d1-b291-4aa2-a0d6-1074078fd4bd | AI answer brand share | Medium (3rd-party method) |
| Wysa sitemap | https://www.wysa.com/sitemap.xml | B2B page set, case studies | High |
| Wysa FDA designation | https://www.businesswire.com/news/home/20220512005084/en | Breakthrough Device (2022) | High |
| Unmind home / sitemap | https://unmind.com/ | Positioning, ISO 27001, /roi, /eap | High |
| Headspace for Organizations | https://organizations.headspace.com/ | B2B positioning, outcomes (vendor) | High (as vendor claims) |
| Calm Business (3rd-party) | https://us.fitgap.com/products/calm-business, https://business.calm.com/team-plan/ | Quote-based pricing | Medium |
| WellHR (G2) | https://ai.g2.com/marketplace/tools/wellhr | WhatsApp B2B competitor | Medium |
| Thryve listings | https://neura.market/ai-tools-directory/new-ai-tools/thryve | WhatsApp wellbeing bot, 50+ languages | Low-Medium (directory) |
| Purpose Quest / Rory AI | https://ai.g2.com/marketplace/tools/purpose-quest, https://www.producthunt.com/products/rory-ai-beta-ai-journaling-companion | WhatsApp journaling bots | Low-Medium |
| Spill EAP alternatives | https://www.spill.chat/eap/modern-eap-alternatives | B2B "EAP alternative" SERP owner | High |
| Talkspace EAP alternatives | https://business.talkspace.com/articles/eap-alternatives | Same | High |
| Unmind alternative SERP | https://www.g2.com/products/unmind/competitors/alternatives | Review-site owned SERP | High |
| Live SERP pulls | firecrawl keyless search (13 queries) + WebSearch (9 queries) | §3 table | Medium-High (single snapshot, US) |
| Life Note Stoic alternative | https://blog.mylifenote.ai/stoic-app-alternative/ | #1 for "stoic journal app alternative" | High (Measured) |
| NYT Wirecutter Day One | https://www.nytimes.com/wirecutter/reviews/day-one-journaling-app-review/ | Earned-media SERP presence | High |

#### GEO / AI visibility

#### 10. Sources

| URL | Date | Supports | Confidence |
|---|---|---|---|
| https://www.genmyo.ai/ and /emotional-check-in, /100-conversations, /how-it-works, /for-business, /team, /founders-story, /guided-reflection, /ai-journaling-vs-therapy, /is-ai-journaling-private, /free-ai-journaling, /alternatives/rosebud, /alternatives/stoic, /feeling-stuck, /feeling-stuck-but-busy, /languishing-vs-burnout-vs-depression, /knowing-what-you-want, /reflection-questions/feeling-stuck-at-work (raw HTML) | 2026-11-03 | On-page content, schema, claims, answer blocks, visible labels | High (Measured) |
| https://www.genmyo.ai/robots.txt + `robots.py --check-ai-bots` | 2026-11-03 | AI crawler access | High |
| https://www.genmyo.ai/llms.txt, /llms-full.txt, /sitemap.xml; curl status genmyo.ai → www (307) | 2026-11-03 | llms.txt coverage, canonical and host mismatch | High |
| `schema_lint.py` (5 pages) | 2026-11-03 | 0 errors; sameAs, FAQ and HowTo warnings | High |
| Wikidata reconciliation (`kg.py reconcile "GenMyo"`) | 2026-11-03 | No GenMyo entity; Genmyoan / Ono Genmyo collisions | High |
| `rubric-score.py score` (run_home.json, run_eci.json) | 2026-11-03 | CORE-EEAT typed results and intervals | High for the scorer; Medium for item judgements |
| Claude WebSearch (queries in §4a and §5) | 2026-11-03 | Surfacing, competitors, cited domains, entity confusion | Medium (single run per wording; US-default index) |
| `tavily.py search --answer` → audit/tavily.jsonl | 2026-11-03 | Tavily surfacing and citations | Medium for Tavily; Low as a proxy for other engines |
| `firecrawl.py search` → audit/firecrawl*.jsonl | 2026-11-03 | Google organic top 10 | Medium (region default; AI Overviews not observable) |
| https://en.wikipedia.org/wiki/Rajit_Punshi (via search) | 2026-11-03 | Founder has a Wikipedia article with no GenMyo link | Medium (identity inferred from /team credentials; client to confirm) |
| https://wellfound.com/company/genmyo (via search; fetch returned 403) | 2026-11-03 | The only third-party GenMyo profile surfaced | Medium |
| mindsera.com/articles/rosebud-vs-mindsera; blog.mylifenote.ai (multiple); reflection.app/blog/ai-journaling-apps-compared; rosebud.app/blog/top-10-ai-journaling-apps-for-self-reflection | 2026-11-03 | Vendor listicles dominate C/D answers | High (observed) |
| g2.com/sellers/wellhr; toolspedia.io/ai-tool/thryvechat; producthunt.com (Annabelle, Reflection Companion) | 2026-11-03 | WhatsApp wellbeing competitors cited through directories | High (observed) |
| simplypsychology.org/articles/ai-journaling-vs-therapy; arxiv.org/pdf/2604.06477; arxiv.org/pdf/1710.05259 | 2026-11-03 | Academic and health sources preferred for D-group prompts | High (observed) |

#### Authority, claims, measurement

#### 7. Sources (accessed 2026-11-03)

| URL / source | Supports | Confidence |
|---|---|---|
| curl `https://genmyo.ai` → 307 to www; `https://www.genmyo.ai` headers (HSTS, XFO); canonical tags on `/` and `/quiz` | F1 host/canonical conflict; T07 | High (Measured) |
| `doh.py query genmyo.ai` TXT | T06 DNS facts | High |
| `kg.py search GenMyo` / `search "Rajit Punshi"` / `entity Q7286174` | I01 | High |
| https://en.wikipedia.org/wiki/Rajit_Punshi (last edit 2026-11-02; notability tag Nov 2026) | Founder identity; claim #26; F3 caution | Medium (BLP lacking sources) |
| `wayback.py genmyo.ai` / `www.genmyo.ai` (0 captures; IA "Temporarily Offline") | I06 Unknown | Low (service outage) |
| `gdelt.py '"genmyo.ai"'`, `'"Rajit Punshi"'` (0 articles, 90 days); `'"GenMyo"'` rate-limited | I09, unlinked mentions | Medium |
| `hn.py search '"genmyo"'` (0) | Mentions | High |
| `firecrawl.py search` → HTTP 429 keyless quota | Why WebSearch was used | High |
| https://wellfound.com/company/genmyo (search snippet; fetch 403) | Third-party profile; rank #1 "guided reflection whatsapp" | Medium |
| WebSearch result sets for the 23 queries in §4 | Ranking footprint | Low–Medium (single sample, non-Google) |
| https://www.genmyo.ai/ (WebFetch) | Claims #1, #9, #10, #13, #16, #21; social links; no illustrative label | High |
| https://www.genmyo.ai/100-conversations (WebFetch) | Claims #2–#6; no author | High |
| https://www.genmyo.ai/emotional-check-in (WebFetch) | Claim #7; no author/reviewer | High |
| https://business-standard.com/amp/article/current-affairs/assocham-survey-reveals-that-42-5-of-corporate-employees-suffer-from-depression-115040600448_1.html ; https://www.thenewsminute.com/news/after-delhi-corporate-employees-bengaluru-suffer-most-depression-assocham-study-28796 | ASSOCHAM 2015: 42.5% (self-report, n≈1,250) | Medium–High |
| https://ruralindiaonline.org/en/library/resource/the-burden-of-mental-disorders-across-the-states-of-india-the-global-burden-of-disease-study-1990-2017/ | Lancet Psychiatry 2019 GBD India (197.3M, 14.3%) | High |
| WebSearch "Apollo 2012 survey employees mental health India"; "38.25%" / "25.5%" | No matching source found for Apollo 2012 or the derived %s | Medium (absence of evidence) |
| Repo: `guide/genmyo_ga4_seo_geo_audit.md` | All GA4 figures (User-provided, polluted) | Medium |
| Repo: `src/lib/analytics.ts`, `api/ga4-mp.ts`, `src/pages/Join.tsx`, `src/components/JoinConversation.tsx`, `src/pages/ForBusiness.tsx`, `src/components/BusinessPilotForm.tsx` | Event map §5.3 | High |
| Repo: `src/pages/Index.tsx`, `ConversationsReport.tsx`, `EmotionalCheckIn.tsx`, `Blog.tsx`, `Privacy.tsx`, `FAQ.tsx`, `HowItWorks.tsx`, `Stories.tsx`, `FoundersStory.tsx`, `Team.tsx` | Claims table §6 | High |
| Competitor/SERP pages seen in results: reflection.app, rosebud.app, mindsera.com, getstoic.com, Today Has Been (Product Hunt/TrendHunter), simplypsychology.org | Peer cohort; PR targets | Medium |

#### Technical raw evidence appendix

#### 7. Raw evidence appendix (trimmed)

**Redirects (`curl -sI`, `curl -L -w`)**
```
http://genmyo.ai/           -> 308 Location: https://genmyo.ai/  -> 307 -> https://www.genmyo.ai/  (hops=2, 200)
https://genmyo.ai/          -> HTTP/1.1 307 Temporary Redirect  Location: https://www.genmyo.ai/
http://www.genmyo.ai/       -> 308 Permanent Redirect  Location: https://www.genmyo.ai/
https://genmyo.ai/join      -> 307 -> https://www.genmyo.ai/join
https://genmyo.ai/sitemap.xml -> 307 -> https://www.genmyo.ai/sitemap.xml
https://www.genmyo.ai/join/ -> 200 (canonical https://genmyo.ai/join)
https://www.genmyo.ai/JOIN  -> 404
https://www.genmyo.ai/this-page-does-not-exist-xyz -> 404 text/plain "The page could not be found NOT_FOUND"
https://www.genmyo.ai/index.html -> 308 Location: /
https://www.genmyo.ai/crisis-support -> 404 ; /crisis -> 200 ; /faq -> 200 ; /for-good -> 200
/whatsapp-journaling -> 308 /emotional-check-in ; /ai-journaling -> 308 /emotional-check-in ; /register -> 308 /join
/informational--stuck- -> 404 ; /link-magnet--reflections- -> 404
```

**Homepage headers**
```
HTTP/1.1 200 OK · Cache-Control: public, max-age=0, must-revalidate · Content-Encoding: br
Strict-Transport-Security: max-age=63072000 · X-Frame-Options: DENY · X-Vercel-Cache: HIT · X-Vercel-Id: bom1::…
Last-Modified: Tue, 03 Nov 2026 05:56:16 GMT
```

**robots.txt (live):** explicit `Allow: /` for Googlebot, Bingbot, Twitterbot, facebookexternalhit, GPTBot, ChatGPT-User, OAI-SearchBot, ClaudeBot, anthropic-ai, PerplexityBot, Google-Extended, CCBot, Applebot-Extended, meta-externalagent, cohere-ai, and `*`. `Sitemap: https://genmyo.ai/sitemap.xml`. `robots.py --check-ai-bots` reports every bot `allowed: true` and `crawl_delay: null`.

**Sitemap (`sitemap.py`):** `url_count 59`, all `https://genmyo.ai/…`. lastmod: 56 × `2026-07-27`, `/stories` and `/founders-story` `2026-08-17`, `/for-business` `2026-10-08`. Not listed: `/faq`, `/for-good` (both 200 and indexable). `/crisis` is correctly absent.

**llms.txt:** 3,550 bytes. Every URL is on the apex host. The robots.txt header references `https://genmyo.ai/llms-full.txt`.

**Head of /emotional-check-in (live, order preserved):**
```
<meta name="description" content="Feeling stuck or overwhelmed? Join The Mirror Project free. …" />      ← template
<meta property="og:title" content="Start Your Free Reflection with GenMyo" />                          ← template
<meta property="og:url" content="https://genmyo.ai/" />                                                 ← template
<meta name="robots" content="index, follow" />                                                          ← template (only robots tag)
<title data-rh="true">How to Do an Emotional Check-In - Without the Pressure | GenMyo</title>
<meta data-rh="true" name="description" content="A daily or weekly emotional check-in helps you name …"/>
<meta data-rh="true" property="og:url" content="https://genmyo.ai/emotional-check-in"/>
<link data-rh="true" rel="canonical" href="https://genmyo.ai/emotional-check-in"/>
```

**linkgraph.py summary:** `{"pages": 62, "orphans": 36, "deep_pages": 0, "max_depth": 2, "total_internal_links": 1014}`

**crawl.py failure:** `http.client.InvalidURL: URL can't contain control characters. "/join?context=I've been feeling disconnected from myself" (found at least ' ')`

**W3C Nu (`/`, `/emotional-check-in`):** 2 errors each: the duplicate `meta name=description`, and the h4 following an h2.

**schema_lint summary:**
- `/`: objects Organization, WebSite, Organization, WebSite, Service, FAQPage. 0 errors, 6 warnings. Org `missing_recommended: ['sameAs']`.
- `/emotional-check-in`: FAQPage×2, HowTo `missing_recommended: ['image','supply','tool']`.
- `/feeling-stuck`: BlogPosting `missing_recommended: ['image','author']`.
- `/faq`: FAQPage×2.

**PSI:** 10/10 calls returned `error_code 429` (daily quota).

**Repo vs live:** local `dist/` (built 2026-11-03 11:09 local time) has 1 description, 1 og:url and 1 FAQPage per page, `/crisis` `noindex, nofollow`, and a 61-URL sitemap (adds /faq, /for-good). Live has none of these. The canonical host in `dist` is still `https://genmyo.ai`, so T-01 is **not** fixed locally. The uncommitted `vercel.json` removes the `/((?!api/|assets/).*) → /index.html` catch-all rewrite. Live already returns a real 404 for unknown paths.

---

*End of report. Prepared 2026-11-03. Research only; no production files were modified.*
