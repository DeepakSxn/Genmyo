# P0 Decisions (written sign-off)

**Plan:** [`GENMYO_SEO_GEO_IMPLEMENTATION_PLAN.md`](./GENMYO_SEO_GEO_IMPLEMENTATION_PLAN.md)  
**Day 0:** 2026-11-03  
**Status:** Working decisions locked for implementation. PRD may override in writing.

| ID | Decision | Answer | Notes |
|---|---|---|---|
| **D1** | Canonical host | **`www.genmyo.ai`** | Recommended in plan; already serving. Apex must **308** → www (today live is **307**). |
| **D2** | WhatsApp messaging sentence (site-wide) | **"We only message you when you initiate a session."** | Matches FAQ / privacy. Homepage “Daily: Receive your prompt” is wrong and fixed in P2 (#24). Opt-in daily prompts are out of scope unless PRD revises this sentence. |
| **D3** | Employer reporting cohort | **n ≥ 10**; suppress any cell with n &lt; 10 | Working default from plan example. PRD can raise the bar later. |
| **D4** | Market priority | **India first, Singapore second** | Matches GSC evidence (§3, §7.0). |
| **D5** | Founder Wikipedia identity | **Same person as Wikipedia “Rajit Punshi” for bio copy - but do not add Wikipedia to schema `sameAs` until PRD explicitly confirms** | Avoid wrong-entity sameAs. LinkedIn / site Person schema only until confirmed. |
| **D6** | `/linktree` | **noindex, nofollow**; exclude from sitemap | Recommended (T-15). Thin social-bio duplicate. |
| **D7** | `/whatsapp-journaling` | **Build as a real indexable page; remove the 308** | P5-3. Do not leave as permanent redirect. |
| **D8** | Data / claims owner | **Product owner (Rajit Punshi)** signs every numeric claim | Claims ledger in P2 (`guide/claims_ledger.md`). |

## P0.2 Access (OPS - cannot complete from this session)

| Item | Status |
|---|---|
| GSC Owner + WEB as full user | Confirm manually |
| Bing Webmaster Tools verify + import GSC | Confirm manually |
| Google Ads (expert mode) for Keyword Planner IN/SG | Confirm manually |
| PageSpeed Insights API key as env (never commit) | Confirm manually |
| Vercel `GA4_MP_API_SECRET` present | Confirm manually |

## P0.3 Baseline (OPS + repo)

| Item | Status |
|---|---|
| GSC Performance CSV → `guide/baselines/` | OPS export needed |
| GSC indexing + Generative AI screenshots | OPS needed |
| AI-visibility baseline in `ai_citation_log.md` | Fill from audit §11.3 (next step) |
| PSI runs on key templates | Done - `guide/baselines/psi-2026-11-03.csv` (2026-11-03) |

## Unblocks

- **P1 entry:** D1 + D6 ✅  
- **P2 messaging:** D2 ✅  
- **P5-3:** D7 ✅  
- **P7 sameAs Wikipedia:** blocked on explicit D5 confirm  

## Progress log

| When | Item | Result |
|---|---|---|
| 2026-11-03 | P0.1 D1–D8 | Written in this file + plan checkboxes |
| 2026-11-03 | P0.3 AI baseline | Logged from audit §11.3 into `ai_citation_log.md` |
| 2026-11-03 | P1-1 code | `siteUrl` + src/public/index/scripts → `https://www.genmyo.ai`; sitemap apex count = 0 |
| 2026-11-03 | P1-1 Vercel 308 | Was blocked - fixed **2026-11-04**: live apex `308` → www |
| 2026-11-03 | P1-2 UTMs | Internal `utm_source=website` removed; `data-cta-location` kept; Linktree clean |
| 2026-11-03 | P1-2/D6 noindex | `/crisis` + `/linktree` meta + `X-Robots-Tag` in vercel.json |
| 2026-11-03 | P1-3 404 | Branded `NotFound` links; `dist/404.html` built; **live still plain-text until deploy** |
| 2026-11-03 | P1-4 sitemap | Build: 63 URLs, www-only, includes `/faq`+`/for-good`, excludes crisis/linktree; **8 distinct git lastmods** |
| 2026-11-03 | P1-5 context | `joinWithContext(slug)` + `resolveJoinContext` - no free-text in join URLs |
| 2026-11-03 | P1-7 headers | Permissions-Policy + CSP-Report-Only added (Referrer + nosniff already) |
| 2026-11-03 | P1-6 perf | og-image 1.17MB→34KB; logo/orb shrunk; fonts via head preconnect; asset cache headers. **React.lazy deferred** (SSR prerender risk) |
| 2026-11-03 | P2-1 claims | Full claims table fixed locally; ledger in `guide/claims_ledger.md` |
| 2026-11-03 | P2-2 alternatives | Rosebud + Stoic pages: 2026 titles, sourced pricing, disclosure, footnotes |
| 2026-11-03 | P2-3 E-E-A-T | **Blocked** - needs REV hire + `/editorial-policy` (CON/PRD) |
| 2026-11-03 | P3-1 WEB | `/api/ga4-mp` accepts `ga_client_id` / `ga_session_id` aliases; Mirror `ga4_mp.py` exists |
| 2026-11-03 | P3-1 MIR/OPS | **Blocked** - deploy Mirror overlay + set `GA4_MP_*` env; mark key event in GA4; `reflection_completed` not emitted yet |
| 2026-11-03 | P3-3 pilot | `/api/business-pilot` + form posts via Resend; `business_pilot_submit` on 200 only; optional `PILOT_BOOKING_URL` |  
