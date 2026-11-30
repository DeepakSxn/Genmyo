# GenMyo - Combined GA4, SEO & GEO Audit

**Site:** https://genmyo.ai · **GA4 property:** `Genmyo` (ID `545994193`, Measurement ID `G-NJ54MSB84D`)
**Audit date:** 2026-11-03
**Data window (GA4):** 2026-07-19 → 2026-10-14 (88 daily rows; 2026-09-11 missing), plus 7-day snapshot ending 2026-10-14

### Sources used
1. GA4 aggregated report (TalkToData connector, generated 2026-10-14): 7-day summary, 90-day daily traffic, 18 source/medium rows, top 25 page rows, 3 device rows.
2. Review of the website source code in this repo (`index.html`, `src/lib/analytics.ts`, `src/components/SEO.tsx`, `src/pages/*`, `scripts/prerender.js`, `vercel.json`, `public/robots.txt`, `public/sitemap.xml`, `public/llms*.txt`).
3. A full production build (`npm run build`), with the generated HTML in `dist/` checked for titles, meta tags, structured data and headings.

### Not included (data still needed)
- Google Search Console (queries, impressions, CTR, position, indexing status)
- Backlink / referring-domain data
- Core Web Vitals / Lighthouse field data
- A live crawl of production, or AI-citation share-of-voice tracking

> **Status legend:** ✅ Fixed in code (uncommitted at time of writing) · 🔴 Critical · 🟠 High · 🟡 Medium · 🟢 Working well

---

## 1. Executive summary

| Area | Verdict |
|---|---|
| **Measurement (GA4)** | **Unreliable until recently.** Dev/preview traffic was sent to the production property, and some page titles were wrong or duplicated. The main tracking-code causes are now fixed in code. Conversion tracking only began in September. |
| **Technical SEO** | **Strong base, one serious bug.** Every route is prerendered to full HTML with one H1 and canonical tags. But every page also carries the **homepage's** meta description and Open Graph/Twitter tags, placed before its own. |
| **Content SEO** | **Not working yet.** ~40 SEO cluster pages exist, but almost none appear in the top-25 pages by traffic. Organic search sends people to the homepage and brand pages. |
| **GEO (AI answer engines)** | **Good base, weak entity signals.** AI crawlers are allowed, `llms.txt` exists, and pages have rich structured data. AI referrals already appear (ChatGPT 11 sessions, Perplexity 1). Missing: `sameAs` / founder links, fresh original content, and consistent brand spelling. |
| **Acquisition attribution** | **Weak.** 53.5% of sessions are "direct" (likely WhatsApp/Instagram in-app clicks without a referrer). Facebook is split across 4 source labels. No UTM discipline. |

**The single biggest risk:** decisions are being made on numbers that mixed in test traffic, and shared links (including on WhatsApp, the core channel) likely preview as the homepage.

---

## 2. GA4 data readout

### 2.1 Headline metrics

| Metric | Last 7 days | 90-day period |
|---|---|---|
| Active users | 58 | 478 |
| Sessions | 132 | 954 |
| Views | 401 | 2,266 |
| Engagement rate | 67.4% | 55.6% |
| Key events ("conversions") | 65 | 160 |
| Revenue | 0 | 0 (expected - no on-site monetisation) |
| Sessions per user | 2.28 | 2.00 |
| Views per session | 3.04 | 2.38 |

> Conversions are **event counts**, not unique people. 160 conversions ÷ 954 sessions = 16.8 events per 100 sessions. This is **not** a user conversion rate.

### 2.2 Acquisition (90 days, all 18 rows)

