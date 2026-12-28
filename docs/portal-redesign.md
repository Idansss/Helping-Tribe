# Portal redesign: selected direction 04 + 05

## Influence ledger

| Source | Principle | Original Helping Tribe implementation |
| --- | --- | --- |
| Plenum, https://www.scrolltide.co/ui/plenum | People-first asymmetric composition, purposeful panel transitions | A course-led home, reflection/practice cards, community support and an original four-leaf learning-loop illustration |
| Yarrow, https://www.scrolltide.co/ui/yarrow | Sage/forest contrast, focused rail and scheduling column | A labelled forest rail, one contextual navigation group at a time, real programme events in a calendar panel |
| React Bits catalogue | Card emphasis, short entrances, completion feedback | Original pointer spotlight, reduced-motion-aware entrances and animated progress/check states |
| SmoothUI and Motion | Number continuity and panel state continuity | Existing Number Flow and Framer Motion dependencies; no additional animation framework |
| Marked / BoardUI shared posts | Resizable/condensed navigation and grouped workspaces | Explicit collapse control and contextual group selection, with a Radix mobile drawer |

No source code, prompts, artwork, screenshots or assets from the selected paid designs ship in the product. The original logo remains in the navigation.

## Component architecture

- `PortalShell`, `PortalSidebar` and `PortalHeader`: one role-aware shell. Keep every configured destination accessible by group, search and mobile navigation.
- The sidebar and header accept an inherited `--portal-top-offset` for hosts with a top toolbar. Sidebar height subtracts that space; the logo and Settings/HT footer do not shrink, while rail and context menus scroll independently. The local preview measures its toolbar with ResizeObserver so browser zoom and wrapping cannot clip the footer.
- `DashboardKit`: common entrance, panel, number, progress and illustration components.
- `LearnerDashboard`: presentation driven by the existing learner loader.
- `OperationsDashboard`: presentation driven by existing mentor/admin loaders.
- `PortalSchedule`: read-only existing `weekly_events` data, with explicit loading, unavailable and empty states.

## Motion storyboard

| Trigger | Purpose | Treatment | Reduced motion |
| --- | --- | --- | --- |
| Open dashboard | Establish hierarchy | 320 ms fade/12px entrance, limited stagger | Immediate placement, brief opacity only |
| Change navigation group | Preserve orientation | Context panel fades/slides 8px; active indicator moves | Static panel and active fill |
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
- `npm test -- --maxWorkers=2`: 20 files / 66 tests passed. Includes non-consecutive module completion, empty/finished programmes, nested course navigation and the existing auth, payments, messaging and API contracts.
- `npm run build`: passed, including generation of all 65 static pages. Local compilation used placeholder Supabase environment values; production credentials were not copied into the checkout.
- Edge browser: reviewed all three roles on desktop and narrow mobile layouts. No horizontal overflow at the tested 320px / 390px viewport settings. Checked contextual navigation, complete mobile destinations, search keyboard access, profile menu, dark mode, calendar month/date filtering, empty/loading/error presentation and retry.
- Reduced-motion emulation: transforms/transition duration reduced as intended. Forced-colors emulation: active navigation outline and progress ring use system colors. Emulation and viewport overrides were reset afterwards.
- Full-viewport learner messaging shell: content bottom aligns with the mobile navigation boundary within one subpixel; the support launcher stays out of the workspace.
- Sidebar follow-up: reproduced the preview toolbar pushing HT below the viewport, corrected the available height, and checked the footer before/after page scrolling and in a short desktop window. Settings and HT remained fully inside the viewport while the overflowing context menu scrolled independently. Production build passed after this CSS fix.

The local browser preview imports the real shared shell and dashboard presentation components into an isolated fixture harness outside the application. Its clearly labelled sample metrics and events do not ship to the production application. Non-dashboard links in that harness display a preview destination placeholder. Live authenticated data, end-to-end messaging and production RLS still require a smoke test in the configured deployment before release. No authentication gate, database schema or server permission was changed.
