# Changelog

## 2026-12-05 — Phase 0 discovery records

- Initialized a new local Git repository on `main`.
- Recorded the approved React + Vite and hybrid-routing decisions.
- Added the reference audit, architecture proposal, content schema, and implementation plan.
- Added project-local agent, recipe, deferred-scope, user-story, and verification records.
- No application scaffold, production dependency, or production UI was added.

## 2026-12-05 — Phase 1 foundation and confirmed project data

- Added a minimal React 18 + Vite + TypeScript application foundation.
- Added Tailwind CSS 4 through the PostCSS integration.
- Added homepage, project-detail, case-study-detail, and not-found route boundaries.
- Added the typed centralized featured-project model and all three confirmed project records in the required order.
- Installed dependencies and generated `pnpm-lock.yaml`.
- No profile, experience, certification, contact, screenshot, or placeholder content was added.

## 2026-12-05 — Phase 2 design-system foundation

- Added motif-derived Tailwind design tokens for navy, slate, white, off-white, border, and blue-accent surfaces.
- Added global focus-visible and reduced-motion behavior.
- Added reusable `Button`, `Badge`, `Card`, `SectionHeading`, and `cn` primitives.
- Kept all portfolio sections unpopulated pending owner-provided content decisions.

## 2026-12-05 — Phase 3 approved profile and first-load landing page

- Added the approved `Shawn Lapuz` display name and formal `Shawn Logan Angelo Lapuz` metadata.
- Added the merged biography, education, experience, skills classification, résumé, location, email, and approved professional links.
- Added the supplied portrait asset as `public/images/lapuz-formal-industrial.png`.
- Added Linux and Perl to Straive and JavaScript, PHP, Ext JS, and Firebird SQL to Unistar.
- Excluded the supplied phone number from the project.
- Redesigned the landing page around first-load vital information with a distinct dark hero, framed portrait, primary actions, location, technology signal, and project anchor.
- Used the supplied landing-page screenshot as hierarchy and mood reference only; no UI or copy was copied directly.

## 2026-12-05 — SVG social links, themes, and résumé controls

- Replaced hero text social links with accessible circular inline SVG links for GitHub, LinkedIn, YouTube, and email.
- Kept labeled links in the Contact section, including the clean JobStreet profile URL.
- Added a persisted white/dark theme toggle at the far right of the navbar.
- Added adaptive theme tokens across navigation, hero, cards, text, borders, and controls.
- Styled résumé actions with the approved download-icon button treatment in the navbar and hero.
- Set the document title to `Shawn Lapuz Developer Portfolio`.
## 2026-12-05

- Refined the hero headline to “Hi, I’m Shawn.” with the supporting message “Let’s build something worth using.”
- Added a subtle theme-aware hero gradient.
- Strengthened light-theme sky accents across the hero and related controls for clearer contrast.
- Updated skill colors to reflect the owner's stated frequent, moderate, and occasional usage, with an explicit legend.
- Added detail pages for the three approved featured projects and connected them from the landing page.
- Reworked the Projects section into an explorer-style responsive card gallery using the owner's supplied project images.
- Added the dated `2026-12-05` Scrabble UI screenshots to the Scrabble project cover and detail-page gallery without replacing the previous asset.
- Added two renamed mobile Scrabble screenshots to the same dated gallery directory.
- Kept the Scrabble hero banner separate from the detail gallery, which now contains four distinct supporting screenshots.
- Rendered the two mobile screenshots as narrower portrait previews so they are not stretched into desktop-sized landscape cards.
- Replaced the previous Scrabble hero with a new four-screenshot composite banner and archived the old hero under the dated archive directory.
- Refined the Scrabble banner to match the approved product-showcase direction, including desktop panels and iPhone-style mobile views; archived the first composite pass.
- Added Vercel SPA rewrites for project and case-study detail routes.
- Reworked the Projects section into an explorer-style responsive gallery with CSS previews and compact project metadata.
- Added the owner-supplied certificate PDFs under `public/certificates/`.
- Added the Certifications & training section with responsive cards and an accessible dimmed PDF preview modal.
- Kept the 33-page April 2026 PDF as one archive card to avoid duplicating or inventing individual credentials.
- Refined the footer into a three-part responsive layout with the formal name, build note, and back-to-top action.
- Updated the SongKeyFinder live-demo redirect to `https://song-key-finder-ui.onrender.com`.

## 2026-12-07 — Scrabble analyzer URL correction

- Updated the Scrabble AI Assistant live-demo URL to `https://scrabble-analyzer.vercel.app/analyzer`.
- Preserved the existing analyzer path and all other featured-project content.

## 2026-12-28 — Editorial SL identity

- Added a vector interpretation of the selected monogram, raster icons, and a macOS icon rendering script.
- Replaced the navigation initials with the decorative brand mark.

## 2026-12-28 — Portfolio PWA

- Added the web manifest, favicon and Apple touch icon, and production-only worker registration.
- Added content-versioned precaching for the application and local images. PDFs and external sites remain online-only. Updates wait for open portfolio tabs to close.

## 2026-12-28 — Correct the SL icon artwork

- Traced the selected monogram silhouette and regenerated the icon sizes.
- Added the root Apple touch icon and included it in the offline cache.