| Source / medium | Sessions | Share | Users | Conv. | Note |
|---|---|---|---|---|---|
| (direct) / (none) | 510 | 53.5% | 275 | 116 | Inflated by in-app clicks without a referrer (WhatsApp, IG) |
| google / organic | 267 | 28.0% | 86 | 18 | 6.7 conv/100 sessions vs 22.7 for direct |
| facebook.com / referral | 54 | 5.7% | 54 | 20 | Best converting social source |
| linkedin.com / referral | 26 | 2.7% | 15 | 0 | Likely partner/investor/hiring traffic |
| wellfound.com / referral | 25 | 2.6% | 12 | 0 | Hiring traffic |
| ig / social | 19 | 2.0% | 17 | 6 | Tagged IG traffic |
| bing / organic | 11 | 1.2% | 5 | 0 | |
| **chatgpt.com / ai-assistant** | **11** | 1.2% | 2 | 0 | **AI referral (GEO signal)** |
| l.facebook.com / referral | 6 | | 5 | 0 | Facebook fragment |
| l.wl.co / referral | 6 | | 3 | 0 | WhatsApp link shortener / business link |
| m.facebook.com / referral | 6 | | 6 | 0 | Facebook fragment |
| lm.facebook.com / referral | 4 | | 3 | 0 | Facebook fragment |
| t.co / referral | 3 | | 2 | 0 | X/Twitter |
| l.instagram.com / referral | 2 | | 2 | 0 | IG fragment |
| **perplexity / (not set)** | **1** | | 1 | 0 | **AI referral** |
| biztools.corp.google.com, hulbee.com, vatrouver.com | 1 each | | | 0 | Noise |

**Takeaways**
- Facebook is really **70 sessions** (54 + 6 + 6 + 4), split across four labels. Instagram is 21 sessions across two labels.
- Total AI-assistant traffic is **12 sessions**. Track it, but don't optimise for it yet.
- Google organic brings volume but converts at less than a third of direct's rate. This points to an intent mismatch on organic landing pages.

### 2.3 Pages (top 25 rows, 90 days)

| Path | Views | Users | Engagement | Conv. | Note |
|---|---|---|---|---|---|
| `/` (correct title) | 837 | 370 | 58.9% | 0 | Main discovery page |
| `/join` (correct title) | 297 | 143 | 79.2% | 156 | `join_form_submit` lives here |
| `/join` (generic title) | 254 | **9** | 83.3% | 4 | **Dev/test traffic signature** |
| `/` (generic title) | 105 | 7 | 85.5% | 0 | Dev/test |
| `/for-business` (generic title) | 84 | **4** | 86.4% | 0 | Dev/test during business-page work |
| `/how-it-works` | 81 | 48 | 89.1% | 0 | High intent, high engagement |
| `/partners` | 63 | 34 | 96.2% | 0 | Old title "Partners & Collaborators" |
| `/founders-story` | 62 | 24 | 73.2% | 0 | Trust page |
| `/team` | 59 | 34 | 76.8% | 0 | Trust page |
| `/join` (older titles ×2) | 54 + 29 | 11 + 10 | ~87% | 0 | Previous title versions |
| `/quiz` | 51 | 36 | 95.6% | 0 | Low-friction entry point |
| `/for-business` (correct title) | 35 | 10 | 88.2% | 0 | Real B2B traffic is tiny |
| `/stories` | 32 | 19 | 89.7% | 0 | |
| `/philosophy` | 31 | 29 | 78.1% | 0 | |
| `/privacy` | 18 | 19 | 78.3% | 0 | |
| `/crisis` (generic title) | 18 | 1 | 100% | 0 | Was not prerendered |
| `/blog` | 13 | 7 | 72.7% | 0 | **Only blog/content page in top 25** |
| `/emotional-check-in` | 7 | 6 | 42.9% | 0 | **Only SEO cluster page in top 25** |

**Pattern:** rows with the generic title "GenMyo, Start Your Free Reflection on WhatsApp" have many views but only 1–9 users. That points to developers testing on `localhost` or Vercel previews, which sent data to the production property (see §3).

### 2.4 Devices (90 days)

| Device | Sessions | Share | Engagement |
|---|---|---|---|
| Desktop | 598 | 61.2% | 58.0% |
| Mobile | 378 | 38.7% | 54.0% |
| Tablet | 1 | 0.1% | 0% |

Desktop-heavy for a WhatsApp product. This is partly inflated by desktop dev traffic. The desktop → WhatsApp handoff (QR code) and the mobile deep link both need funnel tracking.

### 2.5 Trend

| Month | Sessions | Views | Conv. | Engagement |
|---|---|---|---|---|
| Jul (13 days) | 130 | 425 | 0 | 61.5% |
| Aug | 439 | 810 | 0 | 52.8% |
| Sep | 210 | 556 | 72 | 50.0% |
| Oct (1–14) | 180 | 475 | 88 | 64.4% |

