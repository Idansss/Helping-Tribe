# Helping Tribe Academy Design System

## Product posture

Helping Tribe Academy is a calm, high-trust learning environment for counselling and positive psychology. The interface should feel grounded, humane, contemporary, and quietly premium. It must never feel clinical, gamified, or visually noisy.

## Memorable idea

Care is a practice: knowledge, reflection, application, and connection form one continuous learning loop.

## Visual direction

- Editorial typography paired with precise product UI.
- Warm cream canvases and forest surfaces extend the scenic dawn/twilight identity.
- Forest is the primary action and guidance colour; lime highlights primary actions in dark mode. Plum distinguishes reflection and practice.
- Depth is created with layering, light, translucency, and restrained perspective. Do not apply shadows or rounded cards to every surface.

## Typography

- Display: Literata for public and account editorial headings; DM Sans for operational headings.
- Body and UI: DM Sans, weights 400-700.
- Display tracking: -0.02em to -0.04em at large sizes.
- Body copy: 16-18px with 1.65-1.75 line height on marketing pages.
- Eyebrows: 12px, weight 700, 0.16em tracking, uppercase.

## Colour

Public light: warm paper #f8f6ef, panel #fffdf7, ink #263f31, muted forest #596b56, line #d8ded0, forest action #2e513b and lime #e2edbb. Public dark: paper #102219, panel #1a2e23, ink #eff0df, secondary #b3bfab and line #334b39. Operational pages retain their semantic forest/sage/plum palette described below. Inputs, popovers and browser surfaces use semantic tokens in both themes.

## Layout and spacing

- Base unit: 4px.
- Section spacing: `clamp(4rem, 9vw, 7.5rem)`.
- Page gutter: `clamp(1rem, 3vw, 2rem)`.
- Maximum marketing width: 1280px.
- Use asymmetric 5/7 or 4/8 editorial grids before equal columns.
- Radius scale: 8px controls, 16px panels, 24-48px immersive surfaces, full pills only for compact actions and status.

## Motion

Motion explains hierarchy, preserves spatial continuity, confirms interaction, or prevents a state change from feeling abrupt. If it does none of those things, remove it.

- Fast feedback: 120-160ms.
- Standard UI change: 180-220ms.
- Panel transition: 240-300ms.
- Page or large reveal: 360-700ms.
- Enter/exit easing: `cubic-bezier(.16, 1, .3, 1)`.
- Movement/morph easing: `cubic-bezier(.65, 0, .35, 1)`.
- Use CSS transforms and opacity for predetermined animation.
- Use springs only for pointer, drag, or other interruptible interactions.
- Never stagger more than five items. Keep stagger gaps between 40ms and 80ms.
- Never animate high-frequency navigation in a way that delays the user.
- `prefers-reduced-motion: reduce` must remove continuous motion, perspective tracking, and transition travel while keeping every state legible.

## Depth and 3D

- Perspective is reserved for the learning-loop hero and occasional product demonstrations.
- Maximum public-hero pointer tilt: 4 degrees on X, 7 degrees on Y.
- Separate foreground, content, and atmosphere with modest `translateZ` values rather than extreme rotation.
- Lighting follows the pointer only on fine-pointer devices.
- Do not use WebGL for decorative scenes that CSS can render more efficiently.

## Interaction details

- Buttons visibly depress on press by no more than 2%.
- Hover lift is capped at 5px and only used for genuinely interactive panels.
- Focus rings remain visible and use the semantic ring token.
- Touch targets are at least 44px.
- Cards are not clickable unless the whole card has an obvious destination or action.

## References

- Existing Helping Tribe identity and live product.
- Emil Kowalski's design-engineering guidance: purposeful motion, fast ease-out entrances, CSS for predictable animation, and springs for interruptible interaction.

## Decision log

| Date | Decision | Rationale |
| --- | --- | --- |
| 2026-07-28 | Preserve teal, plum, gold, navy, and warm canvas | Retains brand recognition while improving contrast and system consistency. |
| 2026-07-28 | Use editorial/product hybrid layout | The school needs warmth and authority without feeling like a generic education template. |
| 2026-07-28 | Add reveal choreography and pointer-responsive hero depth | Extends polish beyond the hero while keeping motion purposeful and accessible. |


