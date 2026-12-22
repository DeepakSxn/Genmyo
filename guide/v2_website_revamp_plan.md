# GenMyo V2 website revamp — implementation plan

Source of the new look and information architecture: `guide/GenMyo_V2.html`.
Source of behaviour that must keep working: the current React app (`src/`, `api/`).

Work **one phase at a time**. Do not start the next phase until the current phase’s exit checks are done. This document is the plan only. Phase 1 is the first build.

The HTML file is a single-page preview (`noindex`, empty signup and WhatsApp config, nothing sent or saved). The live site is the Vite app. The revamp changes UI on the pages that match the preview, and reuses the logic those pages already have. It does not rebuild the product, and it does not delete routes the preview never mentions.

---

## Rules for every phase

- [ ] Change presentation. Keep the functions that already post, detect crisis, track, and prerender.
- [ ] Do not copy the HTML’s embedded base64 photographs or the QR library into the React app. The file is about 1.8 MB because of those blobs. Use existing site images, or add small new assets later. Photographs in the preview are illustrative, not customer or practitioner portraits.
- [ ] Do not replace `checkCrisisContent` (`src/lib/crisisDetection.ts`) with the shorter regex in the HTML.
- [ ] Do not put reflection text, names, email, or phone numbers into URLs or GA4.
- [ ] Do not turn the join success link back into a `?text=` prefill. `src/config/whatsapp.ts` is a bare `wa.me` link on purpose (Android and iPhone). Offering buttons may *look* like the preview’s WhatsApp sheet; they still call `getWhatsAppUrl()`.
- [ ] Do not invent clinical results, user counts, or pilot outcomes. The organisations chart is a fictional example and must stay labelled as one. GenMyo for Good figures in the HTML are cited context or labelled aspirations, not GenMyo results.
- [ ] Keep canonical URLs that already rank. New labels can point at old paths. Add a new path only when the preview has a page the site does not have.
- [ ] Guides, hubs, blog, cluster articles, reflection-question pages, quiz, stories, linktree, founders story, team, FAQ, privacy, terms, and crisis stay as their own pages. Their **body copy and page components are not rewritten** in this revamp. Shared chrome (nav, footer) will change around them. That is the only change they should see until a later, separate pass.
- [ ] After a phase that adds or renames a public route, update `scripts/prerender.js` (`routes`, and `ROUTE_SOURCES` when the page has its own source file) so the sitemap and `llms.txt` stay in step. Do not add `/crisis` or `/linktree` to the index. `/burnout` stays noindex until its existing review flag is cleared.

---

## What already exists, and what the preview is asking for

### Pages that are the same job — replace the UI, keep the route and the logic

| Preview (hash) | Live route | Live file | What to do |
|---|---|---|---|
| Home / landing | `/` | `src/pages/Index.tsx` | Replace the page layout and sections with the preview’s home. Keep `SEO`, `Layout`, and CTA clicks into `/join`. |
| Organisations | `/for-business` | `src/pages/ForBusiness.tsx` | Replace the page with the preview’s Organisations layout. **Keep** `BusinessPilotForm` and `POST /api/business-pilot`. Nav label becomes “Organisations”. URL stays `/for-business`. |
| Partners | `/partners` | `src/pages/Partners.tsx` | Replace the page UI. URL stays `/partners`. |
| GenMyo for Good | `/for-good` | `src/pages/ForGood.tsx` | Replace the page UI with the preview’s For Good page. URL stays `/for-good`. |
| How it works (a section inside Offerings) | `/how-it-works` | `src/pages/HowItWorks.tsx` | Restyle this page so it matches the preview’s “two small steps” section. Keep the URL. Also link to it from Offerings. Do not delete it. |
| Philosophy (creed on the home page, and again inside the story) | `/philosophy` | `src/pages/Philosophy.tsx` | Restyle to the preview’s creed. Keep the URL. Home and Organisations link here for the long version. |
| Questions block on the home page | `/faq` | `src/pages/FAQ.tsx` | Home gets the preview’s short FAQ. **Leave `/faq` in place** with its current answers. Do not fold the long FAQ away. |
| My First Moment | `/join` | `src/pages/Join.tsx` plus `src/components/JoinConversation.tsx` | New three-step visual shell. **Keep** `runRegistration` and everything it calls. Field rules are in Phase 5. |
| Story block inside Organisations | `/founders-story` | `src/pages/FoundersStory.tsx` | Organisations gets a short story block that links to `/founders-story`. **Do not rewrite** the founders page. |
| People strip inside Organisations | `/team` | `src/pages/Team.tsx` | Organisations gets a short people strip that links to `/team`. **Do not rewrite** the team page. |
| Resources block inside Offerings | `/guides`, `/blog`, `/100-conversations` | existing pages | Offerings links to these URLs. It does not absorb or restyle them. |

Optional aliases, added only when the new pages exist, as redirects (same pattern as `/register` → `/join`):

- [ ] `/organisations` → `/for-business`
- [ ] `/offerings` is a **new** page (below), not a redirect
- [ ] `/membership` → `/offerings#membership`
- [ ] `/resources` → `/offerings#resources` (the preview’s resources anchor, not a replacement for `/guides`)
- [ ] `/about` stays unused; the long story remains `/founders-story`
- [ ] `/employer-view` → `/for-business#employer`

### Pages the preview has that the site does not — add them