- **Spike:** 2026-08-15, with 67 sessions and 55 users (likely a launch or share event).
- **Zero conversions before 2026-09-07:** this is **not** a change in behaviour. The funnel events were added on 2026-08-26 (commit `84886b4`), and `join_form_submit` was marked as a key event afterwards.
- **Best recent week:** 2026-10-05, with 127 sessions and 53 conversions.
- **Views-per-session spikes** (09-21: 118 views from 10 sessions; 10-10: 125 from 25) match dev testing or reloads.

---

## 3. GA4 / tracking audit

### 3.1 How tracking is set up

- `index.html` loads gtag inline. `initGA()` in `src/lib/analytics.ts` skips re-initialising (`_gaInitialized`), so there are **no duplicate config calls**.
- **Funnel events** (`src/lib/analytics.ts`, spec in `guide/GA4_whatsapp.md`):

| # | Event | Fires when |
|---|---|---|
| 1 | `cta_whatsapp_click` | Click on any link to `/join` (global click listener, `data-cta-location`) |
| 2 | `join_page_view` | `/join` mounts |
| 3 | `join_form_start` | First field focus |
| 4 | `join_form_submit` | After submit (**key event**) |
| 5 | `whatsapp_redirect` | Success-screen button or QR click |
| 6 | `whatsapp_conversation_started` | Server-side, via `POST /api/ga4-mp` - **not yet called by the Mirror backend** |
| 7 | `reflection_completed` | Server-side, optional - **not yet called** |
| 8 | `quiz_start` / `quiz_complete` | `/quiz` |

- The register payload carries stitch keys `lead_id`, `ga_client_id` and `ga_session_id`, with no PII sent to GA.

### 3.2 Root causes found and fixes applied

| # | Issue in report | Root cause in code | Status |
|---|---|---|---|
| T1 | Generic-title rows with high views and very few users; inflated views and conversions | GA4 loaded on **every hostname**: `localhost`, Vercel previews, the dev server. The dev server doesn't prerender, so every route showed the `index.html` title. | ✅ **Fixed.** `index.html` and `initGA()` now load GA only on `genmyo.ai` / `www.genmyo.ai`. Elsewhere `gtag()` is a local stub: events go to `window.dataLayer` for debugging and nothing is sent. |
| T2 | Titles ending "… \| GenMyo \| GenMyo" | `SEO.tsx` always appended ` \| GenMyo`, even when the page title already ended with it (Quiz, Terms, EmotionalCheckIn, FeelingDisconnected, ClusterArticle, ReflectionQuestions, ConversationsReport, PromptGenerator, Partners). | ✅ **Fixed.** The suffix is only added when missing. |
| T3 | `/crisis` recorded with the generic title | `/crisis` (and `/faq`) were missing from `scripts/prerender.js`, so the first `page_view` fired with the template title. | ✅ **Fixed.** Both added to the prerender list. |
| T4 | Conversions jump from 0 on Sep 7 | Events shipped 2026-08-26; key event configured afterwards. | No code issue - note it in reporting. |
| T5 | `join_form_submit` can over-count | In `src/pages/Join.tsx` it fires on **any** non-409 response, including 4xx/5xx, and in the network-error `catch`. This looks deliberate (the lead is still captured via the email and Google Form backups), but GA counts failed saves as conversions. | 🟠 **Open - decision needed.** Option: fire only on `response.ok`, and send a separate `join_form_submit_fallback` event otherwise. |
| T6 | The true conversion (WhatsApp start) is invisible | The Mirror backend doesn't yet call `/api/ga4-mp`. | 🔴 **Open.** Mirror team must call it on the first inbound message. Set `GA4_MP_API_SECRET` (and optionally `GA4_MP_SECRET`) in Vercel. |

> **Historical data:** test traffic already recorded **cannot be removed**. For clean trends, compare periods **after** the T1 deploy only.

### 3.3 GA4 admin actions (manual, no code)

- [ ] Admin → Data streams → *Define internal traffic* (office/dev IPs), then turn on the **Internal traffic** data filter. This backs up T1.
- [ ] Mark `whatsapp_conversation_started` as a key event (keep `join_form_submit`).
- [ ] Add a custom channel group **"AI assistants"**, with a source regex like `chatgpt|openai|perplexity|gemini|copilot|claude|bard`.
- [ ] Build a Funnel exploration: `cta_whatsapp_click → join_page_view → join_form_start → join_form_submit → whatsapp_redirect → whatsapp_conversation_started`. Break it down by device and by `entry_source`.
- [ ] Link **Search Console** to GA4.
- [ ] Register custom dimensions for `button_location`, `entry_source`, `redirect_source` and `crisis_hold`, so these values can be used in reports.

