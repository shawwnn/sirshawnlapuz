# User Stories

## [US-001] Phase 0 discovery and project initialization

As the portfolio owner, I want the project references, architecture, content rules, and implementation plan reviewed before application code is written, so that the portfolio is accurate, maintainable, and aligned with the approved visual direction.

- Scope: Reference audit, technology decision, architecture proposal, content model, implementation phases, and local Git repository initialization.
- Confirmed decisions: React + Vite; hybrid homepage plus detail routes; new Git repository.
- Content rule: When professional content or assets are unavailable, ask the owner what should be shown before rendering that section publicly.
- Exclusions: Application scaffolding, dependency installation, production UI, fabricated content, old-portfolio inspection, commits, pushes, and deployment.
- Acceptance criteria:
  - Scrabble AI Assistant, SongKeyFinder, and Silence Cutter remain in the required order.
  - The UI archive is treated as an implementation reference only.
  - Confirmed project definitions and links remain unchanged.
  - No production dependencies or application source are added during Phase 0.
  - Discovery findings and unresolved decisions are documented.
- Status: In progress

## [US-003] Centralize confirmed featured-project content

As the portfolio owner, I want the three confirmed featured projects represented in one typed data source, so that future cards and detail pages cannot drift in wording, order, status, technologies, or links.

- Scope: The three supplied featured-project records only.
- Acceptance criteria:
  - Scrabble AI Assistant is order 1, SongKeyFinder is order 2, and Silence Cutter is order 3.
  - Exact supplied statuses, descriptions, technology lists, engineering highlights, demos, and repositories are preserved.
  - Unsupported limitations, screenshots, banners, or additional claims are not invented.
  - Presentation components do not own project content.
- Status: In progress

## [US-004] Establish the design-system foundation

As the portfolio owner, I want reusable visual tokens and accessible UI primitives based on the approved motif, so that later portfolio sections remain consistent without copying the reference implementation wholesale.

- Scope: Color, typography, spacing, radius, focus, reduced-motion, Button, Badge, Card, SectionHeading, and class-name utility foundations.
- Constraints: Do not populate unavailable portfolio sections or invent content.
- Acceptance criteria:
  - Tokens reflect the motif's navy, slate, white, off-white, border, and blue-accent language.
  - Reusable primitives expose semantic variants and keyboard-visible focus states.
  - The foundation supports touch-sized controls and reduced-motion preferences.
  - `pnpm typecheck` and `pnpm build` pass.
- Status: In progress

## [US-005] Add approved profile and professional background

As a recruiter, I want to quickly understand Shawn Lapuz's professional focus, background, and ways to connect, so that I can assess the portfolio without invented or unapproved personal information.

- Scope: Display name, formal name metadata, biography, approved profile image, skills classifications, education, employment history, résumé, location, email, and approved social links.
- Explicit exclusions: Telephone number, contact form, invented achievements, unsupported metrics, and unapproved placeholder sections.
- Acceptance criteria:
  - The hero and navigation use `Shawn Lapuz`.
  - Formal metadata uses `Shawn Logan Angelo Lapuz`.
  - The supplied biography is merged without overstating experience.
  - Straive includes Linux and Perl; Unistar includes JavaScript, PHP, Ext JS, and Firebird SQL.
  - The phone number is not rendered or stored in the portfolio content.
  - The supplied photo is used with descriptive alternative text.
- Status: In progress

## [US-006] Prioritize vital information in the first viewport

As a recruiter, I want the first load to communicate who Shawn is, what he builds, how to contact him, and where to inspect his work, so that the landing page is useful before scrolling.

- Scope: Dark hero treatment, compact header, vital-information hierarchy, approved portrait framing, primary actions, location/technology signal, social links, and featured-project anchor.
- Reference rule: Use the supplied screenshot for hierarchy and mood only; do not copy its UI, wording, decorative elements, or unrelated content.
- Acceptance criteria:
  - The first viewport prioritizes display name, role, short positioning statement, résumé, contact, projects, location, and primary technologies.
  - The hero uses `Shawn Lapuz`; the formal name remains available in the About content.
  - The existing approved photo asset is used with a deliberate framed presentation.
  - Navigation remains responsive and keyboard accessible.
  - `pnpm typecheck` and `pnpm build` pass.
- Status: In progress

## [US-007] Use accessible SVG social-link icons

As a visitor, I want recognizable icon links for the primary social/contact channels, so that the hero stays visually compact while each link remains accessible and understandable.