| Preview | New route | Notes |
|---|---|---|
| Inner Wellness | `/inner-wellness` | New marketing page. Do not replace `/philosophy` or the cluster articles (`/self-awareness`, `/inner-alignment`, and the rest). |
| Offerings (four ways, how it works, membership, resources) | `/offerings` | New marketing page. Membership is copy only. There is no checkout. |
| Sign in | — | **Not in the early phases.** The preview’s sign-in needs `signinEndpoint` and a WhatsApp magic link. Neither exists. Do not fake a logged-in state. |
| My GenMyo (Today, My Journey, Preferences) | — | **Not in the early phases.** The preview keeps that dashboard in memory, or in `localStorage` only in a separate dashboards mode. The live product still happens on WhatsApp. Building a member app is a later product decision, not part of restyling the marketing site. |

### Pages that are not in the preview — leave the page files alone

Do not delete, merge, or rewrite these. They stay in `src/AppRoutes.tsx`, the sitemap, and the footer’s resources list.

- [ ] Quiz: `/quiz`
- [ ] Stories: `/stories`
- [ ] Linktree: `/linktree` (already noindex)
- [ ] Founders story: `/founders-story`
- [ ] Team: `/team`
- [ ] FAQ page: `/faq`
- [ ] Privacy: `/privacy`
- [ ] Terms: `/terms`
- [ ] Crisis: `/crisis` (already noindex)
- [ ] Blog: `/blog`, `/blog/:slug`
- [ ] 100 Conversations: `/100-conversations`
- [ ] Hubs: `/guides`, `/self-reflection-questions`, `/alternatives`
- [ ] Demand guides: `/overthinking`, `/understand-your-emotions`, `/feeling-empty`, `/emotional-check-in-questions`, `/feeling-lost-in-life`, `/self-discovery`, `/burnout`, `/how-to-start-journaling`, `/whatsapp-journaling`
- [ ] Comparisons: `/alternatives/rosebud`, `/alternatives/stoic`
- [ ] Reflection questions: all `/reflection-questions/…` routes
- [ ] Cluster articles: `/emotional-check-in`, `/feeling-disconnected`, `/self-awareness`, `/inner-alignment`, `/quiet-wellness`, the feeling-stuck set, the guided-reflection set, the philosophy-essay set, and the AI-journaling set
- [ ] Redirects that already exist: `/guide`, `/ai-journaling`, `/reflection-prompt-generator`, `/register`, and the `*` not-found page

`src/pages/PromptGenerator.tsx`, `src/pages/Plan.tsx`, `src/pages/AIJournaling.tsx`, and `src/pages/WhatsAppJournaling.tsx` are not mounted in `AppRoutes.tsx` (WhatsApp journaling is served by `GuidePage`). Do not delete them in this revamp, and do not wire them up unless a phase explicitly says so.

---

## Logic to reuse, not rewrite

### Join and safety — owned by `src/pages/Join.tsx`

Keep these. The new join UI calls them. It does not reimplement them.

- [ ] `formSchema` and the existing required payload: name, email, date of birth, country, dial code, WhatsApp number, terms. Optional context.
- [ ] `runRegistration`: `POST /api/register` (Vercel rewrite to AWS), 409 already-registered, fallback to the second AWS URL, Google Form post, `POST /api/send-email`.
- [ ] High-severity branch: `checkCrisisContent` → `POST /api/register-crisis`, no WhatsApp success screen, `CrisisSupportScreen`.
- [ ] Analytics: `trackJoinPageView`, `trackJoinFormStart`, `trackJoinFormSubmit`, `trackJoinFormSubmitFallback`, `trackJoinBeat`, `trackWhatsappRedirect`, `getGaIds`, `getOrCreateLeadId`.
- [ ] Draft: `genmyo_join_draft` in `localStorage`.
- [ ] Quiz handoff: `readQuizCompletion`, `buildJoinContextFromQuiz`.
- [ ] Context slugs: `resolveJoinContext` in `src/lib/joinContext.ts`.
- [ ] Success state: bare WhatsApp URL plus the existing QR on desktop.
- [ ] `DateOfBirthPicker` (`dd/MM/yyyy`, the format Mirror already expects).

Field gap between the preview and the live API (do not “fix” this by dropping fields):

| Preview asks | Live API needs | Rule for Phase 5 |
|---|---|---|
| Full name | `firstName` (single name field today) | The visible “full name” still maps to the current name field. Do not add a second name column unless the register API is extended. |
| Preferred name | not in the payload | Do not send it as a new API field in this revamp. Optional later: append nothing, or keep it out. |
| Phone, country taken from the dial code | `country` and `countryCode` and national number | The UI can lead with the dial code. Still send `country`. Reuse `dialCodeForCountry` / `COUNTRY_CODES` in `Join.tsx`. |
| Email | email | Same. |
| Age band, block under 18 | date of birth, picker currently allows 13+ | Keep DOB. It is what Mirror is built for. Raising the year list so the youngest year is “current year minus 18” is allowed, because both the preview and the product say 18+. Do not replace DOB with an age band. |
| Gender, optional | not in the payload | Do not add it to the register body in this revamp. |
| No “what’s on your mind” step | `context`, and crisis detection reads it | Keep the optional note. High-severity text still blocks Mirror. Medium severity stays a non-blocking case until a separate product decision wires `CrisisSupportNudge`. |
| Terms | `termsAccepted` | Same checkbox, same schema. |

Known bugs to fix only while Phase 5 is touching this UI, not before:

