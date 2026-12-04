export type FeaturedProjectStatus = "Live MVP" | "Implemented MVP" | "Completed MVP";

export interface ProjectScreenshot {
  src: string;
  alt: string;
  caption?: string;
  orientation?: "landscape" | "portrait";
}

export interface TechnologyGroup {
  label: string;
  items: string[];
}

export type SkillStatus = "frequent" | "moderate" | "occasional";

export interface SkillItem {
  name: string;
  status: SkillStatus;
}

export interface SkillGroup {
  id: string;
  title: string;
  items: SkillItem[];
}

export interface ExperienceEntry {
  id: string;
  organization: string;
  role: string;
  period: string;
  summary: string;
  technologies?: string[];
}

export interface EducationEntry {
  id: string;
  qualification: string;
  institution: string;
  period: string;
}

export interface SocialLink {
  label: string;
  url: string;
}

export interface Certificate {
  id: string;
  title: string;
  issuer?: string;
  period?: string;
  detail?: string;
  pdfUrl: string;
  pageCount?: number;
  kind?: "certificate" | "collection";
}

export interface ProfileContent {
  displayName: string;
  formalName: string;
  title: string;
  biography: string[];
  photo: { src: string; alt: string };
  location: string;
  email: string;
  resumeUrl: string;
}

export interface FeaturedProject {
  id: string;
  displayOrder: number;
  title: string;
  subtitle: string;
  status: FeaturedProjectStatus;
  coverImage: { src: string; alt: string };
  description: string;
  technologies: string[];
  engineeringHighlights: string[];
  technologyGroups?: TechnologyGroup[];
  screenshots?: ProjectScreenshot[];
  limitations?: string[];
  liveDemoUrl: string;
  repositoryUrl: string;
  relatedCaseStudyIds?: string[];
}