- Scope: GitHub, LinkedIn, YouTube, and email SVG icon links in the hero; keep labeled links in the Contact section.
- Constraints: Inline SVG only; no external icon service or opaque image asset.
- Acceptance criteria:
  - Each icon link has an accessible label and visible keyboard focus.
  - The hero row matches the supplied circular icon reference without copying unrelated UI.
  - JobStreet remains available as a labeled contact link.
  - `pnpm typecheck` and `pnpm build` pass.
- Status: In progress

## [US-008] Add a white/dark theme toggle and résumé button treatment

As a visitor, I want to switch between the portfolio's white and dark themes and recognize the résumé action as a prominent download-style button, so that the site matches the approved visual direction across preferences.

- Scope: Persisted theme toggle at the far right of the navbar, adaptive theme tokens, and consistent résumé buttons with download icon.
- Acceptance criteria:
  - The toggle has an accessible label, visible focus state, and sun/moon SVG icon.
  - The selected theme persists across reloads.
  - White and dark themes update the navbar, hero, content surfaces, text, borders, and controls.
  - Résumé buttons use the approved download-button treatment in the navbar and hero link row.
  - `pnpm typecheck` and `pnpm build` pass.
- Status: In progress

## [US-009] Refine the hero message and theme-aware background

As a visitor, I want the hero to introduce Shawn directly and communicate a practical build philosophy, so that the portfolio feels personal while remaining focused on useful software.

- Scope: Replace the generic hero headline with the approved “Hi, I’m Shawn.” and “Let’s build something worth using.” message; add a restrained theme-aware gradient; strengthen the light-theme accent color across related hero states.
- Constraints: Preserve the approved professional positioning, photo, actions, and responsive layout. Do not add unsupported claims or imitate the reference UI directly.
- Acceptance criteria:
  - The first hero heading reads “Hi, I’m Shawn.”
  - The supporting hero message reads “Let’s build something worth using.” with “worth using.” emphasized.
  - The gradient remains subtle in both dark and light themes.
  - Light-theme blue accents have stronger contrast while remaining consistent across headline emphasis, eyebrow, and controls.
  - `pnpm typecheck` and `pnpm build` pass.
- Status: In progress

## [US-010] Make skill colors reflect actual usage frequency

As a client or recruiter, I want the skill colors to communicate usage frequency clearly, so that I can distinguish Shawn's primary working tools from moderate and occasional experience without guessing.

- Scope: Per-technology usage classification, three-level visual treatment, and an explicit legend in the Skills section.
- Acceptance criteria:
  - Mostly used technologies use the filled accent treatment.
  - Moderately used technologies use a lighter accent outline treatment.
  - Seldom-used technologies use a neutral treatment.
  - The meaning of each treatment is written in the Skills section and does not rely on color alone.
  - `pnpm typecheck` and `pnpm build` pass.
- Status: In progress

## [US-011] Add approved featured-project detail pages

As a recruiter or client, I want to inspect each featured project beyond the landing-page summary, so that I can understand the implementation focus, technology stack, and available demo or repository.

- Scope: Detail routes for the three approved featured projects, project-level engineering highlights, technology lists, live demo links, repository links, and safe not-found handling.
- Constraints: Use only the approved project content. Owner-supplied screenshots may be shown on the relevant detail page with accurate captions; do not invent metrics, case-study claims, or unavailable project details.
- Acceptance criteria:
  - Each featured project links to `/projects/:slug` from the landing page.
  - Each detail page displays its approved description, status, technologies, and engineering highlights.
  - Supplied project screenshots appear only on the matching detail page and retain their dated asset directory.
  - External demo and repository links open safely in a new tab.
  - Unknown project slugs show a useful not-found page.
  - `pnpm typecheck` and `pnpm build` pass.
- Status: In progress

## [US-012] Present projects as an explorer-style gallery

As a recruiter or client, I want the featured projects to be easy to scan as a visual gallery, so that I can understand the project type, status, and next action before opening a detail page.

- Scope: Project explorer heading, project count, visual preview treatment, status signal, compact technology tags, and detail-page action.
- Reference rule: Use the supplied screenshot for information hierarchy and visual direction only. Do not copy its exact UI, project content, filters, or decorative artwork.
- Constraints: Use only project images supplied by the owner. Do not invent project claims or present decorative artwork as a real screenshot.
- Acceptance criteria:
  - The Projects section uses a responsive card layout with one image-led card per approved featured project.
  - Each card shows a preview, status, title, description, selected technologies, and a detail link.
  - The layout remains compatible with the existing white/dark theme system.
  - `pnpm typecheck` and `pnpm build` pass.
- Status: In progress

## [US-013] Present owner-supplied certificates with PDF previews