- [x] `skipContext` in `JoinConversation.tsx` calls `revealNext(IDX.country)` and sends the person backward. Rebuilt stepper: Skip on the note advances to terms.
- [x] A high-severity submit currently calls both `/api/register-crisis` and `/api/send-email` with `crisis: true`, so the helpline email can send twice. `runRegistration` now stores the crisis registration only. `/api/register-crisis` still sends the email.
- [x] The non-crisis welcome email in `api/send-email.ts` interpolates name and notes without `escapeHtml`. The welcome and admin registration emails now escape those values. The email layout is unchanged.

### Business enquiries — owned by `src/components/BusinessPilotForm.tsx` and `api/business-pilot.ts`

- [ ] Keep the schema, work-email check, `POST /api/business-pilot`, and the rule that `business_pilot_submit` fires only after HTTP 200.
- [ ] Keep `business_form_start` on first interaction.
- [ ] The Organisations page is a new layout around this form. Do not replace the form with a `mailto:` and do not drop the server post. The preview’s “Discuss a paid pilot” mail link can sit beside the form, not instead of it.

### Analytics and handoff

- [ ] `src/lib/analytics.ts` stays the event layer. New buttons that go to `/join` use a normal `<Link to="/join">` (or `<a href="/join">`) so the existing click delegate still records `cta_whatsapp_click`. Set `data-cta-location` when the button is not in the nav.
- [ ] Do not add a new Measurement Protocol or a new GA property.
- [ ] `SEO` (`src/components/SEO.tsx`) stays the head manager. New pages pass title, description, and canonical. Do not duplicate tags in `index.html`.

### Build and SEO plumbing

- [ ] `src/AppRoutes.tsx` is the route list. Add `/inner-wellness` and `/offerings` only in the phase that builds them.
- [ ] `scripts/prerender.js` must list those routes in the same phase, or they will not be in the sitemap.
- [ ] `vercel.json` redirects stay. New aliases, if added, can be React `<Navigate>` or Vercel redirects. Prefer one place, not both, for each alias.

---

## Visual system the new pages follow

Taken from the preview’s stylesheet. The site already loads Cormorant Garamond and Inter (`src/index.css`). Phase 1 aligns tokens. It does not restyle every old page body.

- [ ] Page background paper `#faf8f5`. Cards that you type into sit on sand `#f4f0e7`. One ink panel per page (`#1c1a16` background, cream text, gold-light headings) for the closing call to action.
- [ ] Text: ink `#1c1a16`, body `#5c564c`, muted `#847362`. Gold `#c2a053`, clay `#b0703e` / `#c99368`.
- [ ] Labels are italic Cormorant, sentence case (the preview’s `.kicker`). Not small-caps tracked sans, except inside the dark Daily Reflection card, which keeps Poppins, `#222`, and gold `#d6b36b`.
- [ ] A section uses photographs **or** illustrations, not both.
- [ ] Primary button: gold pill, ink text. Secondary: transparent, hairline border.
- [ ] Type scale from the preview: hero title up to about 4.2rem, section titles up to about 2.75rem, both Cormorant 500.
- [ ] Focus ring: 3px ink outline. Honour `prefers-reduced-motion`.
- [ ] Measure: content about 1120px. Section rhythm is the preview’s large vertical gap, not a stack of bordered boxes.
- [ ] The four offerings have fixed tones: Mirror gold, Daily Reflections cream, Guided Practices clay, Human Connections ink. Use the same tones wherever those four appear (home, offerings, journey).

Guide pages, blog, and cluster articles keep their current article layout. Do not push the new “no boxes” rules into `GuidePage` or `ClusterArticle` in Phases 1–6.

---

## Phase 1 — Shared chrome and tokens

**Status: done.** Checked on the local site: header, footer, mobile menu, and the sticky bar. Home, join, and organisations were not restyled.

**Do this phase first. Do not restyle home, join, or organisations in the same change.**

Goal: the site wears the preview’s header, footer, and colour tokens, and every existing URL still renders.

### Tokens and type

- [x] Map the preview `:root` colours onto the existing CSS variables in `src/index.css` (`--background`, `--foreground`, `--gold`, sand, clay, ink) so Tailwind classes already used across the app shift together.
- [x] Confirm `index.html` still loads Cormorant Garamond and Inter. Add Poppins only if Phase 2 renders the morning-card sample. Do not add it until that card exists. Italic 500 was added to the existing Cormorant link so kickers can use it. Poppins was not added.
- [x] Add a small set of shared classes or components for the pieces every new page will use: kicker, primary button, quiet button, ink closing panel, page heading. Put them in something like `src/components/v2/` so guide pages do not have to import them. Files: `Kicker.tsx`, `V2Button.tsx`, `InkPanel.tsx`, `PageHeading.tsx`, plus the `.v2-*` classes in `src/index.css`.
- [x] Check contrast of gold text on paper and cream text on ink. The preview darkens chart gold to `#ad8a2f` when a mark must pass on a light card. Use that darker gold for small text and chart marks, not for the main button fill. Token: `--gold-mark`. The main button stays `#c2a053` with ink text.

### Header — `src/components/Navigation.tsx`

Replace the link list. Keep `data-site-nav` so analytics still treats the Join control as `nav`.

Desktop, in this order:

