# Phase 0 — Architecture proposal

## Approved direction

- Framework: React + Vite + TypeScript.
- Navigation: hybrid; a recruiter-focused homepage plus detail routes for projects and case studies.
- Rendering: static content and static assets unless a later requirement establishes a server need.
- Styling: Tailwind CSS 4, selected because the supplied implementation reference uses the Tailwind 4 PostCSS integration; keep the dependency surface minimal.
- Data: centralized typed content modules for structured records; approved local Markdown for case-study bodies.
- Infrastructure: no database, authentication, backend service, contact form, or email-delivery backend at the initial scope.

## Proposed information architecture

Homepage sections:

1. About / hero
2. Skills
3. Experience
4. Featured projects
5. Other projects
6. Case studies
7. Education and certifications
8. Learning projects
9. Contact and footer

Detail routes:

- `/projects/:slug`
- `/case-studies/:slug`

The homepage should stay concise. Full confirmed descriptions, engineering highlights, complete technology lists, limitations, and galleries should be available through expandable details or detail routes.

## Proposed module boundaries

- `content/`: typed owner-approved content and publication allowlists.
- `components/ui/`: accessible primitives such as Button, Badge, Dialog, and navigation controls.
- `components/layout/`: site shell, navigation, section heading, and footer.
- `components/portfolio/`: skills, experience, projects, galleries, case studies, certificates, and contact.
- `pages/`: homepage, project detail, case-study detail, and not-found routes.
- `lib/`: content helpers, metadata, and safe external-link utilities.

## Reuse strategy

Selectively reimplement the reference patterns. Do not adopt the entire archive. Start with a minimal dependency set and add a package only when a confirmed interaction or accessibility requirement justifies it.

## Open architecture decisions

- Tailwind CSS major version.
- Exact project-detail and case-study URL slugs beyond the approved route shapes.
- Markdown parser/frontmatter tooling.
- Deployment provider and whether static pre-rendering is required for SEO.
- Display behavior for every unavailable section; ask the owner before implementation.
