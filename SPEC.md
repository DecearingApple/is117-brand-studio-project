# Brand Studio decisions

This is the durable agreement between the learner and agent. Keep it concise and update it only with agreed choices or actual evidence. `Not chosen yet` is a valid status. Persona cards are hypotheses unless supported by real research.

[LEARNING.md](LEARNING.md) holds the short, reviewable record of learner explanations and help received. Keep the brand decisions and implementation evidence here; link rather than duplicate them.

## Current stage

- Stage: BRAND-001 kept; PR #2 merged into `main` on 2026-11-30.
- Current feature: `STORE-001` — two responsive storefront layouts and a safe demo checkout; see the section below.
- Status: BRAND-001 and the T-shirt Research page are published at [the MASSIV storefront](https://decearingapple.github.io/is117-brand-studio-project/) and [the Research page](https://decearingapple.github.io/is117-brand-studio-project/research.html). STORE-001 is committed and pushed on its feature branch; PR #8 is open for review.
- Next small step: ask the classmate to retest the clearer A/B layout distinction, then review the open feature PR. BRAND-002 remains an optional later feature.

## Product boundary

The product is the same white T-shirt throughout the comparison. The baseline offers a size selector and temporary demo bag. No real orders, payment, accounts, or persistence. Keep product facts stable between directions; do not add unsupported claims about materials, manufacturing, sustainability, fit, delivery, scarcity, reviews, or sales.

## Audience hypotheses

The primary need guides the page. Give the secondary card one contrasting need to check that same page; keep both cards brief.

| Tiny card                             | Primary audience                                                              | Secondary audience                                           |
| ------------------------------------- | ----------------------------------------------------------------------------- | ------------------------------------------------------------ |
| Person in a concrete situation        | Someone spending summer time outdoors in hot weather                          | Someone choosing a tee who prefers no printed design         |
| Goal or meaning they seek             | Seek a short-sleeve option they expect to feel ready for outdoor summer plans | Keep their look plain and undecorated                        |
| Concern before choosing               | May compare it with a cheaper option if the plain tee seems interchangeable   | Wants a simple, low-fuss choice without decorative noise     |
| What the page should help them decide | Whether a short-sleeve tee suits their outdoor summer occasion                | Whether the tee fits their everyday, no-graphic style        |
| Evidence or assumption                | Working brand hypothesis; not validated by customer research                  | Working brand hypothesis; not validated by customer research |

## Early brand brief

| Decision                                 | Agreement                                                                                                                 |
| ---------------------------------------- | ------------------------------------------------------------------------------------------------------------------------- |
| Brand name                               | MASSIV shirt                                                                                                              |
| One-sentence promise                     | A straightforward tee for summer days                                                                                     |
| Primary archetype: the brand's character | Everyperson — familiar, inclusive, community-minded                                                                       |
| Three voice traits                       | Inclusive, cool, plain                                                                                                    |
| One example line in this voice           | “Plain and ready for the warmest plan.”                                                                                   |
| Learner's predicted audience effect      | Learner predicts vibrant color will feel more enticing than the restrained modernist direction; not tested with visitors. |

## Visual decision

Compare two small hero previews before building the whole page. Hold the product, headline, supporting copy, and action identical. Use specific real design references and annotate visual choices, intended effect, and risk.

A simple original SVG wordmark is enough. Show small-size and one-color presentations; they may use the same asset when it works.

| Item                                              | Agreement or evidence                                                                                                                                                                                                                                                                                                       |
| ------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Shared headline / support / action                | “MASSIV shirt. A straightforward tee for warm days.” / “Choose a size.” / Add to demo bag                                                                                                                                                                                                                                   |
| Modernist preview, reference, and annotations     | [Paired preview](public/explorations/brand-001-directions.html); V&A, Christian Dell, _Dell-Lampe Type K_ (1929). Ordered hierarchy informed by its compact, task-oriented object and repeated components. Intended effect: calm, direct choice. Risk: may feel generic without audience/voice cues.                        |
| Postmodernist preview, reference, and annotations | [Paired preview](public/explorations/brand-001-directions.html); V&A, Martine Bedin, _Super_ lamp prototype for Memphis (1981). Offset blocks, mixed scale, and layering reference its repeated colored forms and playful object language. Intended effect: plainness as confident choice. Risk: may distract or feel busy. |
| Chosen direction and reason                       | Postmodernist. Learner says its vibrant colors feel more enticing; the modernist preview felt too plain and boring. This is a design hypothesis, not measured audience response.                                                                                                                                            |
| Applied live direction                            | Shared sunshine-yellow, cobalt, and coral tokens, serif display type, layered product framing, and matching guide specimens now connect the storefront and style guide.                                                                                                                                                     |
| Original SVG logo                                 | [public/assets/wordmark.svg](public/assets/wordmark.svg)                                                                                                                                                                                                                                                                    |
| Monochrome and small-size variants                | Wordmark reviewed at header and one-color render in the live guide                                                                                                                                                                                                                                                          |
| Logo review at actual use size                    | Confirmed in the storefront header and guide, retained at a readable small size                                                                                                                                                                                                                                             |
| Shared palette, typography, spacing, and assets   | Shared across [public/styles.css](public/styles.css), [public/index.html](public/index.html), and [public/styleguide.html](public/styleguide.html)                                                                                                                                                                          |

## Ethical persuasion

Choose two applications that help the visitor make a voluntary, informed decision. Record their real implementation and mechanism rather than a principle name alone. Required size selection or validation alone does not establish consistency. Do not invent social proof, scarcity, authority, or product facts.

| Principle   | Actual copy or interaction                                                           | Visitor benefit / factual support                                                                                               |
| ----------- | ------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------- |
| Reciprocity | “Style note: For a winter layer, a white tee contrasts clearly with a black jacket.” | Free, practical outfit guidance using the visitor's own clothes; a visual contrast suggestion, not a product-performance claim. |
| Unity       | “Planning a picnic with friends? A plain tee can be part of the plan.”               | Direct visitor invitation for a shared summer activity; avoids implying that other customers wear or recommend the shirt.       |

## BRAND-001 — first branded storefront and live style guide

**Scope:** turn the working neutral storefront into the chosen brand's first coherent page. Keep the existing size selector and demo bag usable. Do not add checkout or all future features.

Keep when:

- The learner has chosen the audience hypotheses, brief, visual direction, and logo; the page visibly expresses those choices.
- Two annotated hero directions compare modernist/postmodernist thinking with the same content and real source links.
- The selected SVG logo works at small size and in one color; the presentations may share one asset.
- The storefront and live style guide share CSS variables, typography, components, and assets; they do not drift into separate identities.
- Two ethical persuasion applications are visible and their claims are supportable.
- Prepared checks pass, the agent has reviewed the slice and discussed one actual check, and the learner has reported a browser impression plus keyboard/mobile observations.
- The issue, branch, commit, and PR explain this feature in the learner's repository; agreed decisions and actual evidence are saved here. The learner has approved keeping and merging the change, and the merge into `main` is verified. Publishing is a separate choice.

## Evidence

Write a short result and link only evidence that exists. A passing browser check is evidence for its assertions, not customer research or proof of full accessibility.

| Spec ID   | Files                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                | Issue / PR                                                                                                                                                      | Actual checks and observations                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| --------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| BRAND-001 | [public/index.html](public/index.html), [public/styles.css](public/styles.css), [public/styleguide.html](public/styleguide.html), [public/studio.html](public/studio.html), [public/assets/white-shirt.svg](public/assets/white-shirt.svg), [public/assets/wordmark.svg](public/assets/wordmark.svg), [public/explorations/brand-001-directions.html](public/explorations/brand-001-directions.html), [tests/browser/studio.spec.js](tests/browser/studio.spec.js), [dev-reload.mjs](dev-reload.mjs) | [Issue #1](https://github.com/DecearingApple/is117-brand-studio-project/issues/1); [PR #2](https://github.com/DecearingApple/is117-brand-studio-project/pull/2) | `npm.cmd run check` (2026-11-30) passed: Prettier, ESLint, HTML validation, Stylelint, 7 server tests, and 11 Chromium browser tests (including axe). First run could not start because Chromium was missing; `npm.cmd run setup:browser` installed it and the rerun passed. PR #2 GitHub Actions `check` passed; `pages-status` and `publish` were skipped, so no deployment occurred. The preview test asserts identical kicker, headline, support, action, and loaded shirt image, alongside different typography and a transparent shirt background. AI browser inspection found the directions side-by-side at 1280px and stacked at 390px, with images loaded and no horizontal overflow; the storefront, guide, and studio shared palette/type and had no overflow at 1280px and 375px. Learner's earlier observations: clean/professional impression, visible keyboard focus, readable at 400% zoom, sideways scrolling at 500%; later at about 375px: “Readable and no sideways scrolling.” Learner chose to keep and merge PR #2; GitHub confirms it merged into `main` on 2026-11-30 (merge commit `17b6ada`). The color effect is a design hypothesis, not visitor research. |

## Later

Selected next cycle: `BRAND-002` — a compact brand-story page for the MASSIV shirt identity.

### BRAND-002 — brand story page

**Scope:** add one simple story page explaining why the plain white T-shirt still has a clear point of view. Keep the same storefront style, voice, and visual direction. Do not add checkout or other product-system features.

| Spec ID   | Files                                                       | Issue / PR      | Actual checks and observations                                                                                                      |
| --------- | ----------------------------------------------------------- | --------------- | ----------------------------------------------------------------------------------------------------------------------------------- |
| BRAND-002 | Local untracked draft intentionally excluded from BRAND-001 | Not created yet | Learner chose to keep BRAND-002 separate until BRAND-001 is reviewed and kept. No separate issue, branch, or story-page review yet. |

## Review 1 — Research — T-shirt

**Status:** The Research page is published at [research.html](https://decearingapple.github.io/is117-brand-studio-project/research.html). [PR #5](https://github.com/DecearingApple/is117-brand-studio-project/pull/5) merged into `main`; [Issue #4](https://github.com/DecearingApple/is117-brand-studio-project/issues/4) remains open for follow-up on the classmate peer reviews.

- **Primary audience hypothesis:** a shopper choosing a plain short-sleeve tee for hot-weather outdoor plans. The learner's reason is that summer heat makes short sleeves relevant. This is not validated customer research.
- **Alternative audience and positioning hypothesis:** a shopper comparing value for an everyday basic. The learner chose this contrast after noticing Levi's temporary sale message; that page does not establish customer preferences or a MASSIV price.
- **Visual proposal:** the learner proposed photos of people wearing the tee outside to help a visitor judge wardrobe use. The learner said this came from their own audience reasoning. It does not establish fit or cooling performance.
- **Peer source check:** the learner reports that one classmate opened the Old Navy T-shirt page and suggested possible social/religious meanings and keeping cool as a need. The learner confirms the classmate also explained their understanding of the audience, but the exact wording was not provided. The learner approved the basic context “A short-sleeve tee avoids an extra layer on a hot day,” distinguishing it from an unverified product-specific cooling promise. This is one peer's interpretation, not customer or community research.
- **Learner page observation (2026-12-01):** the learner said the page communicates a “casual, everyday summer feel” and the outdoor focus makes it easy to imagine the plain white T-shirt being worn in public. This is the learner's impression, not audience testing.
- **Peer-review follow-up (2026-12-07):** three AI-assisted issues were opened with learner approval in the classmate’s T-shirt repository: [nsmadda11-alt/White-T-Shirt#2](https://github.com/nsmadda11-alt/White-T-Shirt/issues/2) (published URL returned 404), [nsmadda11-alt/White-T-Shirt#3](https://github.com/nsmadda11-alt/White-T-Shirt/issues/3) (storefront header markup), and [nsmadda11-alt/White-T-Shirt#4](https://github.com/nsmadda11-alt/White-T-Shirt/issues/4) (product naming). Replies and follow-up are pending. If the assignment requires separate portfolio-project reviews, that repository URL is not yet available. No customer interviews or preference tests have been performed. See [public/research.html](public/research.html) for the dated source notes and limits.
- **Checks and publication:** `npm.cmd run lint` passed; `npm.cmd test` passed (7 tests); `npm.cmd run test:e2e` passed (14 Chromium tests, including the Research page's source links, accessibility scan, and narrow-screen check); Prettier check passed for edited files. GitHub Actions `check` passed on PR #5 and on the `main` run; the first merge-triggered deployment failed while retrieving the uploaded Pages artifact, then manual workflow run [#10](https://github.com/DecearingApple/is117-brand-studio-project/actions/runs/47169516063) passed both `check` and `publish`. The published Research page was opened successfully. Local `npm.cmd run check` stopped at Prettier because 30 untouched baseline files were reported; no full-check pass is claimed for that local run.

## STORE-001 — Two layout routes and safe demo checkout

**Status:** The peer-suggested Version A price-and-size summary is implemented on `feature/store-001-demo-checkout`. [PR #8](https://github.com/DecearingApple/is117-brand-studio-project/pull/8) remains open; this update is not merged into `main`. A separate preview is live for [Version A](https://decearingapple.github.io/is117-brand-studio-project/store-001-review/?version=summer) and [Version B](https://decearingapple.github.io/is117-brand-studio-project/store-001-review/?version=everyday). The learner chose B after a classmate preferred its quick access to purchasing information. A peer retest of the updated layout is pending.

**Learner's layout decision:** Compare a story-led outdoor-summer presentation (Version A) with an everyday/product-first presentation (Version B). The learner chose B after a classmate preferred quick access to the fictional $28 price and sizes. This is one peer's observation, not a result from customer research. Both versions use the same fictional plain white shirt and product facts; Version B moves the full purchase panel before the image and story.

**Peer suggestion implemented:** A classmate requested that Version A show the price and demo sizes at a glance while retaining its outdoor-summer storytelling. Version A has a compact quick-facts strip before the product story; its full purchase panel remains after the story. In a later walkthrough, the classmate found product details easily but hesitated because the versions appeared similar. Version B now places the purchase details before the image and story, making the structural distinction more visible. Their feedback did not confirm an order reload; the changed layout still needs a peer retest.

**Retail-reference styling requested:** The learner asked for a product-page presentation inspired by the linked apparel retailers while keeping MASSIV's existing color scheme. The storefront now gives the shirt image and purchase details a clearer catalog-style hierarchy, with an explicit white-color indicator, visible demo sizes, and a prominent demo-bag action. Version A retains its outdoor story and quick facts; Version B remains product-details-first.

**Scope and safety:** Both routes offer size selection, quantity controls, a correct demo total, required checkout choices, and a clearly labeled fake order confirmation. A completed order stores only a reference, timestamp, fulfillment simulation, size/quantity selections, and total in this browser's `localStorage`; it requests no name, address, payment, or other personal details. Saved history can be reviewed and cleared after reload. Fictional delivery, return, and contact information is labeled as store help, not a real service.

**Evidence:** [Issue #7](https://github.com/DecearingApple/is117-brand-studio-project/issues/7); [PR #8](https://github.com/DecearingApple/is117-brand-studio-project/pull/8); [storefront markup](public/index.html); [store interactions](public/shop.js); [styles](public/styles.css); [browser checks](tests/browser/studio.spec.js). The [Build A/B record](https://decearingapple.github.io/is117-brand-studio-project/store-001-review/build.html) records the AI-assisted published-site order references and reload results, classmate feedback, learner's choice, and pending retest. The original source research and its limits remain at [public/research.html](public/research.html); no claim from that page is being presented as tested customer preference.
