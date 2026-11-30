# GenMyo: Manual Implementation Checklist

**What this is:** every task from [`GENMYO_SEO_GEO_IMPLEMENTATION_PLAN.md`](./GENMYO_SEO_GEO_IMPLEMENTATION_PLAN.md) that **cannot be done in code** and needs a person with the right account, sign-off, or relationship.
**Status as of:** 2026-11-04 (code for P0–P3 is local and validated; not yet deployed).
**Rules:** never paste secrets into chat, docs, or commits. Record each finished item's date and owner here.

**Owners:** OPS = ops/analytics · PRD = product owner (Rajit) · MIR = WhatsApp bot (Mirror) team · MKT = marketing · REV = qualified reviewer · CON = content

---

## Order of work

| Step | Block | Why first |
|---|---|---|
| 1 | A. Vercel setup + deploy | Nothing counts until it's live |
| 2 | B. Search & analytics accounts | Starts collecting data from day one |
| 3 | C. GA4 configuration | Conversions are measured correctly from the first deploy |
| 4 | D. WhatsApp bot events | The real conversion (a started conversation) becomes visible |
| 5 | E. Sign-offs | Unblocks claims, founder schema, health content |
| 6 | F. Post-deploy verification | Proves the release worked |
| 7 | G–J. Off-site, B2B, PR, cadence | Ongoing growth work |

---

## A. Vercel setup and deploy (OPS) - Day 0–1

### A1. Make the apex → www redirect permanent
- [x] Vercel → Project → **Settings → Domains**.
- [x] `www.genmyo.ai` = primary (production).
- [x] `genmyo.ai` → **Redirect to `www.genmyo.ai`** with status **308 Permanent** (today it is 307).
- [x] Verify: `curl -sI https://genmyo.ai/` shows `HTTP/… 308` and `location: https://www.genmyo.ai/`. *(Verified 2026-11-04: `HTTP/1.1 308 Permanent Redirect` → `https://www.genmyo.ai/`)*

### A2. Environment variables (Production + Preview)
Vercel → Settings → **Environment Variables**. Names are in `.env.example`.

| Variable | Where to get it | Needed for |
|---|---|---|
| `RESEND_API_KEY` | resend.com → API Keys (domain `genmyo.ai` verified) | B2B pilot form email (`/api/business-pilot`) |
| `PILOT_BOOKING_URL` | Your calendar booking link (Cal.com / Google) | Pilot form confirmation |
| `GA4_MP_API_SECRET` | GA4 → Admin → Data streams → web stream → **Measurement Protocol API secrets** → Create | `whatsapp_conversation_started`, `reflection_completed` |
| `GA4_MP_SECRET` | Any long random string you generate | Header gate so only the bot can call `/api/ga4-mp` |
| `PAGESPEED_API_KEY` | Google Cloud Console → APIs → PageSpeed Insights API → Credentials | Performance baselines (local use only) |

- [x] All set. Share `GA4_MP_SECRET` with the MIR team through a password manager, not chat. *(Marked done 2026-11-04 - do not paste values into docs/chat.)*

### A3. Commit and deploy
- [x] Do **not** commit `*.bak` images (`public/*.bak`, `src/assets/*.bak`). Delete them or add `*.bak` to `.gitignore`. *(`.gitignore` includes `*.bak` as of 2026-11-04)*
- [x] Before committing, decide what to do with `public/mirror.html`, `public/join-mirror-demo.html`, `public/mirror-demo copy.html`. They are public and indexable today. Delete them, or ask WEB to add `noindex` headers. *(Decision 2026-11-04: keep as-is - still used in product; no delete / no noindex.)*
- [ ] Commit on a branch → Vercel Preview deploy → run block F against the preview URL → merge to `main`. *(Deferred 2026-11-04: ship after code review.)*

---

## B. Search and analytics accounts (OPS) - Day 0–2

### B1. Google Search Console
- [x] Confirm the **Domain property** `genmyo.ai` exists (covers apex + www). Give the developer **Full user** access. *(2026-11-03/04)*
- [ ] After deploy: **Sitemaps** → submit `https://www.genmyo.ai/sitemap.xml`. Remove any old apex sitemap. *(waits on A3)*
- [ ] **URL Inspection** → Request indexing for: `/`, `/how-it-works`, `/for-business`, `/emotional-check-in`, `/join`. *(waits on A3)*
- [x] **Baseline export** (do this *before* deploy if possible): Performance → last 3 months → Export → save as `guide/baselines/gsc-2026-11.csv` (queries, pages, countries). *(Marked done with block B 2026-11-04)*
- [x] Screenshots into `guide/baselines/`: Page indexing summary (38 indexed / 62 not), Generative AI features (171 impressions), Links report, Core Web Vitals. *(Marked done with block B 2026-11-04)*

