# GenMyo.ai: SEO, GEO & Conversion Implementation Plan

**Source of truth:** [`GENMYO_SEO_GEO_CONVERSION_AUDIT.md`](./GENMYO_SEO_GEO_CONVERSION_AUDIT.md) (2026-11-03). Every task cites its audit reference (T-xx technical issue, §n section, claim #n).
**Plan date:** 2026-11-03 · **Horizon:** 90 days (Day 0 = the day Phase 0 decisions are signed off)
**Primary market (GSC, first-party):** India first, then Singapore
**Hard constraints:**
- The **`/join` registration form stays mandatory.** No direct-to-WhatsApp (`wa.me`) links anywhere.
- GenMyo is **not therapy, diagnosis or a crisis service.** No crisis-intent acquisition and no clinical claims.
- **No UTMs on internal links.**
- **No PII or reflection content in analytics.**

---

## How to use this document

- Work **phase by phase**. Each phase has a goal, entry criteria, a task checklist, exit criteria and KPIs.
- Every task has: **ID · owner · files/surfaces · steps (checkboxes) · acceptance test · audit ref**.
- Tick `[x]` as work lands. A task is **done** only when its acceptance test passes **on production** (not just locally).
- Owners:

| Code | Role |
|---|---|
| **WEB** | Website developer (React/Vite/Vercel repo) |
| **CON** | Content writer/editor |
| **PRD** | Product owner / founder (decisions, claims sign-off) |
| **MIR** | Mirror / WhatsApp backend team |
| **MKT** | Marketing / growth |
| **OPS** | Analytics & tooling (GA4, GSC, Bing WMT) |
| **REV** | Credentialed reviewer (psychologist/counsellor) for YMYL-adjacent pages |

- **Never ship a content page without the Content QA checklist (§A2)**, and never deploy without the Release checklist (§A1).

---

## 0. Baseline: where we start (all from the audit)

| Metric | Baseline (date / source) | 90-day target (directional, not a promise) |
|---|---|---|
| GSC indexed pages | **38 indexed / 62 not** (35 "Discovered – not indexed", 24 "Alternate canonical", 3 redirect) · GSC 2026-11-03 | ≥ 85 indexed; "Discovered – not indexed" < 5; "Alternate canonical" only for true duplicates |
| GSC clicks (3 months) | **96**, 74% brand ("genmyo") · GSC Aug–Oct 2026 | Non-brand clicks > brand clicks for at least 1 month |
| GSC impressions (3 months) | 1,210 | 4× |
| Non-brand queries with ≥ 1 click | **0** | ≥ 25 |
| Orphan URLs | **36 / 62** (linkgraph) | 0 |
| Live pages with duplicate meta/og tags | All sampled (T-04) | 0 |
| Unsupported numeric claims live | ≥ 7 (claims #4, #7, #9, #10, #12, #13, #23) | 0 |
| AI answers mentioning GenMyo (core 10 prompts × ChatGPT/Perplexity/Google AIO) | ChatGPT 3/9, Perplexity 1/9, Google AIO 2/5. **Only WhatsApp-specific prompts** | Mentioned in ≥ 2 *generic* prompts (e.g. "best AI journaling apps", "how to stop overthinking") on ≥ 2 engines |
| GSC "Generative AI features" impressions (3 months) | 171 (homepage 120) | 3× and ≥ 5 non-homepage pages |
| `whatsapp_conversation_started` measurable | **No** (backend not wired) | Yes, with a weekly handoff rate |
| CWV (field) | Unknown (PSI quota) | Measured; all key templates "Good" |

> Record the baseline once more on Day 0 (screenshots/exports into `guide/ai_citation_log.md` and a GSC export). The plan's KPIs are read **against a control** (pages or prompts you did not change) with fixed readback windows (audit §27.2).

---

## 1. Phase map

### 1.1 Timeline (Gantt)

```mermaid
gantt
    title GenMyo SEO/GEO/CRO implementation: 90 days
    dateFormat  YYYY-MM-DD
    axisFormat  %d %b
    section P0 Decisions & setup
    Decisions, access, baseline           :p0, 2026-11-04, 3d
    section P1 Technical foundation
    Host/canonical, deploy, crisis noindex :p1a, after p0, 5d
    Sitemap, 404, perf quick fixes         :p1b, after p1a, 5d
    section P2 Trust & claims
    Claim fixes, labels, competitor facts  :p2, after p0, 10d
    section P3 Measurement
    WhatsApp start event, crisis filter    :p3a, after p0, 10d
    GSC/Bing/AI tracking setup             :p3b, after p0, 7d
    section P4 Structure & existing content
    Hub links, breadcrumbs, FAQ cleanup    :p4a, after p1a, 10d
    Titles/metas, thin-page expansion      :p4b, after p4a, 14d
    section P5 Demand-led new pages
    Overthinking + Hindi                   :p5a, after p4a, 14d
    How to start journaling                :p5b, after p4a, 14d
    WhatsApp journaling page               :p5c, after p4a, 10d
    Burnout + alternatives + roundup       :p5d, after p5a, 21d
    section P6 B2B
    For-business subtree + pilot form      :p6, after p2, 40d
    section P7 GEO, entity, off-site
    Entity schema, listings, research hub  :p7, after p1a, 75d
    section P8 CRO experiments
    Join + hero A/B tests                  :p8, after p3a, 45d
    section P9 Cadence & monitoring
    Monthly reviews, content cadence       :p9, 2026-12-15, 50d
```

### 1.2 Dependency map

```mermaid
flowchart LR
    D[P0 Decisions<br/>host · messaging · cohort size · market] --> T1[P1 Host 308 + canonical]
    D --> C[P2 Claims & trust fixes]
    D --> M[P3 Measurement]
    T1 --> DEP[P1 Deploy local fixes]
    DEP --> S[P4 Hub links / breadcrumbs / FAQ]
    S --> N[P5 New demand pages]
    S --> TM[P4 Titles & metas]
    C --> B[P6 B2B subtree]
    C --> G[P7 GEO listings & PR]
    M --> X[P8 CRO experiments]
    N --> G
    N --> R[P9 Monitoring & cadence]
    B --> R
    X --> R
```

### 1.3 Phase summary

| Phase | Goal | Window | Owners | Exit gate |
|---|---|---|---|---|
| **P0** | Decisions, access, baseline | Days 0–2 | PRD, OPS | All 8 decisions signed; tool access confirmed |
| **P1** | Make the site crawlable and canonically consistent | Days 1–10 | WEB | One host, 308, 1 canonical per page, /crisis noindex live |
| **P2** | Remove every untrue or unsupported claim | Days 1–10 | CON, PRD | 0 unsupported numeric claims live |
| **P3** | Measure the real conversion | Days 1–14 | MIR, OPS, WEB | `whatsapp_conversation_started` in GA4; crisis holds excluded |
| **P4** | Unlock the ~45 existing pages | Days 7–30 | WEB, CON | Orphans 0; no global FAQ on clusters; new titles live |
| **P5** | Capture the highest demand | Days 15–50 | CON, WEB, REV | 6 new or refreshed demand pages live and indexed |
| **P6** | B2B as its own motion | Days 10–60 | PRD, WEB, CON, MKT | 6 `/for-business/*` pages + server-side pilot form |
| **P7** | Become citable by AI and third parties | Days 7–90 | MKT, WEB, CON | Entity schema, ≥ 8 listings, research hub, Wikidata when eligible |
| **P8** | Convert more visitors through the form | Days 20–75 | PRD, WEB | ≥ 2 A/B tests read to a decision |
| **P9** | Keep it compounding | Day 45 onward | All | Monthly review running; 2–4 pieces/month |

---

## P0. Decisions, access and baseline (Days 0–2)

**Goal:** remove every blocker that only the team can resolve.
**Entry:** this plan approved.

### P0.1 Decisions (PRD)

Written record: [`guide/p0_decisions.md`](./p0_decisions.md) (2026-11-03).

- [x] **D1 Canonical host:** `www.genmyo.ai` (recommended, already serving) **or** apex `genmyo.ai`. *(T-01)* → **www.genmyo.ai**
- [x] **D2 WhatsApp messaging behaviour:** user-initiated only, **or** an opt-in daily prompt. Write the one sentence the whole site will use. *(claim #24)* → **"We only message you when you initiate a session."**
- [x] **D3 Minimum reporting cohort size for employers** (e.g. n ≥ 10) and the suppression rule. *(claim #20)* → **n ≥ 10; suppress cells with n < 10**
- [x] **D4 Market:** confirm **India first, Singapore second** (GSC evidence) as the commercial priority. *(§3, §7.0)* → **confirmed**
- [x] **D5 Founder identity:** confirm the Wikipedia "Rajit Punshi" article is the founder, before any schema `sameAs` link. *(§12.1)* → **same person for bio; Wikipedia sameAs deferred until explicit PRD confirm**
- [x] **D6 `/linktree`:** noindex (recommended) or keep. *(T-15)* → **noindex; drop from sitemap**
- [x] **D7 `/whatsapp-journaling`:** build it as a real page and remove the 308 (recommended). *(§8.1 #1)* → **build real page (P5-3)**
- [x] **D8 Data/claims owner:** who signs off every number (100 Conversations method, reflection counts). *(§22)* → **Product owner (Rajit Punshi)**

### P0.2 Access and tooling (OPS)

- [ ] Search Console: confirm Owner access to `sc-domain:genmyo.ai` (done for read). Add WEB as a full user.
- [ ] **Bing Webmaster Tools:** add and verify genmyo.ai (import from GSC). It feeds Bing, Copilot and ChatGPT search.
- [ ] **Google Ads account** (free, no campaign; use expert mode) to unlock **Keyword Planner** volumes for IN and SG.
- [ ] **PageSpeed Insights API key** (free), stored as an env var, never committed.
- [ ] GA4: confirm Admin access; confirm the `GA4_MP_API_SECRET` env var exists in Vercel.

### P0.3 Baseline capture (OPS)

- [ ] Export GSC Performance (queries, pages, countries; 3 months) to `guide/baselines/gsc-2026-11.csv` (or a Drive folder).
- [ ] Screenshot the GSC Page indexing report (38/62) and the Generative AI features report (171).
- [ ] Log the AI-visibility baseline (audit §11.3 table) in `guide/ai_citation_log.md`.
- [ ] Run `psi.py` (with key) on `/`, `/join`, `/for-business`, `/emotional-check-in`, `/how-it-works`, mobile and desktop.

**Exit gate P0:** D1–D8 answered in writing; Bing WMT verified; baseline files saved.

---

## P1. Technical foundation (Days 1–10)

**Goal:** one host, one canonical, clean head tags, correct indexability.
**Entry:** D1, D6 decided.
**Owner:** WEB.

### P1-1 Canonical host and permanent redirect *(T-01, P0)*

**Files:**
- Vercel → Domains
- `src/components/SEO.tsx` (`const siteUrl = "https://genmyo.ai"`)
- `index.html` (static OG/JSON-LD URLs)
- `public/sitemap.xml`, `public/robots.txt` (`Sitemap:` line), `public/llms.txt`, `public/llms-full.txt`
- JSON-LD `@id`/`url` in page components

**Steps:**
- [ ] In Vercel Domains, set the non-primary host to redirect to the primary host with a **308 (permanent)**, not 307. *(OPS - live still 307 as of 2026-11-03)*
- [ ] Make http://genmyo.ai reach the primary host in **one hop**. *(http to https already 308; https apex to www still 307)*
- [x] Set siteUrl in SEO.tsx to the primary host (https://www.genmyo.ai).
- [x] Replace host strings in index.html, robots.txt, llms*.txt and all JSON-LD.
- [ ] Regenerate the sitemap with primary-host locs (see P1-4). *(static sitemap locs already rewritten to www; build-time gen still P1-4)*

**Acceptance test:**
- [ ] `curl -sI https://genmyo.ai/join` returns `308` with `Location: https://www.genmyo.ai/join` (or the reverse if D1 = apex).
- [ ] `curl -s https://www.genmyo.ai/emotional-check-in | grep -o '<link rel="canonical"[^>]*>'` gives exactly 1 tag, pointing to the primary host.
- [ ] `grep -c "https://genmyo.ai/" public/sitemap.xml` returns 0 (if www is primary).

### P1-2 Deploy the local head-tag fixes *(T-04, T-05, T-06, T-18)*

Part of this is already committed (`a502379`: GA4 host gating, titles, prerender gaps). Verify what is still undeployed.

**Steps:**
- [ ] Review `git status` and diff the remaining modified files.
- [ ] **Before deploying, remove UTM parameters from internal links** in `src/pages/ClusterArticle.tsx` (lines ~159–223: `/quiz?utm_source=website…`). Use `data-cta-location` instead. *(T-13)*
- [ ] Make sure `scripts/prerender.js` / `index.html` produce **one** `meta[name=description]`, `og:title`, `og:description`, `og:url`, `twitter:*` per page (strip the template duplicates).
- [ ] `/crisis` renders `<meta name="robots" content="noindex, nofollow">`. Optionally also add `X-Robots-Tag: noindex` for `/crisis` in `vercel.json` headers.
- [ ] Emit one JSON-LD `@graph` per page: no duplicate Organization/WebSite on `/`, and one FAQPage at most.
- [ ] `npm run build`, then deploy.

**Acceptance test (production):**
- [ ] For 10 sampled URLs, `curl -s URL | grep -c 'name="description"'` returns **1**, and `og:url` count returns **1**.
- [ ] `curl -s https://www.genmyo.ai/crisis | grep -i 'noindex'` matches.
- [ ] `schema_lint.py` on `/`, `/emotional-check-in`, `/faq` reports 0 duplicate types.

### P1-3 Branded 404 instead of the Vercel plain-text page *(T-11)*

- [ ] Confirm `dist/404.html` is served with status 404 (the SPA catch-all rewrite is removed in the uncommitted `vercel.json`).
- [ ] The 404 page links to `/`, `/how-it-works`, `/join`, `/guides`.
- [ ] **Test:** `curl -sI https://www.genmyo.ai/nope-xyz` returns 404 with `content-type: text/html`.

### P1-4 Sitemap and robots *(T-10, T-15)*

- [ ] Generate `sitemap.xml` at build time from the prerender route list (a single source of truth with `scripts/prerender.js`).
- [ ] Use a **real `lastmod` per page** (git last-commit date of the page's source file), not a constant.
- [ ] Include `/faq` and `/for-good`. Exclude `/crisis`, and `/linktree` if D6 = noindex.
- [ ] After deploy, resubmit the sitemap in **GSC and Bing WMT**.
- [ ] **Test:** the number of sitemap URLs equals the number of indexable prerendered routes; spot-check that 5 `lastmod` values differ.

### P1-5 Encode internal hrefs *(T-12)*

- [ ] Replace `href="/join?context=I've been feeling…"` with an encoded short slug: `/join?context=feeling-disconnected`. Map the slug to text in `Join.tsx`.
- [ ] Applies to `/feeling-disconnected` and all `/reflection-questions/*` (data in `src/data/reflectionQuestions.ts`).
- [ ] **Test:** `crawl.py https://www.genmyo.ai --max-pages 80` completes without `InvalidURL`.

### P1-6 Performance quick fixes *(T-14; measure first with the PSI key)*

- [ ] Compress `public/og-image.jpg` (1.17 MB) to under 300 KB at 1200×630.
- [ ] Replace `genmyo-logo.png` (77 KB, shown at 30 px) and `genmyo-orb-gold.png` (92 KB at 64 px) with SVG or appropriately sized WebP. Add `width`/`height` attributes.
- [ ] Move Google Fonts from the CSS `@import` to `<link rel="preconnect">` plus `<link rel="stylesheet">` in `<head>`, or self-host woff2 with `font-display: swap`.
- [ ] Route-level code splitting with `React.lazy` for heavy pages (bundle is 1.05 MB raw).
- [ ] Set long-lived caching (`max-age=31536000, immutable` or at least `86400`) for `/og-image.jpg` and `/favicon.png` in `vercel.json`.
- [ ] **Test:** PSI mobile on 5 templates, recorded with `ledger.py` before and after; LCP < 2.5 s, CLS < 0.1, INP < 200 ms (field data when available in GSC → Core Web Vitals).

### P1-7 Security headers *(T-16, P3)*

- [ ] Add `Referrer-Policy`, `X-Content-Type-Options: nosniff` (HTML too) and `Permissions-Policy`.
- [ ] Add a CSP in **report-only** mode first (allow GA4).

**Exit gate P1:** all P1-1 and P1-2 acceptance tests pass on production; sitemap resubmitted in GSC and Bing; PSI baseline recorded.
**KPI readback:** GSC Page indexing at Day 14 and Day 28. Expect "Alternate page with proper canonical" to fall to true duplicates only.

---

## P2. Trust and claims (Days 1–10)

**Goal:** zero untrue, contradictory or unsupported claims. In a YMYL-adjacent category this is also a GEO fix: AI engines quote the site.
**Owners:** CON (edits), PRD (sign-off), D8 data owner.

### P2-1 High-risk claim fixes *(audit §22)*

| # | Claim (page) | Action | Done |
|---|---|---|---|
| 7 | "68% … clearer than after a week of journaling" (`/emotional-check-in`, `EmotionalCheckIn.tsx:131`) | **Remove** (not in the report), or publish the source data and method | [ ] |
| 4 | "74% … drop in physical tension markers" (`/100-conversations`, blog) | Reword as **self-reported** ("74% said they felt less tension…") with n and method | [ ] |
| 9 | Homepage "+18% wellbeing in 6 weeks" dashboard (`Index.tsx:114-150`) | Add the label **"Illustrative preview. Not a measured result."** (the same pattern as `/for-business`) | [ ] |
| 10 | Homepage "Mirror Portrait" scores (`Index.tsx:30-110`) | Label **"Example view"**; explain what the scores mean or remove them | [ ] |
| 12 | `/for-business` calculator (42.5%, 38.25%, 25.5%; "Apollo 2012") | Keep ASSOCHAM 2015 with link and context; **remove the derived ×0.9/×0.6 figures** and the unverifiable Apollo citation; qualify Lancet 2019 as general-population | [ ] |
| QW3 | Visible "[needs source. Replace with a cited stat…]" (`/for-business`) | **Remove now** | [ ] |
| 13 | 5-star icons on anonymous testimonials (`Index.tsx:503-545`) | Remove the stars; add "Shared with permission, lightly edited" **only if true** | [ ] |
| 14 | "A real, anonymised exchange" (`/how-it-works`) | Confirm consent and say so, or label "representative example" | [ ] |
| 15 | Stories personas (`/stories`) | Add "Composite, illustrative stories" | [ ] |
| 23 | "Say hello… No download, no form." (`Index.tsx:200`) | **"No download. A 30-second sign-up, then WhatsApp."** | [ ] |
| 24 | "Daily: receive your prompt" vs "we only message you when you initiate" | Use the single D2 sentence everywhere (home, FAQ, privacy, clusters, llms.txt) | [ ] |
| 25 | "No app, no account, no card" (`AIJournaling.tsx:157`, redirected page) | Fix the component copy so it can't resurface; site-wide search for "no account" | [ ] |
| 16/17 | "No human reads your reflections" vs coded transcripts, mentor "already briefed", "We read your story" H1 | Align with operations: say who can read what and when. Change the hero to e.g. "The Mirror reads your story, privately", or add a privacy line under the H1 | [ ] |
| 6 | Dataset schema claiming CC-BY data (`ConversationsReport.tsx:24-35`) | Remove the `Dataset`, or publish an aggregate CSV with `distribution` | [ ] |
| 2 | "100" in the title vs 108 in the body | Add a methods box explaining n = 108 | [ ] |
| 1 | "150+ guided reflections completed" | Add an "as of <date>" stamp; define "completed" | [ ] |
| 28 | Team LinkedIn URL mismatch (`Team.tsx`) | Fix the URL | [ ] |

**Acceptance:**
- [ ] `grep -rniE "68%|physical tension markers|needs source|no form|no account|Apollo 2012" src public` returns 0 unintended hits.
- [ ] PRD signs a "claims ledger" (a simple table in `guide/claims_ledger.md`: claim, page, source, date, owner).

### P2-2 Competitor facts on comparison pages *(§13, §17.2)*

- [ ] `/alternatives/rosebud`: retitle to **"Rosebud Journal Alternative (2026)"**. State that the free plan was retired on 2026-09-30, link Rosebud's own help page, and give current pricing with an "as of" date. Keep a fair "where Rosebud is better" section.
- [ ] `/alternatives/stoic`: replace the unverified "$9.99/mo" with verified pricing and an "as of" date; acknowledge Stoic's optional AI; lead with "no streaks", linking `/philosophy-streaks`.
- [ ] Add a disclosure line: "We make The Mirror Project. Here's when another tool is the better choice."
- [ ] **Acceptance:** every competitor fact has a source URL and date in the page footnotes; none is `[needs source]`.

### P2-3 Author, reviewer and editorial signals *(§11.2 CORE-EEAT Ept/T fails)*

- [ ] Recruit **REV** (credentialed psychologist or counsellor). Write a bio page at `/team#reviewer` or `/reviewers/<name>`.
- [ ] Add "Written by / Reviewed by / Last updated" to: `/emotional-check-in`, `/ai-journaling-vs-therapy`, `/languishing-vs-burnout-vs-depression`, `/feeling-disconnected`, `/is-ai-journaling-private`, and every new P5 page.
- [ ] Publish `/editorial-policy` (how content is written and reviewed, the non-clinical boundary, corrections) and a corrections log.
- [ ] Add `author`, `reviewedBy` and `dateModified` to the BlogPosting/WebPage JSON-LD.

**Exit gate P2:** the claims table is fully ticked on production; comparison pages are sourced; reviewer recruited (pages can ship as "Written by" and gain "Reviewed by" in P5).

---

## P3. Measurement (Days 1–14)

**Goal:** measure the true conversion and protect data quality.
**Owners:** MIR, OPS, WEB.

### P3-1 Wire the WhatsApp start *(P0; §19, §27)*

- [ ] **MIR:** on the **first inbound WhatsApp message** of a registered lead, call `POST /api/ga4-mp` with:
  ```json
  { "event_name": "whatsapp_conversation_started", "lead_id": "<from register payload>", "ga_client_id": "<stored>", "ga_session_id": "<stored>" }
  ```
- [ ] **MIR:** on the first completed reflection, send `reflection_completed` (same endpoint; **no text, no emotion labels**).
- [ ] **OPS:** set `GA4_MP_API_SECRET` (and optional `GA4_MP_SECRET` header gate) in Vercel.
- [ ] **OPS:** mark `whatsapp_conversation_started` as a **key event** (keep `join_form_submit`).
- [ ] **Test:** GA4 DebugView shows the event within 1 minute of a test registration and message, using a test number that isn't a real user.

### P3-2 Data hygiene *(§27.2)*

- [ ] **Exclude crisis holds from conversions:** report `join_form_submit` with the filter `crisis_hold = false`. Register `crisis_hold` as a custom dimension (boolean only).
- [ ] Register custom dimensions: `button_location`, `entry_source`, `redirect_source`, `beat`, `beat_action`, `crisis_hold`.
- [ ] Create a GA4 **internal traffic** filter (team IPs) in addition to the host gating already shipped.
- [ ] **AI-assistants channel group**, placed above Referral, with the regex `chatgpt\.com|openai\.com|perplexity\.ai|copilot\.microsoft\.com|copilot\.com|gemini\.google|bard\.google\.com|claude\.ai|anthropic\.com|deepseek\.com|poe\.com|edgeservices\.bing\.com`
- [ ] **Merged "Meta social" channel group** (facebook / l.facebook / m.facebook / lm.facebook / instagram / ig).

### P3-3 B2B lead measurement *(§20)*

- [ ] Replace the `mailto:` pilot form (`BusinessPilotForm.tsx`) with a **server-side endpoint** (Vercel function → email + CRM/Sheet).
- [ ] Fire `business_pilot_submit` **only on a 200 response**, and make it a key event. Keep `business_form_submit` as intent.
- [ ] Add a booking link (Calendly-style) after a successful submit, and track `pilot_booking_completed` when the booking tool confirms.

### P3-4 Funnel dashboard *(§27.2)*

GA4 Exploration (funnel), plus a Looker Studio page with the steps:
```
cta_whatsapp_click → join_page_view → join_form_start → join_beat (per step) → join_form_submit (crisis_hold=false)
   → whatsapp_redirect (qr|button) → whatsapp_conversation_started → reflection_completed
```
- [ ] Segment by device, `entry_source`, landing page, channel (incl. AI assistants), and country (IN/SG).
- [ ] Add a GSC panel to Looker Studio: brand vs non-brand clicks (regex `genm|gen my|rajit`).

**Exit gate P3:** the handoff rate (`whatsapp_conversation_started` ÷ `join_form_submit`) is visible weekly; crisis holds are excluded; the pilot form posts server-side.

---

## P4. Structure and existing-content repair (Days 7–30)

**Goal:** turn the ~45 existing pages from orphaned and thin into linked, unique pages that can rank.
**Entry:** P1-1 and P1-2 live.
**Owners:** WEB, CON.

### P4-1 Hub-to-spoke linking *(T-02, T-03, P0)*

- [ ] Add a `relatedSlugs` (and `hub`) field to each entry in `src/data/clusterContent.ts`.
- [ ] Render a **"More in this guide"** `<nav>` with real `<a href>` links in `ClusterArticle.tsx`, present in the **prerendered HTML**.
- [ ] Each **hub** links to all its spokes; each **spoke** links to its hub and 2–3 siblings.
- [ ] New **index pages**, all in the prerender list, nav or footer, and sitemap:
  - `/guides`: all clusters
  - `/self-reflection-questions`: a hub over the 10 `/reflection-questions/*` pages
  - `/alternatives`: index of comparison pages
- [ ] Add the hubs to the footer.
- [ ] Implement the 20-link contextual plan from audit §16 (source → target → anchor).
- [ ] **Test:** `crawl.py … | linkgraph.py -` reports **orphans: 0** and every important page within 3 clicks.

### P4-2 Breadcrumbs and internal labels *(T-09)*

- [ ] Map the internal categories (`"Informational (Stuck)"`, `"Link Magnet (Reflections)"`, `"Commercial Comparison"`, `"Brand Moat"`) to **reader-facing names and real hub URLs** (e.g. Feeling stuck → `/feeling-stuck`).
- [ ] **Hide** the category eyebrow text from the UI.
- [ ] Fix the BreadcrumbList JSON-LD so every `item` returns 200.
- [ ] Replace the anchor "Back to … Pillar" with "More on feeling stuck".
- [ ] **Test:** curl every breadcrumb `item` URL and get 200; `grep -r "Informational (Stuck)" dist` returns 0 visible-text hits.

### P4-3 Global FAQ cleanup *(T-07, T-08)*

- [ ] Show `FAQSection` (13 generic Qs) **only on `/` and `/faq`**. Remove it from `/crisis` immediately.
- [ ] Give each cluster page **3–5 page-specific Q&As**, using real questions from audit §10.2/§10.3 (e.g. "What is the 3-3-3 rule?").
- [ ] FAQPage JSON-LD only where the Q&A is visible and page-specific. No rich-result promise (FAQ rich results were retired on 2026-05-07).
- [ ] **Test:** unique (non-boilerplate) words on 5 sampled cluster pages are at least 60% of body words.

### P4-4 Thin-page expansion and consolidation *(T-08, §6 cannibalisation, §15.1)*

**Expand to 800+ unique words** (with a 25–50-word answer block, a "Last updated" date and a byline) in this priority order:
1. `/feeling-stuck-but-busy`: targets "busy but unfulfilled", "why do I feel empty even when life is good"
2. `/free-ai-journaling`: add a free-tier comparison table (Day One, Reflection, Mindsera, Rosebud trial, GenMyo)
3. `/is-ai-journaling-private`: add a plain data-flow and processor list
4. `/guided-reflection`, then `/feeling-stuck`, then `/self-awareness`
5. `/emotional-check-in`: add an "adult questions" section ("emotional check in questions for adults")

**Consolidate with 301s** (only after 4 weeks of GSC query data confirms the overlap):
- [ ] `/philosophy-inner-alignment` → `/inner-alignment`, or the reverse
- [ ] guided-reflection-overwhelm / -decision-making / -end-of-day vs reflection-questions overwhelmed / before-a-big-decision / cant-sleep: pick one primary page per intent
- [ ] `/feeling-stuck` vs `/feeling-stuck-in-life` vs `/just-do-something-doesnt-work`

**Rule:** redirect only one-to-one with a matching intent. Update internal links and the sitemap in the same release.

### P4-5 Titles and meta descriptions *(§6.3d options; GSC CTR evidence)*

| Page | Problem (measured) | Action | Done |
|---|---|---|---|
| `/emotional-check-in` | 224 impr., **0.9% CTR**, pos. 7.9 | New title/meta from audit §6 options; lead with "adults" and "2 minutes" | [ ] |
| `/philosophy` | 223 impr., **0.4% CTR**, pos. 4.5 | Retitle around a searchable promise ("Why slow wellness works…") | [ ] |
| `/how-it-works` | 107 impr., 0 clicks, pos. 3.6; title 71 chars | ≤ 60 chars, keyword-led | [ ] |
| `/stories` | 106 impr., 0 clicks; title 25 chars | Descriptive title | [ ] |
| `/` | 72 chars, brand repeated | ≤ 60 chars, e.g. "Guided Reflection on WhatsApp: Free, 2 Minutes \| GenMyo" | [ ] |
| `/join` | H1 "GenMyō", 214 words, double brand | See P8-1 | [ ] |
| Blog posts | 89/82 chars, double brand | ≤ 60 chars | [ ] |

- [ ] **Test:** every title ≤ 60 chars, every description 140–160 chars, no double brand (`grep` the prerendered titles).
- [ ] **KPI (28-day readback vs control pages):** CTR on the changed pages vs the unchanged ones.

**Exit gate P4:** orphans 0; no internal labels visible; global FAQ only on `/` and `/faq`; 5 thin pages expanded; titles and metas live.
**KPI readback:** GSC "Discovered – not indexed" at Day 28 and Day 56.

---

## P5. Demand-led new and refreshed pages (Days 15–50)

**Goal:** be present where people actually search: overthinking, starting journaling, burnout, WhatsApp journaling, AI-journaling comparisons.
**Entry:** P4-1 (so new pages are born linked); reviewer recruited for YMYL-adjacent pages.
**Owners:** CON, WEB, REV.

### Page brief standard (apply to every P5 page)

- [ ] **One primary keyword** + 3–6 secondary (from audit §7.1/§7.2/§10.3).
- [ ] **First 100 words:** a 25–50-word standalone answer block (quotable by AI engines).
- [ ] H2s mirror real questions ("People also ask", Trends related queries).
- [ ] One **non-clinical** boundary line plus a link to `/crisis` where distress topics appear.
- [ ] **One CTA:** "Try a 2-minute guided reflection" → `/join?context=<slug>` (form stays).
- [ ] 2–4 external citations (reputable sources; no clinical promises).
- [ ] Byline, "Reviewed by" (REV), `datePublished`/`dateModified` (visible + JSON-LD).
- [ ] Internal links: hub ↔ page, plus 2–3 siblings; the page is added to `/guides`.
- [ ] Added to the prerender list, sitemap and `llms.txt`.
- [ ] Passes the Content QA checklist (§A2).

### P5-1 `/overthinking`: "How to Stop Overthinking: A 2-Minute Guided Reflection" (P0)

- **Primary:** how to stop overthinking
- **Secondary:** overthinking meaning · how to stop overthinking at night · negative overthinking · 3-3-3 rule for overthinking · is overthinking bad for you
- **Market:** India (Trends: top fit topic)
- [ ] Outline:
  1. Answer block
  2. What overthinking is (and isn't; non-clinical)
  3. Why questions beat "just stop"
  4. The 3-3-3 rule, explained
  5. 5 questions to ask when you're overthinking
  6. At night
  7. Before a decision
  8. When it's more than overthinking (signpost help)
  9. Try a guided reflection
- [ ] Links: `/feeling-stuck`, `/guided-reflection-overwhelm`, `/reflection-questions/cant-sleep`, `/reflection-questions/before-a-big-decision`.
- [ ] **Hindi version** `/hi/overthinking` ("overthinking ka matlab", "overthinking meaning in hindi", "how to stop overthinking in hindi"):
  - [ ] Native-reviewed translation.
  - [ ] `hreflang` en/hi + `x-default` on both pages.
- [ ] **Acceptance:** indexed in GSC (URL Inspection) within 14 days; impressions for "overthinking" queries by Day 30 after publish.

### P5-2 `/how-to-start-journaling`: "How to Start Journaling (Without the Blank Page)" (P0)

- **Primary:** how to start journaling
- **Secondary:** how to start journaling for beginners · what to write · 3-3-3 journaling method · journaling prompts · is it healthy to journal daily
- [ ] Outline:
  1. Answer block ("start with one question, not a page")
  2. 5 starter questions
  3. The 3-3-3 method
  4. Daily or not?
  5. If you hate writing (voice, conversation)
  6. Journaling on WhatsApp
  7. Try one question now
- [ ] Links: `/whatsapp-journaling`, `/journaling-alternatives` (P5-6), `/self-reflection-questions`, `/philosophy-streaks`.

### P5-3 `/whatsapp-journaling`: real page; remove the 308 (P0) *(D7; §8.1 #1)*

- [ ] Reuse or refresh the existing `src/pages/WhatsAppJournaling.tsx`.
- [ ] Remove the `/whatsapp-journaling → /emotional-check-in` redirect in `vercel.json` **in the same release** the page goes live.
- [ ] Content:
  - definition of guided reflection on WhatsApp
  - how it works
  - privacy
  - **"Is there a sign-up?"** (yes: the short form, stated honestly)
  - comparison vs journaling apps
  - FAQ
- [ ] **Acceptance:** returns 200, self-canonical, in the sitemap; GSC impressions for "whatsapp journaling" by Day 30.

### P5-4 Burnout (P1)

- [ ] Refresh the orphaned `/languishing-vs-burnout-vs-depression` into **"Signs of Burnout: A Non-Clinical Self-Check"**, or keep that URL and add a new `/burnout`. Decide by checking GSC impressions first.
- [ ] Secondary terms: five symptoms of burnout · how to tell if I'm burnt out · how to recover from burnout · signs of burnout at work.
- [ ] **REV must review.** Clear signposting: "if this sounds like depression, talk to a professional".
- [ ] The B2B twin `/for-business/workplace-burnout` is in P6.

### P5-5 Comparison and commercial pages (P1) *(§17.2 plays)*

- [ ] `/best-ai-journaling-apps`: "Best AI Journaling & Reflection Apps (2026), with Our Bias Disclosed":
  - 6–7 real options, with a dated, sourced data record per competitor
  - disclosure line
  - "when not to use GenMyo"
- [ ] `/alternatives/mindsera`, `/alternatives/day-one`, `/alternatives/reflection`: Format 1, honesty rule.
- [ ] All listed on the `/alternatives` index.

### P5-6 `/journaling-alternatives`: "Alternatives to Journaling If You Hate Writing" (P1)

- [ ] Methods (voice, conversation, mood check, photo) plus guided reflection on WhatsApp. Link `/philosophy-streaks`.

### P5-7 Refresh queue (P2)

- [ ] `/self-reflection-questions` hub content (60+ questions by situation).
- [ ] `/feeling-lost-in-life`: new page (with no purpose / what to do); REV signposting.
- [ ] `/understand-your-emotions` section on `/emotional-check-in` ("…as a man").

**Exit gate P5:** P5-1, P5-2 and P5-3 live and indexed; P5-4 and P5-5 drafted and in review.
**KPIs (28/56/90-day readback):** impressions and clicks per new page in GSC (IN/SG); non-brand clicks; AI-prompt re-run mentions for "how to stop overthinking", "how to start journaling", "best AI journaling apps".

---

## P6. B2B motion (Days 10–60)

**Goal:** qualified pilot calls, kept separate from consumer metrics.
**Entry:** P2 claims fixes on `/for-business`; D3 cohort size decided.
**Owners:** PRD, WEB, CON, MKT.

### P6-1 `/for-business` upgrades

- [ ] Retitle and reframe with buyer language: **"Employee engagement and wellbeing on WhatsApp"**. "Employee engagement" is searched 10–20× more than "employee wellbeing" in IN and SG (§7.2).
- [ ] Publish the **minimum cohort size and suppression rule** (D3).
- [ ] Add a "What HR sees / never sees" table (aggregate only; no transcripts).
- [ ] Replace invented outcomes with **"What we will measure in your pilot"**.
- [ ] CTA options (see P8): "Book a 20-minute pilot call" · "Get the privacy & security pack".

### P6-2 `/for-business/*` subtree (each page: answer block, buyer FAQ, pilot CTA, links up to `/for-business`)

| URL | Primary query | Status |
|---|---|---|
| `/for-business/whatsapp-wellbeing` | whatsapp employee engagement / whatsapp for employee engagement | [ ] |
| `/for-business/security` | (trust; procurement): processor list (Meta/WhatsApp, LLM provider, AWS), retention, DPA, DPDP/GDPR | [ ] |
| `/for-business/pilot` | employee wellbeing pricing / pilot program: duration, cohort, price range or "free pilot", timeline, HR effort | [ ] |
| `/for-business/workplace-burnout` | workplace burnout (SG lead) | [ ] |
| `/for-business/eap-alternative` | eap alternatives (positioned as a **non-clinical complement**) | [ ] |
| `/for-business/anonymous-wellbeing-check-ins` | anonymous employee wellbeing survey / how to measure employee wellbeing | [ ] |

### P6-3 B2B off-site

- [ ] Create profiles on **G2, Capterra and Gartner Peer Insights** (GenMyo for Business). Head terms like "Unmind alternative" and "employee wellbeing platform" are owned by these sites.
- [ ] Founder-led LinkedIn posts linking the subtree, tagged `utm_campaign=b2b_pilot` **on external links only**.

**Exit gate P6:** 6 pages live; the server-side pilot form is a key event; G2 and Capterra profiles live.
**KPIs:** pilot submissions (key event), pilot calls booked, `/for-business/*` impressions (IN/SG).

---

## P7. GEO, entity and off-site authority (Days 7–90)

**Goal:** make AI engines and third parties describe GenMyo correctly and cite it for generic questions, not only "WhatsApp" ones.
**Owners:** MKT, WEB, CON.

### P7-1 Entity hardening (Days 7–14)

- [ ] Use one Organization node (in `index.html` / the SEO graph) with:
  - `name: "GenMyo"`, `alternateName: ["GenMyō", "The Mirror Project by GenMyo"]`, `legalName: "GENMYO PTE. LTD."`
  - `logo`, `url` (primary host)
  - `sameAs`: LinkedIn company, Instagram, X @GenmyoAI, Wellfound, Crunchbase (when live), Product Hunt (when live)
  - `founder` → Person (Rajit Punshi; `sameAs` LinkedIn, plus Wikipedia **only after D5**)
- [ ] Use the same one-sentence description everywhere: site, `llms.txt`, LinkedIn, Wellfound, X bio, directories.
- [ ] Add `/for-business` and the new hubs to `llms.txt` / `llms-full.txt` (optional aid; not a ranking factor).
- [ ] **Test:** `schema_lint.py` is clean; Rich Results Test has no errors.

### P7-2 Third-party listings sprint (Days 15–30)

- [ ] **Product Hunt** launch ("Guided reflection inside WhatsApp"), with a prepared maker comment and the founder story.
- [ ] **AlternativeTo:** list as an alternative to Rosebud, Stoic, Day One, Reflectly, Reflection.
- [ ] AI-tool directories (topai.tools, futuretools, theresanaiforthat) with the consistent description.
- [ ] Crunchbase profile.
- [ ] **Acceptance:** ≥ 8 indexed third-party profiles, all using the identical description.

### P7-3 Research hub (Days 30–60) *(§22 #2–6, §11 rec 6)*

- [ ] Create `/research` and move `/100-conversations` under it (301).
- [ ] Add:
  - a methods box (recruitment, consent wording, question wording, coding scheme, coder count, n = 108, limitations)
  - a "How to cite" line
  - author/analyst
  - an aggregate CSV download (no transcripts)
- [ ] Publish 2 dated findings posts, each with one quotable, method-backed statistic.

### P7-4 Digital PR (Days 45–90) *(§21.1 target list; no paid links, no mass outreach)*

- [ ] 3–5 personalised pitches using the research findings (India/SG wellbeing, HR and personal-development publications, podcasts).
- [ ] Earn inclusion in "best AI journaling apps" roundups (the sources AI answers cite: Zapier-, Wirecutter-type lists).
- [ ] **Wikidata item** once ≥ 2 independent sources exist.

### P7-5 Disambiguation

- [ ] Use consistent naming "GenMyo" in titles and schema, with "GenMyō" as an alias. Handle the misspellings seen in GSC (gen my, genmio, genymo) through brand mentions and `alternateName`. Don't create spam pages for them.

**Exit gate P7:** entity schema live; ≥ 8 listings; research hub live with method.
**KPIs:** monthly AI-prompt re-run (§P9-2); GSC Generative AI features impressions and non-homepage pages; brand-SERP disambiguation (no Genmo/MyoGen in the top 3 for "genmyo").

---

## P8. Conversion (CRO) through the mandatory form (Days 20–75)

**Goal:** more `join_form_submit` (non-crisis) **and** more `whatsapp_conversation_started` per visitor.
**Entry:** P3-1 wired (the primary metric must exist).
**Owners:** PRD, WEB.

### P8-1 `/join` page (ship as a baseline before testing)

- [ ] H1 states the outcome: **"Your first reflection takes about 2 minutes."**
- [ ] A 3-line **"What happens after you submit"**: submit → QR code or button → say hello on WhatsApp.
- [ ] **Why we ask**: helper text for DOB and country.
- [ ] A privacy line **next to the phone field** (aligned with P2 #16/17).
- [ ] Short-slug context pre-fill (P1-5).
- [ ] **Test:** `join_beat` abandonment per step is visible in the funnel exploration.

### P8-2 A/B tests (one variable at a time; ≥ 2 full weeks or a pre-set sample)

| Test | Control | Variants (audit §20.1) | Primary metric | Guardrail |
|---|---|---|---|---|
| T1 Hero headline (`/`) | "Wellness apps read your mood. We read your story." | H1 "Understand what's actually going on inside." · H3 "Busy, but something feels off? Two minutes, one honest question at a time." · H4 "Not another app. A space to hear yourself think." | `join_form_submit` (non-crisis) / session | Engagement rate |
| T2 Primary CTA | Current | C1 "Start my first reflection (about 2 min)" · C3 "Begin on WhatsApp, no app needed" | CTA click → `join_page_view` | - |
| T3 `/join` copy | P8-1 baseline | Shorter intro, or a step indicator | `whatsapp_conversation_started` / `join_page_view` | Crisis-hold share unchanged |
| T4 `/for-business` CTA | "Book a GenMyo pilot" | B-C1 "Book a 20-minute pilot call" · B-C2 "Get the privacy & security pack" | `business_pilot_submit` | - |

- [ ] Decide each test as **Promote / Keep-testing / Rollback / Unproven** (audit §27.2) and log it in `guide/experiments_log.md`.

**Exit gate P8:** ≥ 2 tests read to a decision; the winning copy is shipped.

---

## P9. Monitoring and content cadence (Day 45 onward)

### P9-1 Weekly (OPS, 30 min)

- [ ] GSC: brand vs non-brand clicks, new queries, pages indexed / not indexed.
- [ ] GA4 funnel: `join_form_submit` (non-crisis) → `whatsapp_conversation_started` handoff rate.
- [ ] Alerts: organic −30% vs 28-day median (critical); `join_form_submit` −30%; any page dropping out of the index.

### P9-2 Monthly (MKT + OPS, 2 h)

- [ ] **AI-visibility re-run:** the 10 core prompts plus the 3 new demand prompts ("how to stop overthinking", "how to start journaling", "signs of burnout") on ChatGPT (temporary, unpersonalised), Perplexity (incognito), Google AIO and Bing Copilot Search. Log in `guide/ai_citation_log.md`.
- [ ] GSC Generative AI features: impressions by page and country.
- [ ] Rank snapshot of the 29-keyword tracking set (audit §27.1).
- [ ] Google Trends check for IN/SG (overthinking, burnout, journaling).
- [ ] Keyword Planner volumes (once the Ads account exists) feed into the §8.1 scoring.

### P9-3 Quarterly

- [ ] Re-run the technical audit (`technical-seo-checker`), CORE-EEAT on 2 pages, and CITE once a backlink export (GSC → Links) is available.
- [ ] Refresh comparison pages (competitor pricing changes).
- [ ] Verify crisis helpline numbers.

### P9-4 Content cadence

- [ ] 2–4 pieces a month, chosen from the audit §17.1 editorial matrix (now 25 rows), **refreshing existing pages before creating new ones**.
- [ ] Every piece follows the P5 page brief standard and passes §A2 QA.

---

## A. Standard checklists

### A1. Release checklist (every deploy that touches SEO surfaces)

- [ ] `npm run build` succeeds; `scripts/prerender.js` covers every new route.
- [ ] **One** title, description, canonical, og:url and robots tag per page (spot-check 5 URLs with curl).
- [ ] Canonical uses the primary host; no `https://genmyo.ai/` strings if www is primary.
- [ ] New routes are in the sitemap with a real `lastmod`, and in `llms.txt` if they're key pages.
- [ ] No `utm_` parameters on internal links (`grep -rn "utm_" src`).
- [ ] No `wa.me` links (`grep -rn "wa.me" src`). The form stays mandatory.
- [ ] Redirect changes are 308/301 and one-to-one; internal links are updated in the same release.
- [ ] `/crisis` is still noindex.
- [ ] After deploy: GSC URL Inspection on 1–2 changed URLs; resubmit the sitemap if routes changed.

### A2. Content QA (every new or refreshed page)

- [ ] The primary keyword is in the title (≤ 60 chars), the H1 and the first 100 words.
- [ ] There's a 25–50-word answer block at the top.
- [ ] Every number has a source and date, or is labelled internal/illustrative (claims ledger updated).
- [ ] **Non-clinical:**
  - no diagnosis, treatment or cure language
  - distress topics link `/crisis`
  - REV has signed off YMYL-adjacent pages
- [ ] Byline, reviewer and last-updated are visible and in JSON-LD.
- [ ] Internal links: hub ↔ page plus 2–3 siblings; no orphan.
- [ ] One CTA to `/join` (B2C) or the pilot call (B2B).
- [ ] The humanizer/slop pass is done (no AI-tell phrasing).
- [ ] Mobile render checked.

### A3. Measurement checklist (every new CTA or form)

- [ ] Event name and parameters are documented in `guide/GA4_whatsapp.md`.
- [ ] No PII, reflection text or emotion labels in parameters.
- [ ] Verified in DebugView before release.

---

## B. Risk register

| Risk | Likelihood | Impact | Mitigation |
|---|---|---|---|
| Host change causes temporary ranking dip | Medium | Medium | 308s, a same-day sitemap resubmit, monitor GSC daily for 14 days |
| Consolidation 301s remove pages that had hidden demand | Medium | Medium | Only after 4 weeks of GSC query data; one-to-one intent mapping |
| Wellness content drifts into clinical claims | Medium | **High** | REV sign-off, A2 checklist, claims ledger |
| Crisis-intent traffic reaches marketing pages | Low | **High** | `/crisis` noindex; no crisis keywords targeted; signposting on distress topics |
| AI engines keep quoting the old "no account" copy | High (short term) | Medium | P2 copy fixes + listings with the corrected description; re-run monthly |
| Mirror backend can't wire the MP event quickly | Medium | High | Interim: daily backend count of first messages joined to `lead_id`, reported manually |
| Rate limits or no access for tools (PSI, Firecrawl, Perplexity free) | High | Low | API keys (P0.2); manual browser checks; log tool status |
| Uncommitted local changes conflict with plan work | Medium | Medium | Merge and deploy P1-2 first; small PRs per task ID |

---

## C. Master checklist (one line per task)

**P0 · Decisions & setup**
- [x] D1 host · [x] D2 messaging sentence · [x] D3 cohort size · [x] D4 market · [x] D5 founder identity · [x] D6 /linktree · [x] D7 /whatsapp-journaling · [x] D8 claims owner
- [ ] Bing WMT · [ ] Google Ads (Keyword Planner) · [ ] PSI key · [ ] GA4 MP secret · [ ] Baselines saved

**P1 · Technical**
- [ ] P1-1 308 + canonical host · [ ] P1-2 deploy head-tag fixes (UTMs removed first) · [ ] P1-3 404 · [ ] P1-4 sitemap/robots · [ ] P1-5 encoded hrefs · [ ] P1-6 performance · [ ] P1-7 headers

**P2 · Trust**
- [ ] P2-1 claims table (17 rows) · [ ] P2-2 competitor facts · [ ] P2-3 reviewer, bylines, editorial policy

**P3 · Measurement**
- [ ] P3-1 `whatsapp_conversation_started` + `reflection_completed` · [ ] P3-2 crisis filter, dimensions, channel groups · [ ] P3-3 server-side pilot form · [ ] P3-4 funnel dashboard

**P4 · Structure & existing content**
- [ ] P4-1 hub links + `/guides`, `/self-reflection-questions`, `/alternatives` · [ ] P4-2 breadcrumbs/labels · [ ] P4-3 global FAQ cleanup · [ ] P4-4 expand 5 thin pages; consolidate after data · [ ] P4-5 titles/metas (7 pages)

**P5 · Demand pages**
- [ ] P5-1 `/overthinking` + `/hi/overthinking` · [ ] P5-2 `/how-to-start-journaling` · [ ] P5-3 `/whatsapp-journaling` (remove 308) · [ ] P5-4 burnout · [ ] P5-5 `/best-ai-journaling-apps` + 3 alternatives · [ ] P5-6 `/journaling-alternatives` · [ ] P5-7 refresh queue

**P6 · B2B**
- [ ] P6-1 `/for-business` reframe · [ ] P6-2 six subtree pages · [ ] P6-3 G2/Capterra/Gartner + LinkedIn

**P7 · GEO & authority**
- [ ] P7-1 entity schema + consistent description · [ ] P7-2 ≥ 8 listings (Product Hunt, AlternativeTo…) · [ ] P7-3 `/research` hub · [ ] P7-4 PR + roundups + Wikidata · [ ] P7-5 disambiguation

**P8 · CRO**
- [ ] P8-1 `/join` baseline · [ ] T1 hero · [ ] T2 CTA · [ ] T3 join copy · [ ] T4 B2B CTA

**P9 · Cadence**
- [ ] Weekly review running · [ ] Monthly AI re-run logged · [ ] Quarterly audit booked · [ ] 2–4 pieces/month

---

*Prepared 2026-11-03 from the GenMyo SEO/GEO/Conversion audit. Targets are directional, not promises. Read every change against a control with a fixed readback window.*
