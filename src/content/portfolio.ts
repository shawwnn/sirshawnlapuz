import type { EducationEntry, ExperienceEntry, ProfileContent, SkillGroup, SocialLink } from "./types";

export const profile: ProfileContent = {
  displayName: "Shawn Lapuz",
  formalName: "Shawn Logan Angelo Lapuz",
  title: "Software Developer | AI-Assisted Development",
  biography: [
    "I’m a full-stack developer and government staff officer with previous application development experience. I build practical web applications, internal business systems, workflow tools, and desktop processing utilities using JavaScript, React, Python, Django, Node.js, PHP, and related APIs and databases.",
    "I’m interested in building software solutions that reduce repetitive work and improve business operations. My current focus is strengthening my skills in automation, API integration, workflow systems, and AI-assisted software development.",
  ],
  photo: { src: "/images/lapuz-formal-industrial.png", alt: "Professional portrait of Shawn Lapuz" },
  location: "Caloocan, Metro Manila NCR",
  email: "shangel.lapuz@gmail.com",
  resumeUrl: "https://docs.google.com/document/d/1oZkL0E02OscMOr7x5J4H9qARLq2l_6xS/edit?usp=sharing",
};

export const socialLinks: SocialLink[] = [
  { label: "GitHub", url: "https://github.com/shawwnn" },
  { label: "LinkedIn", url: "https://www.linkedin.com/in/shawn-lapuz-a35a94179/" },
  { label: "JobStreet", url: "https://ph.jobstreet.com/profiles/shawn-lapuz-bdyh0gfh1g" },
  { label: "YouTube", url: "https://www.youtube.com/@shawwnndev" },
];

export const skillGroups: SkillGroup[] = [
  { id: "core-development", title: "Core Development", items: [{ name: "JavaScript", status: "frequent" }, { name: "React", status: "frequent" }, { name: "Python", status: "moderate" }, { name: "Django", status: "occasional" }, { name: "Node.js", status: "frequent" }, { name: "PHP", status: "occasional" }, { name: "Ext JS", status: "occasional" }] },
  { id: "systems-and-data", title: "Systems and Data", items: [{ name: "Linux", status: "moderate" }, { name: "Perl", status: "occasional" }, { name: "Firebird SQL", status: "occasional" }] },
  { id: "featured-projects", title: "Demonstrated Through Projects", items: [{ name: "TypeScript", status: "moderate" }, { name: "Express", status: "frequent" }, { name: "Flask", status: "moderate" }, { name: "PostgreSQL", status: "frequent" }, { name: "Supabase", status: "frequent" }, { name: "FFmpeg", status: "moderate" }, { name: "Docker", status: "occasional" }] },
  { id: "ai-assisted-development", title: "AI-Assisted Development", items: [{ name: "Automation", status: "occasional" }, { name: "API integration", status: "frequent" }, { name: "AI-assisted workflows", status: "frequent" }, { name: "AI-assisted software development", status: "frequent" }] },
];

export const experience: ExperienceEntry[] = [
  { id: "ovp-staff-officer", organization: "Office of the Vice President of the Philippines", role: "Vice Presidential Staff Officer I", period: "Dec 2024 – Present", summary: "Monitor and process official documents and reports, maintaining document tracking systems and ensuring accurate submissions. Coordinate inter-office workflows and requirements across multiple units." },
  { id: "ovp-administrative-assistant", organization: "Office of the Vice President", role: "Administrative Assistant", period: "Sep 2023 – Dec 2024", summary: "Managed records, document tracking, encoding, and filing systems. Coordinated documentation requirements with internal and external offices to support efficient administrative operations." },
  { id: "straive-software-engineer", organization: "STRAIVE", role: "Software Engineer", period: "Apr 2023 – Feb 2024", summary: "Supported application maintenance and troubleshooting in Linux-based environments. Worked with Perl applications, investigated software issues, assisted with debugging, and helped maintain application reliability.", technologies: ["Linux", "Perl"] },
  { id: "unistar-applications-developer", organization: "Unistar", role: "Applications Developer", period: "Jun 2017 – Jul 2019", summary: "Developed and maintained internal business applications using JavaScript, PHP, and Ext JS. Implemented database-driven features using Firebird SQL to support data management and business workflows.", technologies: ["JavaScript", "PHP", "Ext JS", "Firebird SQL"] },
];

export const education: EducationEntry[] = [{ id: "computer-science-degree", qualification: "Bachelor of Science in Computer Science", institution: "Polytechnic University of the Philippines", period: "2012 – 2016" }];
