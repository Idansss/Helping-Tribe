# Public landing page: the learning room

The user selected direction A after reviewing the live-page audit and two screenshot proposals. This direction replaces the public homepage only. The portal, account, application, authentication, payment and database implementations remain outside scope.

Product: nine-week counselling and positive psychology learning, introduced through people.
Character: warm, grounded, attentive.
World: a real learning room, with a consented practice photograph leading the page.
Signature moment: an intentional, reversible practice-note opening in the reflection section.
Signature detail: useful session captions connect approved school photographs with what learners practise.

## Implementation

`app/page.tsx` renders `LearningRoomLanding` and the existing course structured data. The new stylesheet uses only homepage/menu classes; global tokens, font loading and shared components are unchanged. The original landing components remain intact because `PublicHome` also uses some of them.

The homepage no longer mounts `LandingMotion` or the floating platform/journey illustrations. Sections are visible by default. Learn / Practise / Reflect / Connect appears once. The native curriculum/FAQ disclosures retain their content in server HTML, with styled SVG disclosure controls. The mobile menu uses the existing accessible dialog component. The header retains hide-down/show-up behavior through the unchanged shared `ScrollHeader`.

The original logo, DM Sans and italic Literata are retained. The homepage has its own readable text sizing, independent of the compact portal root scale. Body text is generally 18–20px, with 14px or larger captions; the small brand byline is 12px. Primary text on solid surfaces replaces faint text over scenery. No generated or stock people are used.

Photo and facilitator placeholders remain explicitly labelled at the user's request. Existing approved faculty/cohort configuration is read without changing its values. No invented fees, dates, testimonials, credentials or statistics are added.

## Deployment hold

`vercel.json` disables automatic Git deployment for **only** `codex/landing-learning-room`. Other branches retain their previous behavior. This is necessary because pushing a review branch normally triggers previews in both connected Vercel projects. Do not manually deploy, enable this branch, merge this PR or push to master until the user approves.

Reference: [Vercel branch-specific deployment configuration](https://vercel.com/docs/project-configuration/git-configuration#git.deploymentenabled).

## School content still needed

- Real photographs of learners, facilitators and practice sessions; publication consent, photographer usage rights, accurate captions and accessible descriptions.
- Approved facilitator names, roles, biographies, portraits and verified qualifications.
- Confirmed upcoming cohort dates, availability and deadline.
- Confirmed price, currency and what the fee includes.
- Exact certificate wording, issuer and eligibility criteria; documentary evidence for any accreditation claim.

The existing course structured-data helper is retained unchanged, including its existing certificate-of-completion field. That pre-existing wording still requires school confirmation; this UI work adds no new certificate/accreditation claim.

## Scan and wiring notes

The after scan has one accepted `accent-word` hit: the explicitly requested italic serif phrase “With care.” The repeating eyebrow labels, decorative action arrows, floating chips, sprout card, orbit and duplicated learning diagram are not rendered by this homepage.

The baseline wiring targets were expanded to include the extracted landing components without deleting any recorded baseline items. This resolves a file-move false positive for `main-content`; the landmark still exists in the rendered document. Content-contract tests independently check the actual new server-rendered component, its nine modules, FAQs, routes, anchors, placeholders and single learning rhythm. Existing legacy handlers remaining in the source record are not evidence that the removed illustration controls are still rendered.

No `ss-*` executable was available. The supplied rules, scoped source scan, direct browser measurements, rendered screenshots, keyboard checks and project validation commands form the review gate instead; no numerical design score is invented.

Validation results and before/after screenshots are recorded in the PR review material.