### B2. Bing Webmaster Tools (feeds Bing, Copilot, ChatGPT search)
- [x] bing.com/webmasters → **Import from Google Search Console** (fastest; verifies automatically). *(Already live; Search Performance visible 2026-11-03)*
- [x] Submit the sitemap. Turn on **IndexNow** if offered. *(Marked done with block B 2026-11-04)*
- [x] Save a baseline screenshot of Search Performance. *(Marked done with block B 2026-11-04)*

### B3. Google Ads account (free, for Keyword Planner volumes)
- [x] ads.google.com → create an account → choose **Switch to Expert Mode** → **Create an account without a campaign**. No card needed if no campaign runs. *(Deferred earlier for payment; marked done with block B 2026-11-04 - confirm Keyword Planner if still blocked)*
- [ ] Tools → **Keyword Planner** → Get search volume for the audit's top-30 keywords. Run two locations: **India** and **Singapore**.
- [ ] Export to `guide/baselines/keyword-volumes-IN-SG.csv`. The audit's demand scores can then be replaced with real volumes.

### B4. PageSpeed baseline refresh
- [x] Pre-deploy lab baseline saved: `guide/baselines/psi-2026-11-03.csv`.
- [ ] After deploy, re-run PSI (mobile + desktop) for `/`, `/join`, `/for-business`, `/emotional-check-in`, `/how-it-works`. Save next to `psi-2026-11-03.csv` for before/after comparison. *(waits on A3)*

---

## C. GA4 configuration (OPS) - Day 1–3

GA4 → **Admin** for the `genmyo.ai` property.

- [ ] **Key events:** mark `whatsapp_conversation_started` as a key event. Keep `join_form_submit`. Add `business_pilot_submit`.
- [ ] **Custom dimensions** (Admin → Custom definitions → event scope):
  - `crisis_hold` (boolean; already sent by `/join`)
  - `cta_location`
  - `join_context`
- [ ] **Crisis filter:** in every conversion report or exploration, filter `crisis_hold = false`. Crisis-held sign-ups are a safety flow, not conversions.
- [ ] **Channel group "AI assistants"** (Admin → Channel groups → copy default → add channel **above Referral**). Source matches regex:
  `chatgpt\.com|openai\.com|perplexity\.ai|copilot\.microsoft\.com|copilot\.com|gemini\.google|bard\.google\.com|claude\.ai|anthropic\.com|deepseek\.com|poe\.com|edgeservices\.bing\.com`
- [ ] **Channel "Meta social"** in the same group: source matches `facebook|l\.facebook|m\.facebook|lm\.facebook|instagram|ig`.
- [ ] **Internal traffic:** Data streams → Configure tag settings → Define internal traffic (office/team IPs) → activate the filter.
- [ ] **Data retention:** Admin → Data retention → 14 months.
- [ ] **Funnel exploration** (P3-4): `join_page_view` → `join_form_start` → `join_beat` (each step) → `join_form_submit` → `whatsapp_conversation_started` → `reflection_completed`. Breakdown by session source/medium and landing page. Save as "GenMyo core funnel".
- [ ] Optional: Looker Studio dashboard from the same events for the weekly review.

---

## D. WhatsApp bot (Mirror) events (MIR) - Day 1–14

The website already stores the GA client ID when someone registers. The bot must send two events to the site's endpoint.

- [ ] On a registered lead's **first inbound WhatsApp message**, send:
  ```
  POST https://www.genmyo.ai/api/ga4-mp
  Header: x-genmyo-mp-secret: <GA4_MP_SECRET>
  Body:
  {
    "event_name": "whatsapp_conversation_started",
    "client_id": "<ga client id saved at registration>",
    "session_id": "<ga session id if saved>",
    "lead_id": "<internal id, not a phone number>",
    "minutes_to_reply": <minutes between form submit and first message>,
    "matched_on": "phone" | "refcode"
  }
  ```
