# Review records

## 2026-12-07 — US-015 — Correct the Scrabble analyzer live-demo URL

- Review type: Focused source and content review.
- Files reviewed: `src/content/featured-projects.ts`, `docs/USER-STORIES.md`, `docs/CHANGELOG.md`, and `docs/VERIFICATION.md`.
- Result: Passed; the new URL is in the single centralized project record, the legacy domain is absent, and the change is limited to the requested URL plus traceability records.
- Owner approval: Explicitly provided by the follow-up request to push `main` and deploy; commit, push, and production verification were completed afterward.

## 2026-12-28 — US-018 — Editorial SL identity

- Source and image review — the vector follows the selected curved SL concept. The mark has space around it for circular cropping.
- Navigation review — the decorative image has empty alternative text alongside the visible name.

## 2026-12-28 — US-019 — Portfolio PWA

- Source review — precaching is limited to built app files, brand assets, and local images outside the archive. PDF and external requests are excluded.
- Update review — the worker uses the normal waiting lifecycle and removes only older caches with the portfolio prefix on activation.

- Browser review — Chromium installability, offline routes and images, PDF exclusion, and the waiting update lifecycle passed. Desktop and mobile screenshots were inspected. Safari and physical devices remain unverified.

## 2026-12-28 — US-020 — Apple touch icon correction

- Compared the regenerated artwork with the selected monogram. The vector retains the upper opening and curved central stroke.
- Reviewed the root Apple icon link and precache inclusion. Chromium checks passed. The iOS Home Screen preview still needs verification on a device.
