# IsoCity / IsoCoaster locale integration audit

- Upstream: https://github.com/amilich/isometric-city
- Pinned commit: `b774dd7913103e9dd9ec51b2151893c22683886e`
- Review date: 2026-12-31

## Confirmed shared locale infrastructure

1. `gt.config.json` already lists `zh` and `defaultLocale: en`.
2. `src/app/layout.tsx` obtains the active locale with `getLocale()`, sets the root HTML `lang`, and wraps the entire application in `GTProvider`.
3. `src/components/ui/LanguageSelector.tsx` already lists `{ code: 'zh', name: '中文' }`.
4. IsoCity's `src/components/game/TopBar.tsx` renders the shared `LanguageSelector`.
5. IsoCoaster is nested below the same root provider (`src/app/coaster/layout.tsx` returns children), so it can use the same locale context and dictionary. The Coaster-specific layout does not create a second provider.

## Confirmed Coaster UI gap

The following Coaster components do not currently render a language selector:

- `src/components/coaster/TopBar.tsx`
- `src/components/coaster/Sidebar.tsx`
- `src/components/coaster/mobile/CoasterMobileTopBar.tsx`

The desktop and mobile Coaster top bars also contain visible hard-coded English labels (for example: Cash, Guests, Rating, Ticket, Finances, Settings, Pause, Exit to Main Menu, Open, Closed). A shared `GTProvider` alone does not translate plain string literals. The existing zh locale must be connected to those UI call sites, not merely made selectable on the IsoCity page.

## Integration tasks

- [ ] Add the shared language selector to desktop Coaster navigation.
- [ ] Add a compact selector to the mobile Coaster top bar without obscuring speed, share, or exit controls.
- [ ] Replace user-facing Coaster hard-coded English labels with localized messages and supply verified Simplified Chinese translations.
- [ ] Audit the rest of Coaster panels, dialogs, tooltips, and tile labels for untranslated literals.
- [ ] Verify locale persistence and switching from both / and /coaster routes.
- [ ] Run the pinned upstream TypeScript check, production build, and desktop/mobile browser walkthrough.
- [ ] Confirm both IsoCity and IsoCoaster render the correct HTML lang and Chinese strings after reload.

## Acceptance boundary

The current upstream snapshot already contains a shared zh locale configuration and an IsoCity language selector. This is not equivalent to full IsoCoaster localization. No runtime acceptance is claimed until Coaster's visible UI has been localized and exercised in a real upstream build.


## 2026-12-31 patch progress

- A pinned-upstream patch is now archived at `games/isocity/patches/coaster-topbar-language.patch`.
- It adds the existing shared language selector to the desktop Coaster top bar and a compact drawer selector to the mobile top bar.
- It routes the visible top-bar labels, speed controls, ticket/finance/settings labels, and mobile exit/status labels through the existing `gt-next` message catalog.
- This is a prepared integration patch only. It has not yet been applied to a complete upstream worktree or verified by the upstream Next.js build; sidebar, panels, dialogs, tooltips and tile labels still require localization QA.


## Pinned upstream build workflow

The workflow `.github/workflows/isocity-coaster-upstream-integration.yml` checks out `amilich/isometric-city@b774dd7913103e9dd9ec51b2151893c22683886e`, applies `patches/coaster-topbar-language.patch`, then runs `npm ci`, TypeScript, ESLint on both patched Coaster top bars, and a Next.js production build. This is the first compile gate for the prepared patch; a passing build still does not close the full Coaster localization issue because the sidebar, panels, dialogs, tooltips, tile labels and actual desktop/mobile screenshots remain to be audited.


## Static Coaster text audit

The pinned-upstream workflow now scans `src/components/coaster` and `src/app/coaster` for hardcoded JSX text and visible/accessibility attributes outside GT `<T>` wrappers. It uploads `isocity-coaster-static-text-audit.json` so the remaining labels can be localized systematically rather than guessed. The scan is informational and does not alter upstream game logic or assets.
