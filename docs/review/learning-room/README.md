# Learning room landing review

Direction A, approved by the user after the live audit and two screenshot proposals. These are local implementation captures, not a deployed preview. Photo and facilitator-profile placeholders deliberately remain.

## Before and after

| Desktop before | Desktop after |
| --- | --- |
| ![Live page before at 1440px](before-desktop.jpg) | ![Local implementation after at 1440px](after-desktop.jpg) |

| Mobile before | Mobile after |
| --- | --- |
| ![Live page before at 390px](before-mobile.jpg) | ![Local implementation after at 390px](after-mobile.jpg) |

| Admission steps before | Admission steps after |
| --- | --- |
| ![Wrapped mobile step numbers](before-mobile-steps.jpg) | ![Unwrapped mobile step numbers](after-mobile-steps.jpg) |

[Full desktop page](after-desktop-page.jpg) · [Full tablet page](after-tablet-page.jpg) · [Full mobile page](after-mobile-page.jpg) · [Full dark page](after-dark-page.jpg)

![Dark desktop hero](after-dark-desktop.jpg)

[Dark mobile hero](after-dark-mobile.jpg) · [Mobile menu](mobile-menu.jpg) · [Open reflection note with keyboard focus](reflection-open.jpg)

## Validation

- Lint, TypeScript and production build passed using the repository CI's placeholder environment values. All **99 tests** passed with two workers.
- [Six layout checks](layout-checks.json): 390, 768 and 1440px in light/dark, with no document overflow, hidden sections or broken loaded images. Initially pending footer logos were verified after scrolling into view, not classified as broken images.
- All nine module titles, FAQ questions and public destinations are covered by a server-rendered content-contract test. The page adds no form. No application was submitted.
- [Contrast observations](contrast.json): minimum **4.88:1 light** and **8.22:1 dark**, across the measured visible text. All content text is on solid surfaces, so an image-background estimate is unnecessary. The hidden controlled reflection prompt is excluded while closed. This is a measured text check, not a complete assistive-technology certification.
- [Keyboard observations](keyboard-checks.json): 42 sequential Tab stops, all visible with a 3px focus ring. The mobile dialog traps focus; Escape closes it and restores focus to its trigger. Curriculum/FAQ disclosures and the note respond to keyboard activation.
- Reduced-motion emulation sets note/header transitions to zero duration and leaves all sections visible. The reflection note is user-triggered, reversible, and uses a 640ms ease-out fold; no continuous animation or scroll reveal is mounted.
- Header hide-down/show-up observed at approximately 495px downward scroll and an upward wheel back to the top. Header remains available while focused.
- [Slow connection check](slow-connection.json): cache disabled, 400ms latency, 125,000 bytes/s download and 62,500 bytes/s upload. The local development page exposed all seven sections and nine modules, 20px hero body text, loaded fonts and no invisible sections while the document was interactive. This is not a production speed benchmark. A local production-server startup was blocked by automatic approval review without a detailed reason; the optimized production build itself passed.
- Final local console sample contained no errors. Viewport, media and network overrides were restored after verification. Physical iPhone/Safari, screen-reader behavior and 200% browser zoom were not tested in this pass.
- [After scan](after-scan.json): one accepted italic phrase, explicitly required by the brief. The source wiring check keeps all recorded links and IDs; `main-content` moved into the extracted component and remains present in the rendered page.

The source diff does not change portals, auth, applications, payments, database code, shared theme controls or shared global styles. A branch-specific `vercel.json` rule prevents automatic deployments of `codex/landing-learning-room`; this PR must remain unmerged and undeployed pending approval.

## Needed from the school

1. Consented real photos of learners, facilitators and practice sessions, with usage rights, captions and alt-text context.
2. Approved facilitator identities, roles, biographies, portraits and verified qualifications.
3. Confirmed upcoming cohort dates, availability and application deadline.
4. Confirmed fee, currency and inclusions.
5. Exact certificate wording, issuer and completion criteria; documentary evidence for any accreditation claim.

No people, testimonials, school statistics, dates, prices or qualifications have been fabricated. Existing course structured data is unchanged; its existing certificate-of-completion wording still needs confirmation.