### 3.4 Privacy note (wellness product)

The current events send only booleans, enums and opaque IDs. This is correct. Never add reflection text, emotional-state labels, quiz answer text, phone or email to GA4 event parameters. Keep `crisis_hold` as a boolean only.

---

## 4. Technical SEO audit

### 4.1 Findings

| # | Sev. | Finding | Evidence | Fix |
|---|---|---|---|---|
| S1 | 🔴 | **Every prerendered page has duplicate meta description, `og:*` and `twitter:*` tags, and the homepage versions come first.** | `dist/quiz/index.html` contains the template's `description` ("Feeling stuck or overwhelmed?…"), `og:title` ("Start Your Free Reflection with GenMyo") and `og:url` (`https://genmyo.ai/`), **followed by** Helmet's correct `/quiz` tags. `scripts/prerender.js` only strips `<title>`. | In `prerender.js`, strip the template's `<meta name="description">`, `og:*`, `twitter:*` and `<link rel="canonical">` before adding Helmet tags. Takes about 5 lines. |
| S2 | 🟠 | **Stale sitemap `lastmod` dates** | 56 of 59 URLs show `2026-07-27`; 2 show `2026-08-17`; 1 shows `2026-10-08`. | Generate `sitemap.xml` during the build from the prerender route list, using each page's real last-modified date. |
| S3 | 🟠 | **`/faq` is missing from the sitemap** (it has FAQPage schema). | 59 sitemap URLs; no `/faq`. | Add it. Decide whether `/crisis` should be indexed; most likely `noindex`, but keep it reachable. |
| S4 | 🟡 | **Duplicate FAQPage schema on `/emotional-check-in`** | 2 × `FAQPage` blocks in the built HTML (page-level plus the `FAQSection` component). | Output a single FAQPage per page. |
| S5 | 🟡 | **Brand repeated in titles** | "AI Guided Reflection on WhatsApp - The Mirror Project by GenMyo \| GenMyo"; "Start on WhatsApp - GenMyo \| GenMyo". | Remove "GenMyo" from the page part of these two titles, or let `SEO.tsx` skip the suffix when the title already contains "GenMyo". |
| S6 | 🟡 | **10 page templates have no page-specific JSON-LD** | Blog, BlogPost, CrisisSupport, ForGood, Partners, Plan, Privacy, Stories, Team, Terms. | Priority: `Team` (Person ×N), `Blog`/`BlogPost` (Blog/BlogPosting with author and date), `Stories` (CollectionPage). |
| S7 | 🟡 | **Brand spelling inconsistent**: "GenMyō" vs "GenMyo" | Stories, Linktree, Founders, BlogPost, Join (support title) use "GenMyō". | Use "GenMyo" in titles and schema; add `"alternateName": "GenMyō"` to the Organization schema. |
| S8 | 🟡 | **Legacy `/join` titles still in GA** | "Join the Waitlist", "Start Your First Reflection…" | Nothing to fix now (historical rows). Make sure no other page or component still sets these titles. |
| S9 | 🟡 | **The SPA fallback rewrite catches all paths** | `vercel.json` rewrites `/((?!api/\|assets/).*)` to `/index.html`, so unknown URLs return 200 with homepage HTML. | Return a real 404 for unknown paths (add a prerendered `404.html`). This avoids "soft 404" pages being indexed. |

### 4.2 Working well 🟢

- **Prerendering (SSG):** 62 routes rendered to static HTML at build time (after the T3 fix). Crawlers and AI bots get full content without running JavaScript.
- **One H1 per page**, with 400–2,700 words per page (home ~2.1k, how-it-works ~2.0k, emotional-check-in ~2.7k, join ~400).
- **Canonical tag** on every page via `SEO.tsx`.
- **301 redirects** for legacy URLs (`/whatsapp-journaling`, `/ai-journaling` → `/emotional-check-in`; `/register`, `/reflection-prompt-generator` → `/join`).
- **Structured data** present: Organization and WebSite (site-wide), Service, Offer and FAQPage (home), Article, FAQPage, HowTo and WebPage (cluster pages).
- **Security headers** (`nosniff`, `X-Frame-Options`, referrer policy) and long-lived caching on `/assets`.