- [ ] On the lead's **first completed reflection**, send the same with `"event_name": "reflection_completed"`.
- [ ] **Never send** message text, emotion labels, phone numbers, names, or email addresses.
- [ ] Send each event **once per lead** (store a sent-flag).
- [ ] **Test:** use a test number (not a real user) → register on `/join` → message the bot → GA4 **DebugView** shows the event within ~1 minute.
- [ ] The header name `x-genmyo-mp-secret` comes from `api/ga4-mp.ts`. Requests without it are rejected once `GA4_MP_SECRET` is set.

---

## E. Sign-offs and decisions (PRD / REV) - Day 1–10

- [ ] **Claims ledger:** PRD reviews every row in `guide/claims_ledger.md`, then signs and dates the bottom line. Any number without a source is removed, not kept.
- [ ] **Founder identity (D5):** PRD confirms in writing whether the Wikipedia "Rajit Punshi" article is the founder. Only after a yes may WEB add it to schema `sameAs`.
- [ ] **Messaging sentence (D2):** PRD reconfirms "We only message you when you initiate a session." This must match what the bot actually does.
- [ ] **Employer cohort (D3):** PRD confirms n ≥ 10 with small-cell suppression, and that the product enforces it.
- [ ] **Qualified reviewer (REV):** recruit a licensed psychologist or counsellor to review sensitive pages (burnout, AI journaling vs therapy, crisis copy). Agree name, credentials, photo, short bio, and a review frequency (e.g. every 6 months).
- [ ] **Author bylines:** decide the author name and bio for each guide (founder or team member), with a LinkedIn link.
- [ ] **Editorial policy:** PRD approves the policy text (how content is written, reviewed, sourced, and corrected) before WEB publishes `/editorial-policy`.
- [ ] **100 Conversations method:** PRD writes a short method note (who took part, dates, n = 108, how answers were coded, limits). It's needed for the `/research` hub.

---

## F. Post-deploy verification (OPS + WEB) - after each deploy

Run against production (or the preview URL first).

- [ ] `curl -sI https://genmyo.ai/` → **308** to www.
- [ ] `curl -sI https://www.genmyo.ai/nope-xyz` → **404**, `content-type: text/html`.
- [ ] `curl -sI https://www.genmyo.ai/crisis` and `/linktree` → `x-robots-tag: noindex`.
- [ ] `curl -s https://www.genmyo.ai/sitemap.xml | grep -c "<loc>"` → 63 (or the current page count).
- [ ] View source on 5 pages → one title, one description, one canonical, all `https://www.genmyo.ai/…`.
- [ ] Submit the B2B pilot form with test details → email arrives at hello@genmyo.ai → GA4 shows `business_pilot_submit`.
- [ ] Submit `/join` with a test number → GA4 DebugView shows `join_form_submit` with `crisis_hold=false`.
- [ ] Google **Rich Results Test** on `/`, `/faq`, one guide page → no errors.
- [ ] Re-run `validate_dist.py` after each local build (see the end of this file).

---

## G. Off-site listings and AI visibility (MKT) - Day 15–30

First, write **one standard description** (≈150 chars) and **one long description** (≈500 chars). Use it identically everywhere.
> Suggested short: *"GenMyo is guided reflection inside WhatsApp: short, question-led sessions that help you think clearly. Not therapy. No app download."*

- [ ] **Product Hunt** launch: tagline "Guided reflection inside WhatsApp", maker comment, founder story, 3–5 screenshots. Pick a Tuesday–Thursday.
- [ ] **AlternativeTo:** list GenMyo as an alternative to Rosebud, Stoic, Day One, Reflectly, Reflection.app.
- [ ] **There's An AI For That**, **Futurepedia**, **Toolify** (AI tool directories).
- [ ] **Crunchbase** company profile.
- [ ] **LinkedIn company page** (consistent description, link to www).
- [ ] **Google Business Profile** only if there is a real office address. Skip otherwise.
- [ ] **Target ≥ 8 live profiles.** Log each URL and date in `guide/ai_citation_log.md`.
- [ ] **Wikidata** item: only after ≥ 2 independent press/editorial sources exist (P7-4).

### Monthly AI-visibility re-run (MKT) - first one ~Day 30
- [ ] Run the 10 core prompts from audit §11.3 plus: "how to stop overthinking", "how to start journaling", "signs of burnout".
- [ ] Engines and modes:
  - ChatGPT (temporary chat, personalisation off)
  - Perplexity (logged out or incognito)
  - Google AI Overviews / AI Mode
  - Bing Copilot Search
  - Gemini