- [x] Logo → `/`
- [x] Home → `/`
- [x] Inner Wellness → `/inner-wellness` (route may 404 until Phase 3; until that phase ships, either hide this link or point it at `/philosophy` and switch it in Phase 3). **Preferred:** hide Inner Wellness and Offerings links until those routes exist, so Phase 1 does not ship dead links. Hidden, including in the footer.
- [x] Offerings → `/offerings` (same rule: hide until Phase 3). Hidden.
- [x] Organisations → `/for-business`
- [x] Partners → `/partners`
- [x] GenMyo for Good → `/for-good`
- [x] Sign in is **not** shown. There is no account system.
- [x] Primary button: “Begin my journey” → `/join`, `data-cta-location="nav"`. This replaces the current “Join” label. The destination stays `/join`.

Remove from the **top** bar only (the pages remain):

- [x] “For you” in-page anchor as a global nav item
- [x] “Take the quiz”
- [x] “Stories”
- [x] “How it works” as a top-level tab (it remains a page and a footer link)

Mobile:

- [x] Menu button shows the same links.
- [x] GenMyo for Good stays visible under the header on small screens, matching the preview, including when the rest of the tabs are inside the menu.
- [x] Sticky bottom bar on marketing pages: one “Begin my journey” button to `/join`. Do not show it on `/join`, `/crisis`, or `/for-good` (the preview hides the mobile CTA on For Good). On those three routes the header button stays visible so the action is not only inside the menu. The bar sits outside `[data-site-nav]`, with `data-cta-location="mobile_sticky"`.
- [x] Dark-hero nav behaviour (`data-dark-hero`) must be rechecked. The preview header is a light sticky bar on paper, not a transparent bar over a black hero. New marketing pages use the light bar. Existing dark heroes (home until Phase 2, guides, partners, how-it-works, for-business, for-good, linktree) still need readable nav **until those pages are restyled**. Phase 1 may keep `data-dark-hero` for routes that still have a dark top, and drop it per page in the phase that restyles that page. The attribute is still set on those routes. The bar is opaque paper, so link text stays ink. Heroes that used to slide under a transparent bar now use `--site-nav-h` (5rem, or 7rem below 1280px where the For Good row is showing).

### Footer — `src/components/Footer.tsx`

- [x] Brand line from the preview: “Happiness is our purpose. Inner Wellness is the journey. GenMyo is your guide.”
- [x] Link columns become: the new top-level pages, plus a Resources column that still lists the pages we are keeping (guides, blog, 100 Conversations, quiz, stories, how it works, FAQ, founders story, team, philosophy). Inner Wellness and Offerings are omitted until Phase 3 creates the routes.
- [x] Legal line: adults 18+, not therapy, not a diagnosis, not an emergency service, link to `/crisis`, `/privacy`, `/terms`.
- [x] Second legal line: free to begin; reply STOP or DELETE on WhatsApp; photography is illustrative.
- [x] Keep the social links that already exist (Instagram, X, LinkedIn). The preview’s footer text does not remove them.
- [x] Keep `hello@genmyo.ai`.

### Layout

- [x] `src/components/Layout.tsx`: new pages that include their own FAQ block should pass `showFAQ={false}` so the old `FAQSection` is not stacked under the preview’s questions. Existing guide pages can keep `showFAQ` as it is today. Check one guide and the home page before deciding the default. If the global FAQ section fights the new footer, turn it off for the restyled pages only, not for every guide. Default stays `true`. `GuidePage` and `HubPage` already pass `false`. Home passes `showFAQ={false}` from Phase 2, because it has its own six questions.

### Exit checks for Phase 1

- [x] Every current URL still loads. No route was removed. Confirmed in the browser: `/`, `/overthinking`, `/blog`, `/blog/the-conversation-after-the-workshop`, `/quiz`, `/privacy`, `/crisis`, `/join`.
- [x] “Begin my journey” in the header and the mobile bar opens `/join`, and GA still records the click on production hosts (or the pending-analytics log in dev). On localhost the click delegate wrote `cta_whatsapp_click` to `dataLayer`: header `button_location` `nav`, sticky bar `mobile_sticky`, text “Begin my journey”.
- [x] A guide page (`/overthinking`), a blog post, `/quiz`, `/privacy`, and `/crisis` still show their current content.
- [x] Keyboard focus is visible on the new header links and buttons. Focus rule in the stylesheet: 3px solid ink, 2px offset, on `:focus-visible` for header links, the menu button, the sticky bar, and footer links.
- [x] Mobile menu opens, closes on navigation, and does not sit under the sticky CTA. Menu layer is above the bar. The menu’s own button sits clear of the bar. Navigating away closes the menu.

---

## Phase 2 — Home

**Status: done.** Checked on the local site at desktop width and at 390px. `src/pages/FAQ.tsx` was not deleted. No new route, so `scripts/prerender.js` was left alone.

File: `src/pages/Index.tsx`. Replace the section markup. Keep the page’s `SEO` component and `Layout`.

Section order, matching the preview:

1. [x] Hero. Kicker: “Life, in all its moments.” Title: “Understand yourself. Transform how you live.” Lede: “For the things on your mind. And the possibilities ahead.” Buttons: “For individuals” scrolls to the For you section; “For organisations” goes to `/for-business`. Note: “No sign-up to try. It all continues on WhatsApp.” Two circular photographs. Do not use both a photo and an illustration in this section. Photographs are the existing illustrative portraits (`persona-aisha`, `persona-david`), alt “Illustrative portrait”.
2. [x] For you. Four lines: The Mirror at any hour; it becomes more personal with time (only with permission); a morning card and short practices; a real person when you choose. Buttons: “Begin my journey” → `/join`, and “See the four offerings” → `/offerings` once Phase 3 exists. Until then, the second button can scroll to the Your Moment section on the same page. The second button now goes to `/offerings` (Phase 3).
3. [x] Your Moment. Sand stage. The Mirror in the centre. Four discs around it: The Mirror, Daily Reflections, Guided Practices, Human Connections. Scripted chips only, copied from the preview’s `SITUATIONS`, `THREADS`, breath sample, card sample, and guide list. Nothing typed or tapped here is saved, sent to `/api/register`, or written into the join draft. Walked the overthinking thread to the last step. `localStorage` keys were unchanged. No register request in the component.
4. [x] “Not sure? Just do this.” One sentence and one button to `/join`. Clicked; the join conversation opened at `/join`.
5. [x] Human Connections. Photographs only. The three guide types from the preview (meditation, mindfulness, mentor), plus the line that sessions are optional, non-clinical, and paid separately. Buttons: `/partners`, and a control that opens the human sample in Your Moment. Same two portraits, labelled illustrative. Guide types are not presented as real profiles.
6. [x] Daily Reflections. One sample card (Week 1 copy from the preview). This block may use the dark Poppins card. The rest of the section is words, not more illustrations mixed into the card’s photograph area. The preview uses no photo in this section. Button opens WhatsApp via `getWhatsAppUrl()` (no prefill). A second button can scroll to the card sample inside Your Moment. Morning link is `https://wa.me/message/Y4GOKBIGBWUUM1`.
7. [x] Journey cycle. Five stages: Seeker, Aware, Practising, Growing, Contributing. “Where many people begin” and “What the journey works towards” stay aims, with the preview’s line that they are not promises and GenMyo is not therapy or medical care.
8. [x] Philosophy. Three creed lines, and a link to `/philosophy` for the long page.
9. [x] Short FAQ (the six questions in the preview). Link `/faq` and `/crisis` where the answers already point at support. Do not delete `src/pages/FAQ.tsx`. The “My GenMyo” answer does not link a sign-in route. It says to ask The Mirror on WhatsApp, and links `/faq`. `Layout` is `showFAQ={false}` so the old FAQ block is not repeated.
10. [x] One line for GenMyo for Good, linking to `/for-good`.
11. [x] Ink closing panel: “There is more within you than you realise.” Primary button → `/join`. Secondary button → `/offerings#membership` after Phase 3; until then, `/how-it-works` is an acceptable stand-in and should be swapped in Phase 3. Phase 3 changed the secondary button to “Explore membership” → `/offerings#membership`.

Home behaviour that must stay true:

- [x] The sampler never calls the register API and never writes `localStorage`. Confirmed: no `fetch` or `localStorage` in the home sampler, and storage keys were unchanged after a full chip walk.
- [x] Crisis detection is not required on chip taps, because the person cannot type free text in this sample. If a text field is added later, it must run `checkCrisisContent` and must not be submitted to Mirror. There is no text field.
- [x] Copy that says “The Mirror is AI” and “not therapy or crisis care” stays visible on the sample’s last step. Shown after “I'm not sure yet”.
- [x] Quiz and Stories are not deleted; they remain reachable from the footer.

Exit checks:

- [x] Home matches the section order above on a desktop width and on a narrow phone width (the preview stacks the hero, turns the four orbs into a row, and makes the journey steps a single column). At 390px the hero is one column, the stage is a 4-column grid, and the journey ring is hidden with the steps in one column. Home is no longer a dark hero, so `/` was removed from `data-dark-hero`.
- [x] Begin my journey from the hero area, the “just do this” row, and the closing panel all land on `/join`. Locations: `for_you`, `just_do_this`, `final_cta`. The just-do-this click opened the existing join conversation.
- [x] Reduced motion turns off the hero rise animation and the breath halo animation. With `prefers-reduced-motion: reduce`, both computed animation names were `none`.
- [x] The page still has one title and one description via `SEO`. Title: “AI Guided Reflection on WhatsApp - The Mirror Project by GenMyo”. Helmet supplies that title and one description. `index.html` still has its original static description tag, as it does on every route.

---

## Phase 3 — Inner Wellness, Offerings, and How it works

**Status: done.** Checked on the local site at desktop width and at 390px. `/guides` still opens the existing hub. No full production build; both new paths are in the `routes` array and `ROUTE_SOURCES` in `scripts/prerender.js`.

### New page: `/inner-wellness`

- [x] Add `src/pages/InnerWellness.tsx` and a route.
- [x] Add the route to `scripts/prerender.js` and `ROUTE_SOURCES`.
- [x] Content from the preview, in order: page head (“Understanding Inner Wellness”), editorial “Rethinking happiness” with one photograph, the five dimensions (Awareness, Equilibrium, Agency, Connection, Purpose) with the questions and the explicit line that this is not a clinical or scientifically validated diagnostic model, then the three steps from awareness to contribution, then an ink panel linking to `/offerings`, then a link to `/founders-story`. The photograph is the existing illustrative portrait, captioned as such.
- [x] Do not add scores, streaks, or a quiz result on this page.
- [x] Show the Inner Wellness item in the header now. Also in the footer Explore column and the mobile menu.

### New page: `/offerings`