---

## 5. Content & organic SEO audit

### 5.1 Inventory

| Cluster | Pages |
|---|---|
| Core / brand | `/`, `/how-it-works`, `/quiz`, `/join`, `/stories`, `/founders-story`, `/team`, `/philosophy`, `/partners`, `/for-business`, `/for-good`, `/faq`, `/privacy`, `/terms`, `/linktree` |
| Comparison / alternatives | `/alternatives/rosebud`, `/alternatives/stoic`, `/ai-journaling-vs-therapy`, `/is-ai-journaling-private`, `/free-ai-journaling` |
| Cluster 1 - inner wellness | `/emotional-check-in`, `/feeling-disconnected`, `/self-awareness`, `/inner-alignment`, `/quiet-wellness` |
| Cluster 2 - feeling stuck | `/feeling-stuck`, `/feeling-stuck-in-life`, `/feeling-stuck-but-busy`, `/feeling-stuck-in-your-20s`, `/stuck-in-a-job`, `/languishing-vs-burnout-vs-depression`, `/just-do-something-doesnt-work`, `/knowing-what-you-want` |
| Cluster 3 - guided reflection | `/guided-reflection` + 7 variants (end-of-day, morning, overwhelm, clarity, decision-making, weekly-review, career) |
| Cluster 4 - philosophy | 6 × `/philosophy-*` |
| Reflection questions | 10 × `/reflection-questions/*` |
| Research / blog | `/100-conversations`, `/blog`, 2 posts |

### 5.2 Findings

| # | Sev. | Finding | Fix |
|---|---|---|---|
| C1 | 🔴 | **~40 cluster pages generate almost no traffic.** In 90 days only `/emotional-check-in` (7 views) made the top 25. Google organic (267 sessions) lands mostly on home and brand pages. | Connect Search Console. Check **Pages → indexing reasons** ("Crawled/Discovered – currently not indexed" is typical when a new domain publishes 59 URLs at once). Then review impressions and position per URL, and decide per page: improve, merge, or noindex. |
| C2 | 🟠 | **Organic converts poorly** (6.7 vs 22.7 conv/100 sessions for direct). | Map each organic landing page to one search intent and one matching CTA. Informational pages should offer the **quiz** or a sample reflection as the next step, not a cold `/join`. |
| C3 | 🟠 | **Thin blog** (2 posts) and stale publishing. | Publish 2–4 posts a month. Lead with **original data** from `/100-conversations`, one quotable statistic per post, with dates and author bylines. |
| C4 | 🟡 | **Internal linking toward conversion is weak.** High-engagement trust pages (How it works 89%, Quiz 96%, Partners 96%, Founders 73%, Team 77%) don't convert on-page. | Add contextual links: cluster pages → quiz → join; home → founders/privacy near the CTA; how-it-works → join with a single CTA. |
| C5 | 🟡 | **Cannibalisation risk** across near-duplicate intents (`/feeling-stuck`, `/feeling-stuck-in-life`, `/stuck-in-a-job`, `/reflection-questions/feeling-stuck-at-work`; `/philosophy` vs `/philosophy-*`; `/inner-alignment` vs `/philosophy-inner-alignment`). | Use Search Console to check whether pages compete for the same queries. Set clear hub → spoke linking and differentiate titles and H1s. |
| C6 | 🟡 | **B2B page has little real traffic** (35 genuine views). | Give B2B its own content (case-style posts, an employee-wellbeing-on-WhatsApp guide), LinkedIn distribution with UTMs, and a separate `business_demo_request` key event. |
| C7 | 🟡 | **`/emotional-check-in` engagement is 42.9%**, the lowest of the tracked pages. | Answer the question in the first screen (a short definition plus 3 steps). Check mobile rendering. |

---

## 6. GEO (Generative Engine Optimisation) audit

### 6.1 Current state

