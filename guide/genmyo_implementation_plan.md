# GenMyo - Implementation Plan (GA4, SEO & GEO)

**Date:** 2026-11-03 · **Updated:** 2026-11-03 (full checklist pass)  
**Companion to:** [`genmyo_ga4_seo_geo_audit.md`](./genmyo_ga4_seo_geo_audit.md) · [`genmyo_gtm_plan.md`](./genmyo_gtm_plan.md) · [`utm_policy.md`](./utm_policy.md) · [`ai_citation_log.md`](./ai_citation_log.md)

## Guiding constraint: the `/join` form is always the way in

- No direct-to-WhatsApp shortcuts. Every CTA, shared link and campaign points to `/join` (with UTM tags) or `/quiz` → `/join`, never straight to WhatsApp (`wa.me`).
- The form is the gate. Measure each step and remove friction inside it - do not bypass it.
- Phone from the form stitches website visitor → WhatsApp conversation (`lead_id` / `ga_client_id`).

**Legend:** ✅ done in code (uncommitted unless noted) · ⬜ manual - leave unchecked until you verify · 🔶 needs deploy / live verify

---

## Manual remaining (do after verification - keep unchecked until done)

Do in roughly this order. Everything below stays `[ ]` until you confirm it live.

### A. Ship the code
- [ ] **Website:** commit + deploy uncommitted Genmyo changes (Phases 1–5 code) when you’re ready
- [ ] **Mirror:** deploy Lambda using overlay zip (`ga4_mp.py` + `mirror_manager.py` onto current prod package)
- [ ] **Mirror env:** `GA4_MP_URL=https://www.genmyo.ai/api/ga4-mp`, `GA4_MP_ENABLED=true`, optional `GA4_MP_SECRET`

### B. GA4 / Vercel (Ops)
- [ ] **0.2** Internal traffic filter (team IPs) ON
- [ ] **0.3** Record clean-analytics start date: _______________
- [ ] **2.3** Create Measurement Protocol API secret → Vercel `GA4_MP_API_SECRET` → redeploy site
- [ ] **2.3** Optional matching `GA4_MP_SECRET` on Vercel + Mirror
- [ ] **2.3** Mark key events: `join_form_submit` + `whatsapp_conversation_started` (not `join_form_submit_fallback`)
- [ ] **2.4** Custom dimensions: `button_location`, `entry_source`, `redirect_source`, `beat`, `crisis_hold`
- [ ] **2.5** Explore funnel (CTA → join beats → submit → WhatsApp redirect → conversation started); split by device
- [ ] **2.5** One real lead: DebugView shows form → WhatsApp → `whatsapp_conversation_started`
- [ ] **3.4** Channel group **AI assistants** (`chatgpt|openai|perplexity|gemini|copilot|claude|bard`)
- [ ] **3.4** Channel group **Meta social** (merge facebook + instagram / ig)

### C. Search Console
- [ ] **3.1** Verify genmyo.ai in Search Console
- [ ] **3.1** Submit `https://genmyo.ai/sitemap.xml`
- [ ] **3.1** Link Search Console ↔ GA4
- [ ] **5.1** Indexing review: improve / merge / noindex per URL

### D. Marketing (outside the repo)
- [ ] **3.3** Live UTMs on IG bio, WhatsApp status/broadcasts, email footers, LinkedIn/Wellfound (`hiring` / `investor` / `partners`)
- [ ] **5.4** Product Hunt + 3+ directories + one founder interview/guest post
- [ ] **5.5** First monthly AI citation log (`guide/ai_citation_log.md`)
- [ ] **5.2** Schedule next 1–2 research notes (ongoing)

### E. After funnel has clean data
- [ ] **4.1** Find worst join-beat drop-off → simplify that step
- [ ] **4.4** Compare `redirect_source=button` vs `qr` → fix whichever lags

---

## Phase 0: Ship what's already done (Day 1)

| # | Task | Owner | Status |
|---|---|---|---|
| 0.1 | Commit and deploy GA prod-only, title de-dupe, prerender `/crisis` + `/faq` | Web | ✅ Committed + pushed (`a502379`) |
| 0.2 | GA4: define internal traffic (team IPs) + turn on Internal traffic filter | Ops | ⬜ |
| 0.3 | Record deploy date - analytics clean only from this date forward | Ops | ⬜ |

### Phase 0 checklist
- [x] 0.1 Production-only GA in `index.html` + `analytics.ts`
- [x] 0.1 Title suffix de-dupe in `SEO.tsx`
- [x] 0.1 `/crisis` + `/faq` in `scripts/prerender.js`
- [x] 0.1 Deployed to `main`
- [ ] 0.2 GA4 Admin → Data streams → Internal traffic filter ON
- [ ] 0.3 Write deploy date here: _______________

---

## Phase 1: Fix the plumbing (Week 1)

