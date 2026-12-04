import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Badge } from "../components/ui/Badge";
import { Card } from "../components/ui/Card";
import { SectionHeading } from "../components/ui/SectionHeading";
import { SocialIconLink } from "../components/ui/SocialIconLink";
import { DownloadIcon } from "../components/ui/DownloadIcon";
import { ThemeToggleButton } from "../components/ui/ThemeToggleButton";
import { BrandIcon, type BrandIconName } from "../components/ui/BrandIcon";
import { ProjectPreview } from "../components/ui/ProjectPreview";
import { CertificateCard } from "../components/ui/CertificateCard";
import { CertificatePreviewModal } from "../components/ui/CertificatePreviewModal";
import { certificates, education, experience, featuredProjects, profile, skillGroups, socialLinks } from "../content";
import type { Certificate } from "../content/types";
import type { Theme } from "../lib/theme";

const navItems = [
  { href: "#about", label: "About" },
  { href: "#projects", label: "Projects" },
  { href: "#experience", label: "Experience" },
  { href: "#skills", label: "Skills" },
  { href: "#education", label: "Education" },
  { href: "#certificates", label: "Certificates" },
  { href: "#contact", label: "Contact" },
];

const actionLink = "inline-flex min-h-12 items-center justify-center rounded-control px-6 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-sky";
const socialIconByLabel: Record<string, BrandIconName> = { GitHub: "github", LinkedIn: "linkedin", JobStreet: "jobstreet", YouTube: "youtube" };
export default function HomePage() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [selectedCertificate, setSelectedCertificate] = useState<Certificate | null>(null);
  const [theme, setTheme] = useState<Theme>(() => document.documentElement.dataset.theme === "light" ? "light" : "dark");

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try {
      window.localStorage.setItem("portfolio-theme", theme);
    } catch {
      // Keep the selected theme for the current session when storage is unavailable.
    }
  }, [theme]);

  const resumeButton = theme === "dark" ? "bg-night-text text-night-foreground" : "bg-night-foreground text-white";
  const brandMark = theme === "dark" ? "bg-night-text text-night-foreground" : "bg-night-foreground text-white";

  return (
    <div className="min-h-screen bg-surface text-ink">
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-control focus:bg-night-foreground focus:px-4 focus:py-3 focus:text-night-text">Skip to content</a>

      <header className="sticky top-0 z-20 border-b border-night-line bg-night/95 text-night-text backdrop-blur">
        <nav aria-label="Primary" className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-5 py-3 sm:px-8">
          <a href="#top" className="flex items-center gap-3 font-semibold tracking-tight"><span className={`grid h-9 w-9 place-items-center rounded-full text-xs font-medium ${brandMark}`}>SL</span><span>Shawn Lapuz</span></a>
          <button type="button" aria-expanded={menuOpen} aria-controls="primary-links" onClick={() => setMenuOpen(open => !open)} className="min-h-10 rounded-control border border-night-line px-3 text-sm font-semibold sm:hidden">Menu</button>
          <ul id="primary-links" className={`${menuOpen ? "flex" : "hidden"} order-3 w-full flex-col gap-1 border-t border-night-line pt-3 sm:order-none sm:flex sm:w-auto sm:flex-row sm:items-center sm:border-0 sm:pt-0`}>{navItems.map(item => <li key={item.href}><a href={item.href} onClick={() => setMenuOpen(false)} className="flex min-h-10 items-center rounded-control px-3 text-sm text-night-muted hover:bg-night-panel hover:text-night-text">{item.label}</a></li>)}</ul>
          <a href={profile.resumeUrl} target="_blank" rel="noopener noreferrer" className={`hidden min-h-11 items-center gap-3 rounded-control px-4 text-sm font-semibold hover:bg-sky lg:inline-flex ${resumeButton}`}><DownloadIcon className="h-5 w-5" />View résumé</a>
          <ThemeToggleButton theme={theme} onToggle={() => setTheme(current => current === "dark" ? "light" : "dark")} />
        </nav>
      </header>

      <main id="main" tabIndex={-1} className="outline-none">
        <section id="top" className="hero-gradient relative overflow-hidden text-night-text">
          <div className="mx-auto grid min-h-[calc(100svh-4.5rem)] max-w-7xl items-center gap-12 px-5 py-12 sm:px-8 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16 lg:py-16">
            <div className="order-1 lg:order-1">
              <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-sky"><span className="h-2.5 w-2.5 rounded-full bg-sky" />Software developer · AI-assisted development</p>
              <h1 className="mt-8 max-w-3xl text-5xl font-semibold leading-[0.98] tracking-[-0.045em] sm:text-6xl">Hi, I’m Shawn.</h1>
              <p className="mt-5 max-w-2xl text-3xl font-medium leading-tight tracking-[-0.03em] sm:text-4xl">Let’s build something <span className="font-serif italic text-sky">worth using.</span></p>
              <p className="mt-7 max-w-xl text-lg leading-8 text-night-muted">A full-stack developer focused on practical web applications, workflow automation, internal systems, and AI-assisted software development.</p>
              <div className="mt-9 flex flex-wrap gap-3"><a href="#projects" className={`${actionLink} bg-sky text-night hover:bg-sky-strong`}>View projects <span aria-hidden="true" className="ml-3 text-lg">↗</span></a><a href={`mailto:${profile.email}`} className={`${actionLink} border border-night-line text-night-text hover:bg-night-panel`}>Let’s connect</a></div>
              <div className="mt-10 grid max-w-xl gap-4 border-t border-night-line pt-6 text-sm sm:grid-cols-2"><div><p className="uppercase tracking-[0.16em] text-night-muted">Location</p><p className="mt-2 font-medium">{profile.location}</p></div><div><p className="uppercase tracking-[0.16em] text-night-muted">Working across</p><p className="mt-2 font-medium">React · Node.js · Python</p></div></div>
              <div className="mt-6 flex flex-wrap items-center gap-4"><SocialIconLink label="GitHub" url={socialLinks.find(link => link.label === "GitHub")!.url} icon="github" /><SocialIconLink label="LinkedIn" url={socialLinks.find(link => link.label === "LinkedIn")!.url} icon="linkedin" /><SocialIconLink label="YouTube" url={socialLinks.find(link => link.label === "YouTube")!.url} icon="youtube" /><SocialIconLink label="Email" url={`mailto:${profile.email}`} icon="email" /><a href={profile.resumeUrl} target="_blank" rel="noopener noreferrer" className={`inline-flex min-h-12 items-center gap-3 rounded-control px-5 text-sm font-semibold transition-colors hover:bg-sky hover:text-night-foreground focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-sky ${resumeButton}`}><DownloadIcon className="h-5 w-5" />View résumé</a></div>
            </div>

            <div className="order-2 mx-auto w-full max-w-xl lg:order-2 lg:rotate-1"><div className="relative border border-night-line bg-night-panel p-3 shadow-2xl shadow-black/20"><div className="pointer-events-none absolute -inset-2 -z-10 border border-sky/20" /><div className="relative overflow-hidden"><img src={profile.photo.src} alt={profile.photo.alt} width="1229" height="1280" className="aspect-[4/5] w-full object-cover object-top lg:h-[34rem] lg:aspect-auto" /><div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-night via-night/60 to-transparent px-5 pb-5 pt-24 text-right"><p className="text-xs font-semibold uppercase tracking-[0.18em] text-sky">Let’s solve your problem.</p></div></div></div></div>
          </div>
        </section>

        <section id="about" aria-labelledby="about-heading" className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-24"><SectionHeading eyebrow="Profile" title="Practical software, thoughtfully built." description={profile.formalName} /><div className="mt-8 grid gap-5 text-lg leading-8 text-muted md:grid-cols-2">{profile.biography.map(paragraph => <p key={paragraph}>{paragraph}</p>)}</div></section>

        <section id="projects" aria-labelledby="projects-heading" className="border-y border-line-soft bg-panel"><div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-24"><div className="flex flex-wrap items-end justify-between gap-5"><div><p className="text-sm font-semibold uppercase tracking-[0.16em] text-accent">Selected work</p><h2 id="projects-heading" className="mt-2 text-4xl font-semibold tracking-tight sm:text-5xl">Project explorer</h2></div><p className="text-sm font-semibold uppercase tracking-[0.16em] text-subtle">{featuredProjects.length} projects</p></div><p className="mt-5 max-w-2xl text-base leading-7 text-muted">A closer look at practical applications, asynchronous integrations, and processing systems built to solve specific problems.</p><div className="mt-10 grid gap-6 lg:grid-cols-3">{featuredProjects.map(project => <article key={project.id} className="group overflow-hidden rounded-card border border-line-soft bg-surface shadow-sm transition-transform hover:-translate-y-1"><ProjectPreview project={project} /><div className="flex min-h-[20rem] flex-col p-5 sm:p-6"><p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent-strong">{project.status}</p><h3 className="mt-4 text-2xl font-semibold tracking-tight">{project.title}</h3><p className="mt-3 flex-1 text-sm leading-7 text-muted">{project.description}</p><div className="mt-5 flex flex-wrap gap-2">{project.technologies.slice(0, 5).map(technology => <Badge key={technology}>{technology}</Badge>)}</div><div className="mt-6 border-t border-line-soft pt-5"><Link to={`/projects/${project.id}`} className="text-sm font-semibold text-accent-strong hover:underline">View details <span aria-hidden="true">→</span></Link></div></div></article>)}</div></div></section>

        <section id="experience" aria-labelledby="experience-heading" className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-24"><SectionHeading eyebrow="Background" title="Professional experience" /><ol className="mt-8 space-y-6 border-l border-line pl-5 sm:pl-8">{experience.map(entry => <li key={entry.id} className="relative"><span className="absolute -left-[1.7rem] top-1.5 h-3 w-3 rounded-full border-2 border-surface bg-accent sm:-left-[2.05rem]" /><Card className="p-5"><div className="flex flex-wrap items-baseline justify-between gap-2"><h3 className="text-lg font-semibold">{entry.role}</h3><p className="text-sm font-medium text-subtle">{entry.period}</p></div><p className="mt-1 font-medium text-accent-strong">{entry.organization}</p><p className="mt-3 leading-7 text-muted">{entry.summary}</p>{entry.technologies && <div className="mt-4 flex flex-wrap gap-2">{entry.technologies.map(technology => <Badge key={technology}>{technology}</Badge>)}</div>}</Card></li>)}</ol></section>

        <section id="skills" aria-labelledby="skills-heading" className="border-y border-line-soft bg-panel"><div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-24"><SectionHeading eyebrow="Capabilities" title="Technical skills" description="Color shows how often I currently use each technology, rather than ranking one skill as better than another." /><div className="mt-6 flex flex-wrap gap-x-5 gap-y-3 text-xs text-muted" aria-label="Skill usage legend"><span className="inline-flex items-center gap-2"><Badge tone="accent">Mostly used</Badge><span>Primary working tools</span></span><span className="inline-flex items-center gap-2"><Badge tone="muted-accent">Mid-level use</Badge><span>Used regularly in selected work</span></span><span className="inline-flex items-center gap-2"><Badge tone="neutral">Seldom used</Badge><span>Occasional or prior-use tools</span></span></div><div className="mt-8 grid gap-4 md:grid-cols-2">{skillGroups.map(group => <Card key={group.id} className="p-5"><h3 className="font-semibold">{group.title}</h3><div className="mt-4 flex flex-wrap gap-2">{group.items.map(item => <Badge key={item.name} tone={item.status === "frequent" ? "accent" : item.status === "moderate" ? "muted-accent" : "neutral"}>{item.name}</Badge>)}</div></Card>)}</div></div></section>

        <section id="education" aria-labelledby="education-heading" className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-24"><SectionHeading eyebrow="Education" title="Academic background" /><div className="mt-8 grid gap-4">{education.map(entry => <Card key={entry.id} className="p-5"><div className="flex flex-wrap items-baseline justify-between gap-2"><h3 className="text-lg font-semibold">{entry.qualification}</h3><p className="text-sm font-medium text-subtle">{entry.period}</p></div><p className="mt-2 text-muted">{entry.institution}</p></Card>)}</div></section>

        <section id="certificates" aria-labelledby="certificates-heading" className="border-y border-line-soft bg-panel"><div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-24"><div className="flex flex-wrap items-end justify-between gap-5"><div><p className="text-sm font-semibold uppercase tracking-[0.16em] text-accent">Continuous learning</p><h2 id="certificates-heading" className="mt-2 text-4xl font-semibold tracking-tight sm:text-5xl">Certifications &amp; training</h2></div><p className="text-sm font-semibold uppercase tracking-[0.16em] text-subtle">{certificates.length} viewable PDFs</p></div><p className="mt-5 max-w-2xl text-base leading-7 text-muted">Owner-supplied certificates and training records. Select a card to review its PDF without leaving the portfolio.</p><div className="mt-10 grid gap-5 lg:grid-cols-3">{certificates.map(certificate => <CertificateCard key={certificate.id} certificate={certificate} onOpen={setSelectedCertificate} />)}</div></div></section>

        <section id="contact" aria-labelledby="contact-heading" className="border-t border-line-soft bg-panel"><div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-24"><SectionHeading eyebrow="Contact" title="Hello, let’s grab some coffee and talk!" description="For professional opportunities, software projects, and practical workflow automation discussions." /><div className="mt-8 grid gap-4 sm:grid-cols-2"><Card className="p-5"><p className="text-sm font-semibold uppercase tracking-[0.16em] text-subtle">Email</p><a href={`mailto:${profile.email}`} className="mt-2 inline-block text-lg font-semibold text-accent-strong underline-offset-4 hover:underline">{profile.email}</a><p className="mt-3 text-muted">{profile.location}</p></Card><Card className="p-5"><p className="text-sm font-semibold uppercase tracking-[0.16em] text-subtle">Professional links</p><ul className="mt-4 flex flex-wrap gap-3">{socialLinks.map(link => <li key={link.label}><a href={link.url} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-10 items-center gap-2 rounded-control border border-line-soft bg-surface px-3 text-sm font-semibold text-accent-strong transition-colors hover:border-accent-soft hover:bg-accent-soft focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-accent"><BrandIcon name={socialIconByLabel[link.label]} aria-hidden="true" className="h-5 w-5" /><span>{link.label}</span></a></li>)}</ul></Card></div></div></section>
      </main>
      {selectedCertificate && <CertificatePreviewModal certificate={selectedCertificate} onClose={() => setSelectedCertificate(null)} />}
      <footer className="border-t border-line-soft px-5 py-10 text-xs font-semibold uppercase tracking-[0.12em] text-subtle sm:px-8"><div className="mx-auto grid max-w-7xl gap-5 sm:grid-cols-3 sm:items-center"><p>© {new Date().getFullYear()} {profile.formalName}</p><p className="sm:text-center">Designed &amp; built with intention <span aria-hidden="true" className="ml-2 text-accent">●</span></p><a href="#top" aria-label="Back to top" className="transition-colors hover:text-ink sm:text-right">Back to top ↑</a></div></footer>
    </div>
  );
}
