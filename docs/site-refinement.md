# Complete-site visual and motion follow-through

The approved scenic identity now continues from the landing page into admissions, role login and public utility pages. The learner, mentor and administrator routes retain their functional forest/sage system, with coordinated canvases and shared controls. The screenshot's older navy/teal admissions hero was replaced with a scenic editorial introduction, a simple role-access list and an ordered application journey around the existing form.

## Behavior

- `ScrollHeader` is shared by public navigation, application navigation, utility/account navigation and the role header. It hides on downward travel, returns after upward travel or near the top, and remains reachable through keyboard focus. Directional thresholds avoid jitter and scroll position is clamped to avoid overscroll flicker. Open popups keep their trigger available. Reduced motion removes transition travel.
- The hero platform floats over 4.8 seconds with a visible pause/resume control. CSS animates the existing SVG geometry; no WebGL or frame-by-frame JavaScript loop was added. IntersectionObserver and document visibility suspend motion offscreen/in background tabs. Low-data and reduced-motion preferences disable the effect. The finite entrance, replay and restrained mouse tilt remain.
- Dropdowns, selects and popovers share a 320ms entrance and 200ms exit. Notifications now use the shared Radix popover, retaining their existing data/read handlers and gaining Escape dismissal/focus restoration. Calendar month/year controls use the custom themed select instead of an OS popup. Accordion expansion also uses the gentle duration.
- Original routes, application validation/save/submit behavior, authentication, role permissions, data loaders and payment handlers are preserved. The fixture preview blocks writes.

## Design review tooling

Installed [Impeccable](https://github.com/pbakaus/impeccable), skill 4.13.22, from upstream revision `5b8a57f563a217cdae9328ffe7adaae972be7b5c` into `.agents/skills/impeccable`. License and notice are included. This is project development guidance, not a frontend dependency or a service that automatically rewrites production. `PRODUCT.md`, `DESIGN.md` and `AGENTS.md` record the approved product context and design-review workflow.

The newest engine download was slow and was stopped; the existing installed 0.1.25 engine completed the changed-file mechanical detector with an empty findings array. Current skill guidance and actual browser review supplied the design assessment. Intentional user choices, including the scenic setting and original floating SVG platform, remain the visual authority.

## Build portability

The earlier GitHub CI build failed because the lockfile contained only the Windows Lightning CSS binary. This matches [npm's documented optional-platform dependency issue](https://github.com/npm/cli/issues/4828). The lock metadata was repaired in a clean temporary directory with scripts disabled, restoring the matching platform packages and bundled optional metadata. No existing package version or `package.json` dependency changed.

## Verification

Repository lint and all 84 tests across 22 files passed. The production build includes TypeScript and all 65 static pages. Browser review checked desktop and 390px public/account/workspace compositions, admin-table overflow, the header hiding/returning, hero pause/resume and offscreen suspension, notification/profile menus, date-picker entrance and month/year keyboard selection. The tested narrow layouts had no document horizontal overflow. Reduced-motion emulation removed the floating animation and pause button; viewport and media overrides were reset.

These checks use actual components in the isolated local sample-data harness. They do not claim successful live admissions, payment, authenticated messaging or production RLS tests. Before merging, check the exact final commit's GitHub CI and Vercel preview statuses.