| Signal | Status | Evidence |
|---|---|---|
| AI crawler access | 🟢 | `robots.txt` explicitly allows GPTBot, ChatGPT-User, OAI-SearchBot, ClaudeBot, anthropic-ai, PerplexityBot, Google-Extended, CCBot, Applebot-Extended, meta-externalagent, cohere-ai |
| `llms.txt` / `llms-full.txt` | 🟢 | Present (57 / 91 lines) and linked from `robots.txt`. Clear positioning ("not therapy, not a crisis service"), canonical page list, contact. |
| Server-rendered HTML | 🟢 | Prerendered, so content is readable without JavaScript. |
| Q&A-shaped structured data | 🟢 | FAQPage on home, `/faq` and cluster pages; HowTo on emotional-check-in. |
| AI referral traffic | 🟢 (early) | chatgpt.com 11 sessions, perplexity 1 (90 days). |
| Entity / knowledge-graph signals | 🔴 | Organization schema has **no `sameAs`, `founder`, `foundingDate`, `address/areaServed`, or `alternateName`**. The founder (Rajit Punshi) only appears as a Person in blog schema. |
| Consistent naming | 🟠 | GenMyo / GenMyō / "The Mirror Project by GenMyo" used inconsistently. |
| Original, citable data | 🟠 | `/100-conversations` exists but isn't split into citable posts, and has no dataset/methodology markup. |
| Freshness | 🟠 | Stale sitemap dates; few dated posts. |
| Social preview correctness | 🔴 | S1 means AI engines and link unfurlers may read the homepage description on every page. |
| Third-party mentions | ❓ | Unknown - no backlink data. Wellfound and LinkedIn referrals show profiles exist. |

### 6.2 GEO actions

1. **Fix S1 first.** AI engines and link unfurlers read the first meta tags they find.
2. **Strengthen the Organization entity** in `index.html`:
   ```json
   {
     "@context": "https://schema.org",
     "@type": "Organization",
     "name": "GenMyo",
     "alternateName": ["GenMyō", "The Mirror Project by GenMyo"],
     "url": "https://genmyo.ai/",
     "logo": "https://genmyo.ai/favicon.png",
     "description": "GenMyo is an inner wellness platform delivered through WhatsApp. Its core experience, The Mirror Project, is an AI-guided reflection. Not therapy, not a crisis service.",
     "founder": { "@type": "Person", "name": "Rajit Punshi", "url": "https://genmyo.ai/founders-story" },
     "sameAs": [
       "https://www.linkedin.com/company/<genmyo>",
       "https://www.instagram.com/<genmyo>",
       "https://wellfound.com/company/<genmyo>"
     ],
     "email": "hello@genmyo.ai"
   }
   ```
   *(Fill in the real profile URLs from `/linktree`.)*
3. **Make the same statement everywhere.** Use one identical 1–2 sentence description on the site, `llms.txt`, LinkedIn, Wellfound, Instagram bio and any directory listings.
4. **Make the research citable.** Split `/100-conversations` into short, dated findings pages ("X% of people said…"), each with a clear claim, method note and author. Consider `Dataset` or `Report` schema.
5. **Comparison pages:** keep `/alternatives/*`, `/ai-journaling-vs-therapy` and `/is-ai-journaling-private` factual and up to date. These match the questions people ask AI assistants.
6. **Build third-party presence.** AI answers lean heavily on third-party sources: directory listings (Product Hunt, AI-tool directories, mental-wellness roundups), podcast/guest posts, and founder interviews.
7. **Measure GEO:** use the GA4 "AI assistants" channel group (§3.3). Each month, ask ChatGPT, Perplexity, Gemini and Claude a fixed set of 10 prompts (e.g. "WhatsApp journaling app", "AI reflection without an app", "Rosebud alternative") and log whether GenMyo is cited.
8. **Keep `llms.txt` updated** whenever pages are added. Generating it during the build alongside the sitemap is ideal.

---

## 7. Attribution & acquisition hygiene

| # | Issue | Fix |
|---|---|---|
| A1 | 53.5% "direct": WhatsApp and Instagram in-app browsers strip referrers | UTM-tag every link you share: WhatsApp broadcasts and status, the IG bio, `/linktree` buttons, email footers, LinkedIn posts. Example: `?utm_source=whatsapp&utm_medium=social&utm_campaign=<name>` |
| A2 | Facebook split across 4 sources; IG split across 2 | UTMs (as A1), plus a GA4 custom channel group that merges `*facebook*` and `*instagram*` / `ig` sources |
| A3 | LinkedIn and Wellfound traffic mixed into consumer conversion reporting | Tag them with a `utm_campaign` such as `hiring`, `investor` or `partners`, and exclude them from B2C funnel analysis |
| A4 | Desktop traffic dominant for a WhatsApp product | Track desktop QR scans vs mobile deep-link opens separately (`redirect_source` already does this; register it as a custom dimension) |