- [x] Add `src/pages/Offerings.tsx`, route, prerender entry.
- [x] On-page links: The four ways, How it works, Membership, Resources.
- [x] Four doors, equal weight, tones as in the visual system. Each door: “Begin My Moment” scrolls to or opens the matching home sampler (link to `/#moment` with a query or hash the home page already understands). Second action: “or do this on WhatsApp” uses `getWhatsAppUrl()`, not a keyword prefill. Doors use `/?try=mirror|cards|practice|human#moment`. Home opens that sample. WhatsApp href is the bare `wa.me` link.
- [x] “Not sure? Just do this.” sends the person to `/#moment` on the home page. The button label is “Find my moment”.
- [x] How it works: two steps (My First Moment, then continue on WhatsApp). Link to `/how-it-works` so the old URL still has a job.
- [x] Membership: three depths, copy from the preview.
  - [x] Awareness — free to begin. Button → `/join`.
  - [x] Intentional Living — marked complimentary / recommended. Features the preview marks “coming soon” stay marked coming soon. Button → `/join`. No payment form.
  - [x] Growth & Contribution — “coming soon”. Button is mailto `hello@genmyo.ai`, not `/join`, and not a checkout.
  - [x] Notice under the plans: nothing renews automatically; human sessions are paid separately; these are not subscriptions on sale.
- [x] Resources: three tiles linking to the **existing** pages `/100-conversations`, `/blog`, `/guides`. FAQ accordion can repeat the preview’s short answers and must link `/crisis`, `/privacy`, `/terms`.
- [x] Closing panel: human support, link to `/partners` and to the home human sample. Human sample is `/?try=human#moment`.
- [x] Show Offerings in the header. Point the home page’s “See the four offerings” and closing secondary button here. Closing label is “Explore membership” → `/offerings#membership`.
- [x] Add redirects `/membership` → `/offerings#membership` and `/resources` → `/offerings#resources`. Client routes and `vercel.json`. Both landed on the matching section locally.

### Restyle `/how-it-works` only

- [x] Rebuild `src/pages/HowItWorks.tsx` visually to the two-step story (details, then WhatsApp), using illustrations rather than a second set of photographs if the page is illustration-led. Simple original drawings, no photographs. Removed from `data-dark-hero` because the page is now paper.
- [x] Keep the URL, the `SEO` entry, and any `data-cta-location="how_it_works"` links to `/join`. Title is now “How The Mirror Project Works”. The HowTo schema describes the two steps and no longer mentions a prefilled message.
- [x] Do not remove the page from the sitemap. Still in the prerender route list.

Exit checks:

- [x] `/inner-wellness` and `/offerings` render, have unique titles, and appear in a local prerender sitemap dry run (or the route list in `prerender.js` if a full build is too heavy to run). Titles: “Understanding Inner Wellness | GenMyo” and “Four ways to begin | GenMyo”. Both paths are in `routes` and `ROUTE_SOURCES`, and in the `llms.txt` core list.
- [x] No payment UI, no card form, no price that looks purchasable. No inputs on Offerings. Growth & Contribution is email only. “Complimentary” is a label, not a checkout price.
- [x] `/how-it-works` still resolves and still links to `/join` with `data-cta-location="how_it_works"`.
- [x] `/guides` is unchanged when opened directly. Same hub title and guide list. Shared chrome now includes Inner Wellness and Offerings.

---

## Phase 4 — Organisations, Partners, and GenMyo for Good

**Status: done.** Checked on the local site at desktop width and at 390px. No new public page, so `scripts/prerender.js` is unchanged. `/organisations` is a redirect, not a sitemap URL.

### `/for-business` becomes the Organisations page

File: `src/pages/ForBusiness.tsx`. Replace layout. Keep the pilot form.

- [x] Page head: “Human wellbeing at work.” Actions: jump to packages, and the existing pilot form (not a mailto in place of the form).
- [x] On-page links: For your people, Employer and employee, What employers see, Compared with an EAP, Design a programme, Packages, The GenMyo story.
- [x] Sections from the preview: editorial, six support tiles, employer/employee sides, the pledge that employers never see what an employee and The Mirror say, fictional cohort chart, comparison table, four human-role tiles, programme picker, three packages, paid-pilot block, FAQ accordion.
- [x] Cohort numbers, if shown, use the preview’s labelled fictional series or the numbers already on the page. Every chart caption says it is a fictional example, not a pilot result. Small-cohort suppression copy stays. Small cohort shows “Insufficient data.”
- [x] `BusinessPilotForm` stays on the page, wired as it is now (`/api/business-pilot`, work email, GA events after 200). Restyle the form so it sits in the sand panel. Do not duplicate a second submit path. “Discuss a programme” scrolls to `#pilot-form`.
- [x] Story block links to `/founders-story` and `/philosophy`. People strip links to `/team`. Do not paste a second full biography.
- [x] GenMyo for Good mention links to `/for-good`.
- [x] Header Organisations item already points here. Add `/organisations` as a redirect to `/for-business`. Client `Navigate` and a permanent `vercel.json` redirect. Local check: `/organisations` lands on `/for-business`.
- [x] Drop `data-dark-hero` for this route once the top of the page is paper, not a black hero. Also dropped for `/partners` and `/for-good`.

### `/partners`

File: `src/pages/Partners.tsx`.

