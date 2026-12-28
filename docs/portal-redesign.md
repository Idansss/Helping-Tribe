# Helping Tribe experience: selected direction 04 + 05

## Influence ledger

| Source | Principle | Original Helping Tribe implementation |
| --- | --- | --- |
| Plenum, https://www.scrolltide.co/ui/plenum | People-first asymmetric composition, purposeful panel transitions | A course-led home, reflection/practice cards, community support and an original four-leaf learning-loop illustration |
| Yarrow, https://www.scrolltide.co/ui/yarrow | Sage/forest contrast, focused rail and scheduling column | A labelled forest rail, one contextual navigation group at a time, real programme events in a calendar panel |
| React Bits catalogue | Card emphasis, short entrances, completion feedback | Original pointer spotlight, reduced-motion-aware entrances and animated progress/check states |
| SmoothUI and Motion | Number continuity and panel state continuity | Existing Number Flow and Framer Motion dependencies; no additional animation framework |
| Marked / BoardUI shared posts | Resizable/condensed navigation and grouped workspaces | Explicit collapse control and contextual group selection, with a Radix mobile drawer |
| Sergi Zal, https://x.com/sergizal/status/2137166712927592644 | Sculpted sun/moon state change | Original CSS moon craters, sun glow and stars; short page crossfade using progressive enhancement |

No source code, prompts, artwork, screenshots or assets from the selected paid designs ship in the product. The original logo remains in the navigation.

## Component architecture

- `PortalShell`, `PortalSidebar` and `PortalHeader`: one role-aware shell. Keep every configured destination accessible by group, search and mobile navigation.
- The sidebar and header accept an inherited `--portal-top-offset` for hosts with a top toolbar. Sidebar height subtracts that space; the logo and Settings/HT footer do not shrink, while rail and context menus scroll independently. The local preview measures its toolbar with ResizeObserver so browser zoom and wrapping cannot clip the footer.
- `DashboardKit`: common entrance, panel, number, progress and illustration components.
- `LearnerDashboard`: presentation driven by the existing learner loader.
- `OperationsDashboard`: presentation driven by existing mentor/admin loaders.
- `PortalSchedule`: read-only existing `weekly_events` data, with explicit loading, unavailable and empty states.
- `PageIntro` and `experience.css`: consistent hierarchy, cards, inputs, tables, tabs, dialogs and themed scrollbars across every route. Fifty-two top-level page introductions now share the same component.
- `AuthFrame` and `PublicUtilityFrame`: shared branded public/account pages around existing forms and handlers. The public hero and learner resource collection have purpose-built layouts.
- `PortalSearch`: one Radix page finder for desktop and mobile, with Ctrl/Cmd+K, arrow keys, Enter, Escape, focus restoration, ranked results and a clear empty state. Search covers configured pages, not database record contents.
- `PersonalGreeting`: six local-time periods and 48 templates with a recent-six exclusion list. Optional localStorage stores only templates; the name comes from the existing profile.
- Desktop uses native rem layout at an 80% root scale, preserving browser zoom. Phone layouts restore a 100% root scale. Fixed layout dimensions and responsive thresholds were normalized with the scale; hairline borders remain intact.

## Motion storyboard

| Trigger | Purpose | Treatment | Reduced motion |
| --- | --- | --- | --- |
| Open dashboard | Establish hierarchy | 320 ms fade/12px entrance, limited stagger | Immediate placement, brief opacity only |
| Change navigation group / collapse | Preserve orientation | Context viewport animates width over 340ms with stable inner text; active indicator moves | Static panel and active fill |
| Change theme | Confirm appearance choice | Sculpted moon/sun transition and a short crossfade when View Transitions are available | Immediate theme update |
| Hover action card | Identify interactive surface | Pointer highlight; 2px lift on action links | Colour/focus change only |
| Progress update | Communicate real change | Number Flow and SVG progress interpolation | Immediate number and arc |
| Calendar selection | Confirm chosen date | Selected fill and filtered session list | Immediate state change |

## Responsive and accessibility acceptance

- Desktop: compact rail and optional contextual panel; dashboards use an asymmetric content/schedule grid.
- Tablet: content reflows; navigation remains available from the header drawer.
- Mobile: cards stack, the calendar remains usable, the learner bottom navigation stays available; composers retain viewport space.
- Label every icon-only control. Keep visible focus, 44px primary controls and mobile calendar cells, touch and keyboard scrolling, custom palette-matched scrollbars and forced-colours support.
- Respect reduced motion. Decorative illustration is hidden from assistive technology. No charts or counts are invented to fill space.
- Retain auth gates and server permissions. Visual checks use an isolated local fixture harness rather than a production authentication bypass.

## Verification

- `npm run typecheck`: passed. The final production build also ran TypeScript successfully.
- `npm run lint`: passed.
- `npm test -- --maxWorkers=2`: 22 files / 84 tests passed. Includes local-time greeting boundaries, avoiding recent greetings, page-search ranking, non-consecutive module completion, nested navigation and the existing auth, payments, messaging and API contracts.
- `npm run build`: passed, including generation of all 65 static pages. Local compilation used placeholder Supabase environment values; production credentials were not copied into the checkout.
- Edge browser: reviewed all three roles on desktop and narrow mobile layouts. No horizontal overflow at the tested 320px / 390px viewport settings. Checked contextual navigation, complete mobile destinations, search keyboard access, profile menu, dark mode, calendar month/date filtering, empty/loading/error presentation and retry.
- Reduced-motion emulation: transforms/transition duration reduced as intended. Forced-colors emulation: active navigation outline and progress ring use system colors. Emulation and viewport overrides were reset afterwards.
- Full-viewport learner messaging shell: content bottom aligns with the mobile navigation boundary within one subpixel; the support launcher stays out of the workspace.
- Sidebar follow-up: reproduced the preview toolbar pushing HT below the viewport, corrected the available height, and checked the footer before/after page scrolling and in a short desktop window. Settings and HT remained fully inside the viewport while the overflowing context menu scrolled independently. Production build passed after this CSS fix.

The local browser preview imports actual route components and the real shell into an isolated fixture harness outside the application. Its clearly labelled sample metrics, content and events do not ship to production. Preview writes and payment SDK execution are disabled. Param-only server wrappers have local preview adapters; the application’s protected layouts remain unchanged. The admin quiz-response preview uses its existing client component with sample/empty props rather than executing the server helper.

The full-site follow-up reviewed learner, mentor and admin route layouts, including lists, forms, detail/empty views, messages and practice; public home, application, resume/success, role logins, password recovery/setup, payment, contact and policies. At 390px the checked public, login, resource, dashboard and admin-table layouts had no document overflow. Search stayed open, Enter opened the first ranked resource result, Ctrl+K reopened it, and Escape restored the launcher. Sidebar collapse was observed at full, intermediate and zero widths. The desktop root scale measured 12.8px with normal browser zoom; phone scale measured 16px. Reduced-motion emulation removed the toggle transition and was reset afterwards.

Live authenticated data, submission/payment writes, end-to-end messaging and production RLS require a smoke test in the configured deployment before release. No authentication gate, database schema, payment handler or server permission was changed. Production remains unchanged by this draft.

The insertion caret in the supplied screenshot is Edge Caret Browsing, not an editable website heading. Browser policy blocked automated settings access; the user was given the manual F7 step. Text selection and form carets are deliberately preserved.

The public landing page has a dedicated scenic composition and connected SVG learning illustrations. Its separate user-selected reference ledger, original asset provenance and verification are recorded in [landing-redesign.md](landing-redesign.md).