| # | Task | Owner | Status |
|---|---|---|---|
| 1.1 | **S1:** strip homepage duplicate meta / OG / Twitter / canonical in prerender | Web | ✅ |
| 1.2 | Generate `sitemap.xml` + `llms.txt` at build; add `/faq`; `/crisis` noindex | Web | ✅ |
| 1.3 | One FAQPage per page (S4); brand-in-title cleanup (S5) | Web | ✅ |
| 1.4 | Real 404 for unknown URLs (S9) | Web | ✅ |
| 1.5 | Organization schema: `sameAs`, `founder`, `alternateName` | Web + Marketing | ✅ |

### Phase 1 checklist
- [x] 1.1 `scripts/prerender.js` strips template SEO tags before Helmet
- [x] 1.2 Sitemap + llms regenerated on build; `/faq` included; `/crisis` excluded + `noindex`
- [x] 1.3 `FAQSection` no longer emits FAQPage JSON-LD
- [x] 1.3 `SEO.tsx` skips `| GenMyo` when title already ends with brand
- [x] 1.4 SPA catch-all rewrite removed from `vercel.json`; `404.html` prerendered
- [x] 1.5 Org schema in `index.html` + homepage JSON-LD (LinkedIn / Instagram / X)
- [ ] 1.x Deploy Phase 1 website build to production 🔶

---

## Phase 2: Measure the form funnel properly (Weeks 1–2)

| # | Task | Owner | Status |
|---|---|---|---|
| 2.1 | **T5:** `join_form_submit` only on successful save; `join_form_submit_fallback` for backups | Web | ✅ |
| 2.2 | **T6:** Mirror fires `whatsapp_conversation_started` via `/api/ga4-mp` on first inbound | Mirror | ✅ code · 🔶 deploy |
| 2.3 | Vercel `GA4_MP_API_SECRET` (+ optional `GA4_MP_SECRET`); mark key events | Ops | ⬜ |
| 2.4 | Custom dimensions: `button_location`, `entry_source`, `redirect_source`, `beat`, `crisis_hold` | Ops | ⬜ |
| 2.5 | GA4 Explore funnel through conversation started; split by device | Ops | ⬜ |

### Phase 2 checklist
- [x] 2.1 `trackJoinFormSubmit` / `trackJoinFormSubmitFallback` in `analytics.ts` + `Join.tsx`
- [x] 2.2 Mirror `agents/ga4_mp.py` + register persist (`LeadId` / `GaClientId` / `GaSessionId`) + first-inbound fire
- [x] 2.2 Unit tests `tests/test_ga4_mp.py` (5 passed)
- [ ] 2.2 Deploy Mirror Lambda with `GA4_MP_URL` / optional `GA4_MP_SECRET` 🔶
- [ ] 2.3 Create GA4 Measurement Protocol API secret → set Vercel `GA4_MP_API_SECRET` → redeploy site
- [ ] 2.3 Optionally set matching `GA4_MP_SECRET` on Vercel + Mirror
- [ ] 2.3 Mark `join_form_submit` + `whatsapp_conversation_started` as key events (not fallback)
- [ ] 2.4 Register event-scoped custom dimensions (table below)
- [ ] 2.5 Build Explore funnel: `cta_whatsapp_click` → `join_page_view` → `join_form_start` → `join_beat` → `join_form_submit` → `whatsapp_redirect` → `whatsapp_conversation_started`
- [ ] 2.5 Verify one real lead in DebugView (form → WhatsApp → MP event)

**Custom dimensions (2.4)**

| Dimension name | Event parameter |
|---|---|
| Button location | `button_location` |
| Entry source | `entry_source` |
| Redirect source | `redirect_source` |
| Join beat | `beat` |
| Crisis hold | `crisis_hold` |

---

## Phase 3: Attribution & Search Console (Week 2)

| # | Task | Owner | Status |
|---|---|---|---|
| 3.1 | Connect Search Console, submit sitemap, link to GA4 | Ops | ⬜ |
| 3.2 | UTM policy on all owned links → `/join` or `/quiz` | Marketing + Web | ✅ code + policy doc |
| 3.3 | Tag hiring / investor / partner links with own `utm_campaign` | Marketing | ✅ policy documented |
| 3.4 | GA4 channel groups: "AI assistants" + merged "Meta social" | Ops | ⬜ |

### Phase 3 checklist
- [ ] 3.1 Search Console property for genmyo.ai verified
- [ ] 3.1 Submit `https://genmyo.ai/sitemap.xml`
- [ ] 3.1 Link Search Console ↔ GA4
- [x] 3.2 `guide/utm_policy.md` + `src/lib/utm.ts`
- [x] 3.2 Linktree primary → `/join?utm…`; soft → `/quiz?utm…` (never bare wa.me)
- [x] 3.2 Content / cluster / research CTAs carry UTMs
- [x] 3.3 Policy rows for `hiring` / `investor` / `partners` campaigns (apply on LinkedIn & Wellfound posts)
- [ ] 3.3 Update live IG bio, WhatsApp status kits, email footers with UTMs (Marketing)
- [ ] 3.4 GA4 channel group **AI assistants** - source regex `chatgpt|openai|perplexity|gemini|copilot|claude|bard`
- [ ] 3.4 GA4 channel group **Meta social** - merge `*facebook*` + `*instagram*` / `ig`