---

## 8. Prioritised action plan

| Priority | Action | Owner | Effort |
|---|---|---|---|
| ✅ Done | T1 production-only GA loading · T2 title suffix de-dupe · T3 prerender `/crisis` and `/faq` | Web | Done (deploy pending) |
| **P0** | **S1** - strip duplicate template meta, OG, Twitter and canonical tags in `prerender.js` | Web | ~30 min |
| **P0** | Deploy the above; add an internal-traffic filter in GA4 | Web / Ops | ~30 min |
| **P0** | **T6** - Mirror backend calls `/api/ga4-mp` with `whatsapp_conversation_started`; set `GA4_MP_API_SECRET` | Mirror / Ops | ~½ day |
| **P1** | Connect Search Console; audit indexing of all 59 URLs (**C1**) | Ops | ~1 hr + review |
| **P1** | Organization entity schema with `sameAs`, `founder` and `alternateName` (**GEO 2**); align external bios | Web / Marketing | ~1–2 hr |
| **P1** | Generate the sitemap during the build with real `lastmod` dates; add `/faq` (**S2, S3**) | Web | ~1–2 hr |
| **P1** | UTM policy for all owned links; GA4 channel groups for AI assistants and social (**A1–A3**) | Marketing / Ops | ~2 hr |
| **P1** | Decide on **T5** (count only confirmed saves as conversions) | Product | Decision |
| **P2** | Single FAQPage per page (**S4**); brand-in-title clean-up (**S5**); brand spelling (**S7**) | Web | ~1 hr |
| **P2** | Real 404 handling instead of the catch-all 200 (**S9**) | Web | ~1 hr |
| **P2** | JSON-LD for Team, Blog, BlogPost and Stories (**S6**) | Web | ~2 hr |
| **P2** | Turn `/100-conversations` into dated, citable posts; 2–4 posts a month (**C3, GEO 4**) | Content | Ongoing |
| **P2** | Internal-linking pass: cluster pages → quiz → join; trust links near CTAs (**C4**) | Content / Web | ~½ day |
| **P3** | Cannibalisation review once Search Console data exists (**C5**) | Content | After 4 weeks of data |
| **P3** | B2B content and campaign tracking (**C6**) | Marketing | Ongoing |
| **P3** | Monthly AI-citation prompt log (**GEO 7**) | Marketing | 30 min/month |

---

## 9. KPIs to track after the fixes

| KPI | Source | Baseline (pre-fix, polluted) |
|---|---|---|
| Organic sessions / month | GA4 | ~89/month (267 over 90 days) |
| Organic conversions per 100 sessions | GA4 | 6.7 |
| `join_form_submit` → `whatsapp_conversation_started` rate | GA4 (after T6) | Not yet measurable |
| Indexed pages / submitted | Search Console | Unknown |
| Impressions & clicks for cluster pages | Search Console | Unknown |
| AI-assistant sessions / month | GA4 channel group | ~4/month |
| AI-citation rate across the fixed 10-prompt set | Manual log | Not started |
| Share of "direct" sessions | GA4 | 53.5% (target: falling as UTMs roll out) |

---

## 10. Files changed during this audit (uncommitted)

| File | Change |
|---|---|
| `index.html` | GA4 loads only on `genmyo.ai` / `www.genmyo.ai`; local `gtag` stub elsewhere |
| `src/lib/analytics.ts` | Added `isProductionAnalyticsHost()`; `initGA()` respects it |
| `src/components/SEO.tsx` | No double ` \| GenMyo` suffix |
| `scripts/prerender.js` | Added `/crisis` and `/faq` to the prerender list |

The build was verified with `npm run build`; prerendered titles were confirmed for `/`, `/join`, `/quiz`, `/crisis`, `/faq`, `/terms` and `/for-business`.

---

*This audit uses aggregated GA4 data (not raw events), static code and build analysis, and no Search Console or backlink data. Recheck the conclusions about content performance (C1, C5) once Search Console is connected.*
