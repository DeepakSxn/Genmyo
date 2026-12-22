# SEO and GEO audit after the V2 revamp

Checked against the live source on 18 Dec 2026, and against `guide/ai_citation.md`, `guide/ai_implementation.md`, `guide/phase2-seo-geo.md`, `guide/GENMYO_SEO_GEO_IMPLEMENTATION_PLAN.md`, and `guide/claude-seo-geo.md`.

**SEO** here means what a search engine indexes: one title, one description, one canonical, a sitemap, and schema that matches the page. **GEO** means what an AI crawler can quote: a definition it can lift word for word, a direct answer near the top, and schema that points back to the same organisation.

Work **one phase at a time**. Do not start the next phase until the current phase’s checks are done. This file is the plan. Phase 1 is the first build.

## What still holds

- Prerender still writes real HTML per route. `scripts/prerender.js` strips the static title, description, and social tags from `index.html` before it saves each page, so production is not the empty shell the older audits described.
- Canonical host is `https://www.genmyo.ai` in `src/components/SEO.tsx`, the homepage `@graph`, and `robots.txt`.
- Homepage schema is still one `@graph`: Organization `#organization`, WebSite `#website`, Service `#mirror-project`. No `SoftwareApplication`. `sameAs` already lists LinkedIn, Instagram, and X.
- `robots.txt` allows GPTBot, ChatGPT-User, OAI-SearchBot, ClaudeBot, PerplexityBot, and Google-Extended.
- The build’s `llms.txt` writer already lists `/inner-wellness` and `/offerings`, and still omits `/crisis`, `/linktree`, and `/burnout`.
- `/faq`, `/philosophy`, `/join`, `/how-it-works`, `/emotional-check-in`, `/100-conversations`, and the guide pages still carry schema tied to `#organization` or `#website`.
- WhatsApp stays a bare link. Join still collects date of birth. No sign-in, checkout, or guide-booking form was added.

## What the revamp broke or never gave the new pages

1. **The sentence AI systems were told to quote is no longer on the homepage or the footer.** It survives in the FAQ body and in the generated `llms.txt`. The footer now says only “Happiness is our purpose. Inner Wellness is the journey. GenMyo is your guide.” The homepage definition exists in JSON-LD, not in the visible text. JSON-LD is a weaker quote than a sentence on the page.
2. **“In one sentence” ledes are gone.** A search of `src/pages` finds none. `/how-it-works` and `/philosophy` were the pages that carried them.
3. **The new marketing pages have a title and description, and no page schema.** `/inner-wellness`, `/offerings`, `/partners`, and `/for-good` pass `<SEO>` and nothing else. `/for-business` has an FAQ schema with no `@id` and no link back to `#website`.
4. **The safety line is no longer one sentence.** The citation line is “GenMyo is not therapy, not a diagnostic tool, and not a crisis service.” The new pages shorten it (“not therapy, a diagnosis or an emergency service”) or omit it.
5. **The committed `public/llms.txt` is the 3 Nov 2026 copy.** It omits `/inner-wellness` and `/offerings`. The build overwrites this in `dist/`, so production can be right while the file in the repo is wrong.
6. **Guide, blog, and cluster bodies were left alone, correctly.** This plan does not restyle them.

## Rules for every phase

- Do not change the register payload, crisis detection, or `getWhatsAppUrl()`.
- Do not add `SoftwareApplication` schema.
- Do not invent results, user counts, or clinical outcomes. The organisations chart stays labelled as fictional. For Good figures stay cited context or labelled aspirations.
- Do not rewrite guide, blog, quiz, stories, or cluster articles into the new visual system.
- Do not put names, email, phone, or reflection text into schema, URLs, or analytics.
- Keep `@id` values on `https://www.genmyo.ai/...`. Do not switch them back to the non-www host.
- The quotable definition, used wherever a phase says “the entity sentence”, is:

  > GenMyo is an inner wellness platform delivered entirely through WhatsApp. Its core experience, The Mirror Project by GenMyo, is a guided reflection - a few honest questions, asked slowly, that help you reconnect with yourself and see what's actually going on. Not therapy. Not another app. No advice.

- The safety line, used wherever a phase says “the boundary sentence”, is:

  > GenMyo is not therapy, not a diagnostic tool, and not a crisis service.

---

## Phase 1 — Put the definition back where a crawler can read it

The brand line stays. The entity sentence is added beside it, not instead of it.

- [ ] Footer (`src/components/Footer.tsx`): keep “Happiness is our purpose. Inner Wellness is the journey. GenMyo is your guide.” Add the entity sentence as its own paragraph so it is in the HTML of every page.
- [ ] Home (`src/pages/Index.tsx`): add the entity sentence in visible text under the hero, before the first section. Do not change the H1.
- [ ] Homepage `Organization.description` and `Service.description` use the entity sentence plus the boundary sentence, so the JSON-LD and the visible line match.
- [ ] Confirm the sentence is not duplicated three times in the hero. One visible line on the home page, one in the footer.

Exit check: a text search of the rendered home HTML finds “inner wellness platform delivered entirely through WhatsApp” in the body, not only inside a script tag.

---

## Phase 2 — One direct answer on each revamped page

Add a short answer under the H1. Do not restyle the page. Do not change the H1.