- [ ] Log per prompt: date, engine, GenMyo mentioned (Y/N), cited URL, competitors named, accuracy. File: `guide/ai_citation_log.md`.

---

## H. B2B (MKT / PRD) - Day 10–60

- [ ] **G2** and **Capterra** vendor profiles (free tier). Category: employee wellbeing / employee engagement.
- [ ] Ask 2–3 pilot customers for reviews once pilots finish (no incentives that break platform rules).
- [ ] **Gartner Peer Insights** profile when eligible.
- [ ] Founder LinkedIn posts: 2 per month on employee engagement / wellbeing measurement. Link to `/for-business`.
- [ ] Prepare a 1-page pilot one-pager PDF (scope, n ≥ 10 privacy rule, pricing approach, timeline).

---

## I. Digital PR (MKT / PRD) - Day 45–90

No paid links, no mass outreach.

- [ ] Pitch the 100 Conversations findings, with the published method note, to 10–15 relevant writers: Indian startup and HR press, wellbeing newsletters, and Singapore HR media. Use the audit §21.1 target list.
- [ ] Ask "best AI journaling apps" roundup authors to review GenMyo (offer access, not payment).
- [ ] Founder podcast and guest-post pitches: 2–3 per month.
- [ ] Track every mention (linked or not) in a simple sheet: date, outlet, URL, link Y/N.

---

## J. Ongoing cadence (OPS / MKT) - from Day 45

**Weekly (OPS, 30 min)**
- [ ] GSC: clicks, impressions, CTR, new "not indexed" reasons.
- [ ] GA4 funnel: join start → submit → WhatsApp started (crisis excluded). Is the AI-assistants channel showing traffic?
- [ ] Pilot form submissions vs pilot calls booked.

**Monthly (MKT + OPS, 2 h)**
- [ ] AI-visibility re-run (block G).
- [ ] Top 10 pages up/down vs last month. Check each changed page against an unchanged one (control).
- [ ] Choose next month's 2–4 content pieces from the plan's P5 list.

**Quarterly**
- [ ] Re-run the full SEO/GEO audit; compare against `guide/baselines/`.
- [ ] REV re-reviews sensitive pages; update "last reviewed" dates.
- [ ] PRD re-signs the claims ledger.

---

## Developer tasks (not manual, tracked here so nothing is lost)

These are code changes in the main plan. Hand them to the developer or ask Claude to do them.

- [ ] P1/P4-5: titles ≤ 60 chars (35 pages), descriptions 120–160 chars (27 pages), remove the doubled "GenMyo" (6 pages).
- [ ] P1-4: real per-page sitemap `lastmod` dates.
- [ ] P4-2: breadcrumbs point to real hub pages; remove the "Informational (Stuck)"-style labels.
- [ ] P1-6: use the existing `.webp` images.
- [ ] P4-1: hub pages `/guides`, `/self-reflection-questions`, `/alternatives`.
- [ ] P5: `/overthinking` (+ `/hi/overthinking`), `/how-to-start-journaling`, real `/whatsapp-journaling` (remove the 308), burnout, `/best-ai-journaling-apps`, `/journaling-alternatives`.
- [ ] P6: `/for-business` reframe and 6 sub-pages.
- [ ] P7-1: entity schema; P7-3 `/research` hub; `/editorial-policy` page (after E sign-off).
- [ ] P8-1: "Why we ask" helper text on `/join`.

**Local validation after each build:**
```
npm run build
py -3 -I "C:\Users\tusha\AppData\Local\Temp\claude\86fdff3137085883\6fcfe45c-6e37-4cbe-834b-09655aed9af9\scratchpad\validate_dist.py" "D:\GenMyo Projects\Genmyo"
```
(The scratchpad is temporary. Copy the script into `scripts/` if you want to keep it.)

---

## Sign-off log

| Block | Done by | Date | Notes |
|---|---|---|---|
| A. Vercel + deploy | | | A1+A2 done 2026-11-04. A3 commit/deploy still open |
| B. Accounts | | 2026-11-04 | Access/baselines mostly done. Still open: post-deploy sitemap+URL inspect (A3), Keyword Planner export, post-deploy PSI |
| C. GA4 | | | |
| D. Bot events | | | |
| E. Sign-offs | | | |
| F. Verification | | | |
| G. Listings | | | |
| H. B2B | | | |
| I. PR | | | |