## Portal dashboard system — December 2026

The learner, mentor and admin areas use a forest/sage system in `app/portal.css`, extended across the public website and account/application journey through `app/experience.css`. User-approved references 04 (Plenum) and 05 (Yarrow) informed the asymmetric card composition, compact labelled rail, focused context panel and calendar column. No reference code or artwork was reused.

Portal palette: canvas #f0f3eb, panel #fdfefb, ink #253e30, forest #284e3a, lime #deedb9, sage #e6ecdc, reflection/practice plum #eee9f3. Dark mode uses #15201a canvas and #1d2c23 panels. DM Sans is used throughout the portal; headings 28–35px, primary card titles 15–23px. Original paper-leaf SVG expresses learning and connection.

Use the shared DashboardKit components, role route configuration and genuine Supabase data. Motion is limited to 320ms entrances, the navigation indicator, progress and numbers, short contextual-panel transitions and pointer highlights. Honor reduced motion. No idle loops, fabricated charts or unearned completion claims. Navigation arrows are Lucide SVGs; dropdowns use Radix; scrollbars and focus states follow the portal palette with forced-colors support.

## Full experience refinement

Desktop uses an 80% root type scale and proportional rem dimensions so normal browser zoom has the compact density selected by the user. Responsive thresholds follow that scale. Narrow phone layouts restore a 100% root scale for readable forms and touch controls. Do not use CSS zoom or a transform on the document; retain browser zoom, text scaling and normal layout flow.

Use `PageIntro` for page identity, shared semantic cards/forms/tables, `AuthFrame` for role login, and `PublicUtilityFrame` for account recovery, support, payment and policy pages. Preserve existing form validation, data loaders, role permissions and payment handlers. The public landing page uses the original logo, scenic landscape and layered learning-platform illustration with actual programme information.

The search command palette is a role-aware page finder with keyboard selection and explicit empty results. Greetings use local time, 48 templates, and recent-template history. The sun/moon control uses original CSS lighting/craters/stars inspired by the user-supplied Sergi Zal reference; it changes theme with a brief crossfade and honors reduced motion. Sidebar collapse animates the containing width over 340ms while keeping its text stable.

## Scenic public landing page

The separate landing selection combines 02 Lemon and 06 Chatsheet motion concepts with 03 Scenic Light and 04 Cinematic Dark. `app/landing.css` scopes the landing composition and footer; the portal retains its own system. Original dawn/twilight landscape WebPs express one imagined setting in two themes. DM Sans carries interface/body text and Literata italic gives the editorial headings a warmer voice.

The hero has a finite SVG platform entrance, optional replay and restrained mouse tilt. Four connected learning platforms respond to keyboard-accessible Learn/Practise/Reflect/Connect buttons. Curriculum and FAQ use native disclosures; every week remains available without pinned horizontal scrolling. Reduced motion and low-data mode remove decorative sculpture animation. No idle animation loop or WebGL dependency was added. See `docs/landing-redesign.md` for the reference ledger, asset provenance and browser verification.

## Complete-site follow-through

The admissions hero, role sign-in pages and utility/account/policy pages share the approved scenic identity. Admissions uses an editorial introduction, a simple role-access list, a numbered process and the existing seven-step form. The shared components reach every route without changing loaders, validation or permissions. Operational pages keep their compact task layout.

`ScrollHeader` hides the navigation after downward travel and returns on upward travel, near the top, or keyboard focus. Small directional thresholds prevent jitter. Open menus keep their trigger available; reduced motion removes the travel transition.

Dropdowns and selects use a shared 320ms ease-out entrance and 200ms exit. The date picker's month/year controls now use the themed Radix select, and notifications use the same popover primitive with Escape/focus restoration.

At the user's explicit request, the hero logo platform floats up and down over 4.8 seconds. A pause/resume control is always available when motion is enabled. IntersectionObserver and document visibility pause it offscreen or in a background tab; low-data and reduced-motion preferences disable it. This is the intentional exception to the no-idle-motion rule for operational pages.

Impeccable is installed as project development guidance; see `.agents/skills/impeccable/INSTALLATION.md`. Product facts remain in `PRODUCT.md`.