- [x] Replace with the preview’s structure: editorial photo, five-role table (meditation guide, mindfulness guide, mentor, professional coach, specialist facilitator), then the three-way split of guides vs partner organisations vs employers, then “work with GenMyo” apply-by-email tiles, then a closing panel.
- [x] Roles are categories, not named practitioner profiles. The page says they are not therapy, diagnosis, or crisis care, and that sessions are paid separately.
- [x] “Explore human support” returns to the home sampler (`/?try=human#moment`), not a new booking API. There is no `guideRequestEndpoint` in the live app. Do not invent one.
- [x] Partner-programme tile can keep linking to `/partners` in-page or to the existing partnership copy. Do not delete `guide/for-partners.md`; it is notes, not a route.
- [x] Mailto applications use `hello@genmyo.ai`, as the preview does. Subjects: mindfulness guide, mentor, partnership programme.

### `/for-good`

File: `src/pages/ForGood.tsx`.

- [x] Replace with the preview’s For Good page: hero, opportunity, cited need-and-reach stats (WHO 2025, ITU 2026) with outbound links, ambition figures labelled as aspirations, theory of change, inclusion row, business-and-access section, illustrative calculator, evaluation framework, 108-reflections note linking to `/100-conversations`, investment thesis, SDG tiles marked as alignment not endorsement, trust FAQ, founder mailto.
- [x] The calculator is client-side arithmetic only. Labels say it is not a forecast, a price, or a commitment. Defaults: US$10,000 and 833 places. US$2,000,000 revenue updates to US$20,000 and 1,666 places.
- [x] Photographs on this page are illustrative. Do not caption them as beneficiaries. Inclusion audiences are words, not photos of beneficiaries.
- [x] No mobile sticky “Begin my journey” on this page (preview hides it). Confirmed at 390px: `.v2-mobile-cta` is absent. The header button stays.
- [x] Keep a path to `/for-business` (“Explore GenMyo for Work”).

Exit checks:

- [x] Submitting the pilot form still hits `/api/business-pilot` and does not fire `business_pilot_submit` on a failed response. Read the form path: a non-OK response throws before `business_pilot_submit`. The form was not submitted in the browser, so a live enquiry was not sent.
- [x] `/founders-story` and `/team` are unchanged when opened directly. H1s are still “The GenMyō Story” and “Founding Team & Advisory Network”, with the existing letter and bios.
- [x] Cohort and For Good numbers that are illustrative are visibly labelled on the page, not only in a comment.
- [x] `/partners`, `/for-business`, and `/for-good` each have one `SEO` title and a canonical path on the existing URL. Canonicals: `https://www.genmyo.ai/partners`, `/for-business`, `/for-good`. Titles: “Guides and partners | GenMyo”, “Human wellbeing at work | GenMyo”, “GenMyo for Good | GenMyo”.

---

## Phase 5 — Join: new shell, same registration

**Status: done.** Checked on the local site. The form was not submitted, so no live registration or email was sent. `npx tsc --noEmit` passed. `ageFloor.test.ts` and `crisisDetection.test.ts` passed.

Files: `src/pages/Join.tsx` (keep the data layer), `src/components/JoinConversation.tsx` (replace or heavily restyle the shell), `src/components/DateOfBirthPicker.tsx` (age floor only).

### What the person sees

Match the preview’s “My First Moment” frame: The Mirror, a progress bar, one step on screen, Back / Continue, about a minute.

Steps to show, mapped onto fields the API already accepts:

1. [x] Name. Copy can say “What should we call you?” The value still feeds `firstName`. Empty name shows “Name is required” and stays on step 1.
2. [x] WhatsApp number and email. Dial code first. Choosing a code still sets `country` via the existing country list. United States (+1) stays United States, not the first +1 row. National number stays digits-only in its own box.
3. [x] Date of birth, using `DateOfBirthPicker`. Short line: why we ask (generation-aware reflection, not ads). Youngest year is current year minus 18. On 17 Dec 2026 the list starts at 2008, and December of that year stops at the 17th.
4. [x] Optional “what’s on your mind”, because crisis detection and the quiz/context prefill depend on `context`. Chips from the current mood list may stay. Skip advances to terms.
5. [x] Terms checkbox, then submit. Button label can read “Begin my journey” on the last step.

Do not add gender. Do not add preferred name to the JSON body. Do not remove DOB.

### What stays wired

- [x] `runRegistration` is still the only submit function.
- [x] Validation still goes through `formSchema` (zod), not a second parallel validator that can disagree. The age check uses the same `isAdultDob` helper as the picker.
- [x] High-severity context still sets `crisisMode` and does not show the WhatsApp success view. The helpline screen has no “Open WhatsApp” button. Not posted live.
- [x] 409 still shows “already registered” and the bare WhatsApp link.
- [x] Primary failure still runs the existing fallbacks and records `join_form_submit_fallback`, not `join_form_submit`.
- [x] Draft restore still works for the fields the draft already stores. Name, country, number, email, and date came back after a reload.
- [x] `?context=` slugs and `?from=quiz` still prefill context. `/join?from=quiz` showed “Weather Profile: Clear Skies (steady) | Quiz completed | Life stage: Millennial”.
- [x] Success view stays: thank-you, “Open WhatsApp”, desktop QR, no prefilled message.
- [x] `trackJoinBeat` can use the new step ids. Do not rename `join_form_submit`. Beats are `name`, `reach`, `dob`, `context`, `terms`.

### Small fixes included here because this phase already edits these functions

- [x] Crisis email sends once.
- [x] Welcome and admin registration emails escape HTML.
- [x] The broken `â€"` sequences in `Join.tsx` become a normal dash or the word “and”. The HowTo step now uses a colon. The crisis note uses a hyphen.

### Leave alone