As a recruiter or client, I want to scan Shawn’s certificates and open the supplied PDFs in context, so that I can review supporting credentials without leaving the portfolio.

- Scope: Certificates and training section, project-style certificate cards, `public/certificates/` assets, dimmed preview modal, keyboard close behavior, and new-tab fallback.
- Content rule: Use the owner-supplied PDF files only. The April 2026 33-page file is shown as one archive card rather than being split into unsupported individual credentials.
- Acceptance criteria:
  - The section is reachable from the primary navigation and uses responsive cards compatible with both themes.
  - Each supplied PDF is stored under `public/certificates/` and is reachable by its card.
  - Selecting a card opens a modal with an embedded PDF preview, a readable title, a close control, Escape/backdrop close behavior, and an open-in-new-tab fallback.
  - Certificate labels use only information confirmed from the supplied files; unknown issuer information is omitted.
  - `pnpm typecheck` and `pnpm build` pass.
- Status: In progress

## [US-014] Close the portfolio with a compact footer

As a visitor, I want the footer to identify Shawn, communicate the portfolio’s intentional build, and return me to the top, so that the page ends with useful orientation rather than a generic copyright line.

- Scope: Responsive three-part footer with formal name, build note, accent marker, and back-to-top link.
- Reference rule: Use the supplied footer screenshot for hierarchy and spacing direction only.
- Acceptance criteria:
  - The footer remains readable in both themes and collapses cleanly on narrow screens.
  - The formal name is shown at the left, the build note is centered on wider screens, and the back-to-top action is aligned right on wider screens.
  - `pnpm typecheck` and `pnpm build` pass.
- Status: In progress

## [US-002] React + Vite project foundation

As the portfolio owner, I want a minimal React + Vite application foundation with the approved hybrid route structure, so that later phases can add the design system and content without changing the application boundary.

- Scope: Package/tooling configuration, route shell, global styles entry point, and typed content-model foundation.
- Constraints: No public portfolio sections, fabricated content, production backend, authentication, database, contact form, or external service integration.
- Acceptance criteria:
  - The project builds as a TypeScript React + Vite application.
  - Routes exist for the homepage, project details, case-study details, and not-found handling.
  - Content types are centralized and independent from presentation.
  - Tailwind CSS is configured without adding unrelated UI dependencies.
  - `pnpm typecheck` and `pnpm build` run successfully.
- Status: In progress

## [US-015] Correct the Scrabble analyzer live-demo URL

As a visitor, I want the Scrabble AI Assistant live-demo link to use its current public URL, so that the project card and detail page send me to the intended analyzer.

- Scope: The centralized Scrabble AI Assistant `liveDemoUrl` only.
- Acceptance criteria:
  - The live-demo URL is `https://scrabble-analyzer.vercel.app/analyzer`.
  - The `/analyzer` path, project repository URL, project content, and featured-project order remain unchanged.
  - The legacy live-demo domain is absent from the repository.
  - `pnpm typecheck` and `pnpm build` pass.
- Status: Completed

## [US-016] Correct the SongKeyFinder live-demo URL

As a visitor, I want the SongKeyFinder live-demo link to use its current public URL, so that the project card and detail page send me to the intended interface.

- Scope: The centralized SongKeyFinder `liveDemoUrl` only.
- Acceptance criteria:
  - The live-demo URL is `https://song-key-finder-ui.onrender.com`.
  - The project repository URL, project content, and featured-project order remain unchanged.
  - The legacy SongKeyFinder live-demo domain is absent from the repository.
  - `pnpm typecheck` and `pnpm build` pass.
- Status: In progress

## [US-018] Use the selected Editorial SL identity

As the portfolio owner, I want the selected SL monogram in the portfolio navigation and app assets so visitors recognize the site.

- Acceptance criteria: A scalable master and browser, Apple, and PWA icon sizes preserve the selected design. Navigation remains accessible.
- Status: Completed locally.

## [US-019] Install and revisit the portfolio offline

As a visitor, I want to install the portfolio and revisit its home and project pages offline after a successful online visit.

- Acceptance criteria: The browser can use the manifest and icons. The production worker caches the app and local images, excludes PDFs and external sites, and waits for existing tabs to close before activating updates.
- Status: Completed locally.

## [US-020] Show the selected SL icon on iOS

As an iOS visitor, I want Add to Home Screen to use the selected SL monogram.

- Acceptance criteria: The page advertises a 180px Apple touch icon at the conventional root path, and the icon preserves the selected artwork.
- Status: Implemented and checked locally. Physical iOS verification remains pending.
