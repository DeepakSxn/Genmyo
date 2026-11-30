# GenMyo - Go-to-Market Plan

**Date:** 2026-11-03
**Companions:** [`genmyo_ga4_seo_geo_audit.md`](./genmyo_ga4_seo_geo_audit.md) (findings) · [`genmyo_implementation_plan.md`](./genmyo_implementation_plan.md) (technical execution)
**Sources:** GA4 data (2026-07-19 → 2026-10-14), `PRODUCT.md`, `guide/business-page.md`, `guide/for-partners.md`

> **Constraint:** the `/join` form is always the way in. Every link from every channel goes to `/join?utm_…` or `/quiz?utm_…`, never straight to WhatsApp (`wa.me`).

---

## 1. Where we stand

| | Now | Target |
|---|---|---|
| Visitors | ~160 users a month (478 over 90 days) | - |
| Sign-ups (`join_form_submit`) | ~150–190 a month at the October pace (inflated by test traffic) | **1,000 users in a month** (`PRODUCT.md`) |
| Best-converting sources | Direct / shared WhatsApp links (116 of 160 conversions), Facebook (20 from 54 sessions), Instagram (6 from 19) | |
| Weak sources | Google organic (18 from 267), LinkedIn and Wellfound (0) | |

**Reality check:** 1,000 sign-ups a month is roughly **6× today's pace**. If 10–15% of visitors sign up, that needs **7,000–10,000 well-matched visitors a month**, against ~160 today. SEO won't deliver that within a month. **Distribution has to come from people, communities and paid tests**, with SEO and GEO compounding underneath.

**Define "user" before starting.** Recommendation: report both form sign-ups and WhatsApp starts, and count the **WhatsApp conversation start** as the real user.

---

## 2. Positioning and first audience

