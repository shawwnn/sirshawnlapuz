# Phase 0 — Content schema

## Authority levels

- Confirmed: the three featured project definitions, exact statuses, full technology lists, engineering highlights, live demo URLs, repository URLs, technical accuracy rules, and display order.
- Pending owner content: biography, photograph, skills classifications, experience, education, certifications, résumé, contact links, other projects, learning projects, screenshots, banners, and case studies.
- Reference-derived: layout, visual language, component patterns, and interaction ideas only.

## Core records

```ts
type FeaturedProjectStatus = "Live MVP" | "Implemented MVP" | "Completed MVP";

interface Project {
  id: string;
  order?: number;
  title: string;
  subtitle: string;
  status: string;
  summary?: string;
  description: string;
  technologies: string[];
  technologyGroups?: { label: string; items: string[] }[];
  engineeringHighlights: string[];
  keyFeatures?: string[];
  gallery?: { src: string; alt: string; caption?: string }[];
  liveUrl?: string;
  repositoryUrl?: string;
  limitations?: string[];
  relatedCaseStudyIds?: string[];
}

interface CaseStudy {
  id: string;
  title: string;
  summary: string;
  category: string;
  relatedProjectId?: string;
  publicationStatus: "draft" | "approved";
  source: "markdown";
  bodyPath: string;
}
```

Optional fields remain absent until supplied. The schema must not turn a project's technology list into a personal expertise claim. Featured project data must preserve the supplied wording and links; presentation may provide shorter summaries only when the full description remains accessible and the owner approves the summary.

## Publication safety

Case studies must be explicitly allowlisted. The application must not auto-publish every Markdown file in the repository or reference directories. Unavailable sections require owner input before a visible empty state, placeholder, or omission is chosen.