- [x] `api/register-crisis.ts` upstream URL and payload shape. Not edited.
- [x] `api/ga4-mp.ts`. Not edited.
- [x] Google Form field ids (`entry.…`). Not edited.
- [x] Quiz page logic. Not edited.

Exit checks:

- [x] A valid local submit still builds the same JSON keys the register API expects (`entry.1907368519`, email, WhatsApp, DOB, country, context payload, `lead_id`, `ga_client_id`, `ga_session_id`). Confirmed in `runRegistration`. Not posted to the live API.
- [x] Text that `crisisDetection.test.ts` treats as high severity shows the helpline screen and does not show “Open WhatsApp”. The branch still calls `finishCrisisRegistration()` and returns before the success view.
- [x] Under-18 dates cannot be chosen.
- [x] Quiz → join still prefills the note.
- [x] Existing vitest file `src/lib/crisisDetection.test.ts` still passes. Age-floor logic lives in `src/lib/ageFloor.ts` with `ageFloor.test.ts`. Detector tests were not rewritten.

---

## Phase 6 — Prove the pages we kept still work

**Start only after Phase 5.** No content rewrites. This phase is a pass over chrome collisions.

Status: done. Checked on the local site at desktop width and at 390px. No forms were submitted.

- [x] Open, on desktop and a narrow viewport: `/`, `/join`, `/for-business`, `/offerings`, `/inner-wellness`, `/partners`, `/for-good`, `/how-it-works`, `/philosophy`. Each has one current h1, the heading sits below the paper nav, and nothing overflows the viewport.
- [x] Open, and confirm the **article body is the current one**: `/overthinking` (“How to Stop Overthinking”), `/guides`, `/blog`, `/blog/the-conversation-after-the-workshop`, `/quiz`, `/stories`, `/founders-story` (“The GenMyō Story”), `/team`, `/faq`, `/privacy`, `/terms`, `/crisis`, `/100-conversations`, `/reflection-questions/feeling-stuck-at-work`, `/feeling-stuck`, `/emotional-check-in`, `/linktree`. Guide typography was not restyled.
- [x] Nav contrast on any kept page that still has a dark hero. `/overthinking`, `/guides`, and `/linktree` still set `data-dark-hero`. The bar stays paper; nav link contrast against it is 6.8:1.
- [x] Footer resources links all resolve. Guides, Blog, 100 Conversations, Quiz, Stories, How it works, FAQ, Founder's story, Team, and Philosophy each land on that page. Crisis, Privacy, and Terms do too.
- [x] `/register` and `/reflection-prompt-generator` still redirect to `/join`.
- [x] Sticky mobile CTA does not cover form fields on `/join` or the pilot form. The bar is absent on `/join` and `/for-good`. On `/for-business` at 390px, scrolling to the pilot form leaves the Continue button 154px above the bar on the tallest step reached. The form was not submitted.
- [x] Sitemap source list includes `/inner-wellness` and `/offerings` and still excludes `/crisis`, `/linktree`, and `/burnout`. `NOINDEX_ROUTES` in `scripts/prerender.js` is that set. `/organisations` is a redirect only and is not a sitemap URL.

Fix only layout bugs found in this pass (overlap, contrast, double FAQ). Do not restyle guide typography to match the new marketing pages.

Layout fix from this pass: `/faq` and `/emotional-check-in` each already contain their own questions, and the shared FAQ block was repeating under them. Both pages now pass `showFAQ={false}`. The page’s own questions stay.

---

## Phase 7 — Not in this revamp unless the product asks

Recorded so they are not quietly built in Phases 1–6.

Status: held. Checked after Phase 6. None of these were added. They stay out until the product asks for that item on its own.

- [x] Sign in with a WhatsApp magic link (`signinEndpoint`). No password UI “for later” that accepts a number and pretends it sent a link. No sign-in route and no `signinEndpoint`.
- [x] My GenMyo Today / My Journey / Preferences as a logged-in app. Saved moments, daily-card toggles, and photo upload in the preview are local-only. They need a real account model before they are real. The site has no member app. Home copy still says to ask The Mirror on WhatsApp.
- [x] Keyword prefill on WhatsApp (`MIRROR`, `PRACTICE`, `MORNING`, `GUIDES`). Blocked by the current bare-link decision in `src/config/whatsapp.ts`. `getWhatsAppUrl()` still ignores any text and returns the bare `wa.me` link.
- [x] Replacing DOB with an age band, or adding gender and preferred name to the register API. Join still collects date of birth. No gender or preferred-name field.
- [x] A live guide-booking endpoint. Partners still says there is no booking form. The pilot form’s optional call link is the existing enquiry follow-up, not a guide booking.
- [x] Payments or a real membership checkout. No checkout.
- [x] Rewriting guide, blog, or cluster pages into the new visual system. Those bodies were left as they were in Phase 6.

---

## Suggested build order

| Phase | Ships | Does not ship |
|---|---|---|
| 1 | Header, footer, tokens, mobile CTA | New pages, restyled home, join changes |
| 2 | New home | Inner Wellness, Offerings, organisations rewrite |
| 3 | `/inner-wellness`, `/offerings`, restyled `/how-it-works` | Business, partners, for-good, join |
| 4 | Organisations, partners, for-good | Join pipeline |
| 5 | Join shell on the current register pipeline | Sign in, My GenMyo |
| 6 | Regression pass on kept pages | New features |
| 7 | Out of scope | — |

When implementation starts, do Phase 1 only, then stop for a look at the chrome on a guide page and on `/join` before Phase 2.