- **Who first:** adults aged 22–35, early to mid career, feeling stuck, overwhelmed or "something's off". They won't download another app and aren't looking for therapy. This matches the strongest content: the feeling-stuck pages, career reflections, Sunday-night anxiety, decision-making.
- **One-line promise:** *"A 2-minute guided reflection, right inside WhatsApp. Free, private, no app."*
- **Why us over alternatives:** no app or streaks, lives where people already are, asks questions rather than giving advice, private by default.
- **Never say:** therapy, diagnosis, crisis support, or any promised outcome.
- **Markets:** not confirmed. Pick **one primary market** for the first 30 days (where the founders' network and WhatsApp use are strongest). Test a second only after Day 60.

---

## 3. Three motions, in priority order

| Motion | Goal | Share of effort |
|---|---|---|
| **A. Consumer (B2C)** | 1,000 users; WhatsApp start is the north-star metric | ~70% |
| **B. Partners (Guides, coaches, therapists, communities)** | Distribution: each partner shares GenMyo with their audience | ~20% |
| **C. Business (B2B pilots)** | 2–3 HR pilots for proof and later revenue | ~10% |

---

## 4. Consumer channels

Every link goes to `/join?utm_…` or `/quiz?utm_…`.

| # | Channel | Why | How | 30-day KPI |
|---|---|---|---|---|
| 1 | **WhatsApp referral loop** | Shared WhatsApp traffic already converts best | After the first completed reflection, the Mirror bot offers "Know someone who'd find this useful?" with a personal `/join` link (`utm_source=whatsapp&utm_medium=referral&ref=<lead_id>`). Also a WhatsApp Status kit for users and the team. | 25–30% of new sign-ups from referrals |
| 2 | **Founder and team networks** | Fastest to start, builds trust | 50–100 personal messages per person each week; posts on founders' LinkedIn; alumni and community WhatsApp groups (always with permission) | 150–250 sign-ups |
| 3 | **Community partnerships** | Borrows trust from existing groups | College societies, early-career communities, startup and remote-work groups, coaching circles. Offer a hosted "10-minute group reflection" session that ends with the quiz or `/join` and a partner-specific UTM. | 10 partners × 20–40 sign-ups each |
| 4 | **Micro-creators (Instagram, LinkedIn)** | Instagram already converts | 10–20 creators in mindfulness, career and journaling, 5k–50k followers; they try it honestly, then post a story or reel linking to `/quiz` | 100–200 sign-ups |
| 5 | **Paid Meta test** (Facebook + Instagram) | Facebook converts best per session in GA4 | Small budget split across 3 creative angles ("stuck", "overwhelmed", "no app"), sending people to `/quiz` → `/join`. Meta restricts health-related ads: no copy implying the viewer has a condition (avoid "Are you anxious?"). | Cost per WhatsApp start; scale whichever angle wins |
| 6 | **SEO and GEO** (see audit and implementation plan) | Builds over time, slow | Fix plumbing, index the content, publish citable research | Search Console impressions trending up; AI citations logged |
| 7 | **Product Hunt and AI-tool directories** | One-off spike plus GEO backlinks | Launch in week 3–4 once the referral loop is live | 100–300 visits, backlinks |

### UTM conventions

| Channel | `utm_source` | `utm_medium` | `utm_campaign` |
|---|---|---|---|
| WhatsApp referral | `whatsapp` | `referral` | `mirror_referral` |
| WhatsApp status / broadcast | `whatsapp` | `social` | `<campaign>` |
| Founder outreach | `founder` | `direct_message` | `<founder_name>` |
| Community partner | `community` | `partner` | `<community_name>` |
| Creator | `instagram` / `linkedin` | `creator` | `<creator_handle>` |
| Meta ads | `facebook` / `instagram` | `paid_social` | `<angle>` |
| Guide / coach partner | `partner` | `referral` | `<partner_name>` |
| B2B outreach | `linkedin` | `outreach` | `b2b_pilot` |
| Product Hunt | `producthunt` | `referral` | `launch` |

---

## 5. Partners and business

### Partners (`/partners`)
- Recruit 10–20 Guides and coaches.
- Give each a co-branded link (`utm_source=partner&utm_campaign=<name>`) and a short "share with your clients" message.
- Partners grow both distribution and the Human Layer.

### Business (`/for-business`)
- **Goal:** booked pilot calls, not consumer sign-ups.
- **Target:** HR and People leads at 50–500-person firms with distributed teams, through founder outreach on LinkedIn.
- **Offer:** free 30-day pilot with an anonymous aggregate wellbeing report.
- **Measurement:** business enquiries are their own key event, kept separate from the consumer funnel.
- **Differentiation** (from `business-page.md`): WhatsApp delivery alone isn't unique (Thryve, WellHR). Lead with reflection ("story, not mood") and the human mentors.

---

## 6. The form as the conversion engine

- **Entry points:** all traffic goes through the quiz or `/join`. The quiz is the softer entry for cold traffic, and its answers already carry over into the form.
- **Fix the drop-off:** use the GA4 form funnel (implementation plan, Phase 2) to fix the step where most people leave.
- **Reduce friction inside the form:**
  - make "why we ask" visible for date of birth and country
  - keep privacy reassurance next to the form
  - show "what happens next" (QR code or button → say hello)
- **Close the loop:** the first completed reflection in WhatsApp triggers the referral prompt (channel 1).

```
Channel (UTM) → /quiz (optional) → /join form → submit → WhatsApp (button / QR)
   → conversation started → first reflection → referral prompt → new /join link
```

---

## 7. 30 / 60 / 90 days

| Window | Focus | Exit criteria |
|---|---|---|
| **Days 1–14** | Ship the measurement fixes (Phases 0–2 of the implementation plan); build the referral link into the Mirror bot; UTM-tag every link; founder and team outreach; sign up the first 5 community partners; brief creators | Handoff rate (form submit → WhatsApp start) is visible; 250+ sign-ups |
| **Days 15–30** | Community sessions; creator posts go live; small Meta test; Product Hunt launch; fix the worst form step | 1,000 sign-ups (stretch); the 2 channels with the lowest cost per WhatsApp start identified |
| **Days 31–60** | Put most effort into those 2 channels; publish 4 research-led posts; book 3–5 B2B pilot calls | Referrals ≥ 25% of sign-ups; 7-day return rate measured |
| **Days 61–90** | Retention (7- and 30-day reflections), 2 B2B pilots running, second market test, SEO/GEO starting to show | A repeatable channel mix with known cost per active user |

---

## 8. Weekly scorecard

| Metric | Source |
|---|---|
| Sign-ups (`join_form_submit`) | GA4 |
| **WhatsApp starts** (north star) | GA4 via Measurement Protocol |
| Handoff rate (starts ÷ sign-ups) | GA4 |
| First reflection completed | GA4 / Mirror |
| 7-day and 30-day return | Mirror backend |
| Sign-ups and starts by channel / UTM | GA4 |
| Cost per WhatsApp start (paid) | Meta + GA4 |
| Referral share; invites per active user | GA4 (`utm_medium=referral`, `ref`) |
| B2B: pilot calls booked, pilots started | CRM / inbox |

---

## 9. Guardrails

- Make no clinical claims and never position GenMyo as therapy or crisis support. The crisis route stays as it is.
- WhatsApp messages only to people who opted in through the form; no cold messaging of individuals on WhatsApp.
- Don't invent testimonials or user numbers; use only real quotes, with consent.
- Never optimise engagement at the expense of the safety boundary.
- Never put reflection content or personal data into analytics or UTM parameters (`ref` is an opaque `lead_id` only).

---

## 10. Decisions needed before Day 1

- [ ] What counts as a "user" for the 1,000 target (form sign-up vs WhatsApp start)
- [ ] Primary market for the first 30 days
- [ ] Paid test budget (even a small one)
- [ ] Can the Mirror team build the referral prompt within 2 weeks?
- [ ] Owner for community and creator partnerships