---

## Phase 4: Improve conversion through the form (Weeks 3–6)

| # | Task | Owner | Status |
|---|---|---|---|
| 4.1 | Use funnel to find worst drop-off; simplify that step first | Product + Web | ✅ prep · ⬜ data-driven pass |
| 4.2 | "What happens after submit" + privacy / founders links beside form | Content + Web | ✅ |
| 4.3 | Content/SEO pages lead **quiz → `/join`**, not cold `/join` only | Content + Web | ✅ |
| 4.4 | Desktop QR vs mobile button clarity (`redirect_source`) | Web | ✅ copy · ⬜ measure after 2.5 |

### Phase 4 checklist
- [x] 4.1 DOB / country "why we ask" microcopy on join beats (reduce mystery drop-off)
- [ ] 4.1 After 2.5 funnel is live: identify #1 drop-off beat and simplify further
- [x] 4.2 Join page: what-happens-next + `JoinInfoAside` + privacy / founders links (mobile + desktop)
- [x] 4.3 Cluster articles, emotional-check-in, feeling-disconnected, 100-conversations → quiz-first CTAs
- [x] 4.3 How-it-works keeps warm join CTA + soft quiz alternate
- [x] 4.4 Success screen: device-specific handoff copy (mobile button vs desktop QR preferred)
- [ ] 4.4 After key events live: compare `redirect_source=button` vs `qr` and iterate

---

## Phase 5: Content & GEO (Week 3 onward, ongoing)

| # | Task | Owner | Status |
|---|---|---|---|
| 5.1 | Search Console indexing review of all URLs (C1, C5) | Content | ⬜ after 3.1 |
| 5.2 | Dated citable posts from `/100-conversations`; 2–4 / month | Content + Web | ✅ 3 posts shipped |
| 5.3 | Internal links: topic → hub → quiz → join; trust near CTAs | Content + Web | ✅ |
| 5.4 | External listings: directories, Product Hunt, roundups, interviews | Marketing | ⬜ |
| 5.5 | Monthly 10-prompt AI citation log | Marketing | ✅ template |

### Phase 5 checklist
- [ ] 5.1 After GSC connected: for each URL → improve / merge / noindex
- [x] 5.2 Blog: `89-percent-wanted-a-better-question`
- [x] 5.2 Blog: `74-percent-felt-less-tension-after-one-question`
- [x] 5.2 Blog: `career-alignment-was-the-top-dilemma`
- [x] 5.2 Prerender routes added for the three posts
- [ ] 5.2 Schedule next 1–2 research notes this month (ongoing)
- [x] 5.3 Footer hubs: quiz, join, feeling-stuck, guided-reflection
- [x] 5.3 Cluster closing CTAs link privacy + how-it-works
- [ ] 5.4 Product Hunt launch week (when referral loop live - see GTM)
- [ ] 5.4 Submit to 3+ AI-tool / wellness directories
- [ ] 5.4 One founder interview or guest post with canonical link
- [x] 5.5 `guide/ai_citation_log.md` template ready
- [ ] 5.5 Run first monthly log (fill the table)

---

## Review checkpoints

| When | Expected outcome | Status |
|---|---|---|
| **End of Week 2** | Clean data + full funnel to WhatsApp start = handoff rate | ⬜ after Ops 2.3–2.5 + Mirror deploy |
| **End of Week 6** | Worst form step improved; GSC shows index/query data | ⬜ |
| **Monthly** | Organic sessions, org conv/100, % direct ↓, AI sessions, citation log | ⬜ |

---

## Decisions

| Decision | Resolution |
|---|---|
| **T5:** count only confirmed saves as conversions? | ✅ **Yes** - `join_form_submit` on OK only; fallback separate |
| **`/crisis` indexing** | ✅ **noindex** + excluded from sitemap |
| **Brand spelling** | ✅ **GenMyo** primary; **GenMyō** as `alternateName` |
| **Social `sameAs` URLs** | ✅ LinkedIn / Instagram / X from `/linktree` (Wellfound optional later) |

---

## Deploy queue (do in order)

1. Website: Phase 1 + 2.1 + 3–5 code (this working tree) - **not committed yet** (per standing rule)
2. Mirror Lambda: Phase 2.2 (`ga4_mp.py` + `mirror_manager.py`)
3. Ops: Phase 0.2–0.3, 2.3–2.5, 3.1, 3.4
4. Marketing: live UTM on bios/broadcasts (3.3), Phase 5.4–5.5

## Repo touchpoints (uncommitted code)

**Website (`Genmyo`):** prerender, SEO, FAQSection, vercel 404, Join + analytics T5, Join trust UI, utm helpers, Linktree, ClusterArticle / content CTAs, Blog research posts, Footer hubs, guides (`utm_policy`, `ai_citation_log`, this plan).

**Mirror:** `agents/ga4_mp.py`, `agents/mirror_manager.py`, `tests/test_ga4_mp.py`.
