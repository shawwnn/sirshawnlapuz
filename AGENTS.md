# Portfolio project instructions

The canonical engineering methodology is the [AI-assisted software engineering boilerplate](https://github.com/shawwnn/ai-development-boilerplate). Apply it proportionately and read the project records in `docs/` before changing the project.

## Current phase

Phase 0 — discovery and reference audit. Do not scaffold the application, install production dependencies, or implement production UI until the Phase 0 findings and architecture are approved.

## Project rules

- The approved application direction is React + Vite with a hybrid homepage and detail routes.
- Treat `reference/ui-motif/goal.svg` as visual direction only.
- Treat `reference/ui-code/developer-portfolio-revamp-ec4.zip` as an implementation reference only. Do not copy its personal content, old portfolio information, project ordering, or dependencies without explicit approval.
- Do not retrieve, inspect, or reuse the old portfolio website.
- Preserve the confirmed featured project definitions, exact statuses, links, technology lists, technical accuracy requirements, and order:
  1. Scrabble AI Assistant
  2. SongKeyFinder
  3. Silence Cutter
- Do not invent biography, employment, credentials, metrics, screenshots, URLs, or technical claims.
- When content or assets are unavailable, ask the owner what should be shown before deciding on a public empty state or placeholder.
- Keep content data separate from presentation and use stable identifiers for relationships.
- Use a reusable accessible Button primitive and composable UI components.
- Keep each code-changing phase to 200 changed physical lines or fewer unless the owner approves an exception.
- Add a user story, changelog entry, verification evidence, and review record for each change.
- Require explicit owner approval before commits, pushes, deployments, or significant architecture changes.

## Verification

Never claim a check that was not run. Record commands, results, manual checks, skipped checks, and remaining risks in `docs/VERIFICATION.md`.