- [ ] `/how-it-works`: restore an “In one sentence” line that matches the two steps on the page. Add the boundary sentence next to the existing shorter safety line, and remove the shorter one so only one remains.
- [ ] `/philosophy`: restore the “In one sentence” line above the current intro. The question-shaped heading and AboutPage schema stay.
- [ ] `/inner-wellness`: under the H1, 25 to 50 words that define inner wellness as GenMyo uses it, then the boundary sentence.
- [ ] `/offerings`: under the H1, one sentence naming the four ways and saying membership is not a checkout. Boundary sentence once.
- [ ] `/for-business`: under the H1, one sentence a buyer can quote: private reflection on WhatsApp, employer sees aggregate participation only, not a person’s words. Boundary sentence once.
- [ ] `/partners`: under the H1, one sentence that these are categories of independent people, not named practitioner profiles, and sessions are optional and non-clinical.
- [ ] `/for-good`: under the H1, one sentence that the figures are cited context or aspirations, not GenMyo results. Boundary sentence once.
- [ ] `/join`: the boundary sentence is visible on the form view. The HowTo text stays a description of the steps, not a quote of anyone’s answers.

Exit check: each of those URLs has one answer paragraph in the first screen of copy, and a search for the boundary sentence hits that page once.

---

## Phase 3 — Connect the new pages to the existing schema graph

Each new schema uses `@id` on `https://www.genmyo.ai`, `isPartOf` pointing at `#website`, and `about` or `publisher` pointing at `#organization` or `#mirror-project`.

- [ ] `/inner-wellness`: `WebPage` schema. Description matches the new answer paragraph.
- [ ] `/offerings`: `WebPage` plus `FAQPage` for the questions already on the page. Schema text matches the visible answers. No `Offer` with a price, because there is no checkout.
- [ ] `/partners`: `WebPage`. Do not mark the role list as individual `Person` records.
- [ ] `/for-good`: `WebPage`. Do not put the calculator defaults or the WHO/ITU figures into schema as GenMyo results.
- [ ] `/for-business`: add `@id` `https://www.genmyo.ai/for-business#faqpage` and `isPartOf` to the FAQ schema that is already there. Add a `WebPage` node. Do not schema the fictional cohort chart.
- [ ] `/how-it-works`: HowTo steps stay the two steps printed on the page. `totalTime` stays `PT2M`.
- [ ] `/join`: HowTo steps match the visible sequence at a high level (details, then WhatsApp). Do not list gender, preferred name, or an age band.

Exit check: each of those pages passes one JSON-LD block through `<SEO jsonSchema>`, and every `@id` reference on the page resolves to a node that exists on the homepage graph.

---

## Phase 4 — Make the crawl files match the site

- [ ] Refresh `public/llms.txt` from the same structure `writeLlmsTxt` already builds, including `/inner-wellness` and `/offerings`, and excluding `/crisis`, `/linktree`, and `/burnout`.
- [ ] Set the “Last updated” line to the day this phase ships.
- [ ] Confirm `writeLlmsTxt` still runs after the public files are copied, so `dist/llms.txt` is the generated file, not the stale public copy.
- [ ] Confirm `stripTemplateSeoTags` still removes the static description and social tags from `index.html` on each prerendered route.
- [ ] Do not add `/organisations` to the sitemap. It remains a redirect to `/for-business`.
- [ ] `robots.txt` stays as it is unless a phase finds a bot that is blocked. None are.

Exit check: `public/llms.txt` and the prerender template list the same core URLs. A prerendered page has one description and one canonical.

---

## Phase 5 — One safety sentence, no new claims

Copy only. No new numbers.

- [ ] On the pages Phase 2 touched, the safety line is the boundary sentence and not a second, shorter variant.
- [ ] Home FAQ may keep “not therapy, a diagnosis or an emergency service” only if Phase 2’s home work did not already place the boundary sentence on that page. If both would show, keep the boundary sentence.
- [ ] Leave the organisations chart label (“fictional”, or the existing insufficient-data state) in place.
- [ ] Leave For Good citations and the “not a forecast” calculator label in place.
- [ ] Do not add user counts, outcome percentages, or “clinically proven” language anywhere in this pass.

Exit check: a search of the revamped page files finds the boundary sentence, and finds no new unsupported number.

---

## Phase 6 — Recheck the pages we did not restyle

Read only, then fix a broken schema link if one is found. Do not restyle.

- [ ] `/faq` FAQPage `@id` is `https://www.genmyo.ai/faq#faqpage` and `isPartOf` is `#website`. The visible “journaling app” denial is still in the HTML.
- [ ] `/philosophy` AboutPage still points at `#organization`. The question heading is still there.
- [ ] `/100-conversations` article schema still points at `#organization`.
- [ ] `/emotional-check-in` still has its own questions and does not also render `FAQSection`.
- [ ] One guide (`/overthinking`), one hub (`/guides`), and one cluster (`/feeling-stuck`) still render their own article schema and their own body.
- [ ] `/crisis` and `/linktree` are still noindex and still absent from the sitemap filter.

Exit check: those six URLs still show their current H1s, and the schema ids still use `www.genmyo.ai`.

---

## Phase 7 — Not in this pass

Recorded so they are not folded into Phases 1–6.

- [ ] Off-site profiles (Crunchbase, Product Hunt, AlternativeTo) and editing `sameAs` further. LinkedIn, Instagram, and X are already on the homepage graph.
- [ ] A live citation panel (ChatGPT, Perplexity, AI Overviews) and Search Console review.
- [ ] Hindi pages, new demand articles, or rewriting guides into the V2 look.
- [ ] Sign-in, My GenMyo, keyword prefill, payments, and a guide-booking endpoint.

---

## Order

| Phase | Ships | Does not ship |
|---|---|---|
| 1 | Entity sentence in the footer and on the home page | New schema, page rewrites |
| 2 | One answer paragraph and one boundary sentence on each revamped page | Schema graph, crawl files |
| 3 | WebPage and FAQ schema for the new pages | llms.txt, guide restyles |
| 4 | `llms.txt` and a check that prerender still strips duplicate head tags | New claims |
| 5 | One safety sentence, no new numbers | Off-site profiles |
| 6 | A read of the pages that were not restyled | Visual changes |
| 7 | Out of scope | — |
