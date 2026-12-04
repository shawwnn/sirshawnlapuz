# Phase 0 — Reference audit

## Workspace

The workspace contains the supplied reference assets and no existing application scaffold. A new local Git repository was initialized on `main`; no remote is configured.

## Engineering boilerplate

The referenced GitHub repository is a technology-agnostic engineering playbook rather than a runtime application starter. Applicable practices are phase gates, user-story traceability, single-source-of-truth content, proportionate architecture, security and accessibility review, verification evidence, deferred-scope records, and explicit owner approval before Git or deployment operations.

## UI motif

`reference/ui-motif/goal.svg` indicates a compact recruiter-oriented portfolio: dark navy navigation, blue primary actions, off-white/slate surfaces, bordered white cards, restrained radii, compact spacing, a profile-led hero, categorized skills, a timeline, prominent featured projects, and collapsible supporting sections.

The motif is a visual reference only. Its personal name, job titles, project ordering, and placeholder copy are not authoritative content.

## UI code archive

The ZIP is a React/Vite implementation using TypeScript, Tailwind, Radix UI, Lucide, React Router, a content module, a monolithic page shell, and a broad preinstalled UI/dependency set. It includes server scaffolding and prior portfolio content.

Useful patterns:

- centralized portfolio content;
- typed records for skills, experience, projects, case studies, and certificates;
- semantic sections and accessible links;
- reusable UI primitives;
- local project records and verification notes.

Risks:

- the archive's content is from a different portfolio context and conflicts with the greenfield requirement;
- the archive's featured project order and status labels do not match the confirmed specification;
- the dependency set is larger than the current requirements justify;
- its documentation mixes Tailwind 3 language with a Tailwind 4 package configuration;
- no root license file was present in the archive listing, so wholesale reuse is not approved.

## Reference authority

Explicit owner instructions and the confirmed featured-project definitions override all reference content and implementation details.
