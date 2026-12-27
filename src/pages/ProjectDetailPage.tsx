import { BrandMark } from "../components/ui/BrandMark";
import { Link, useParams } from "react-router-dom";
import { Badge } from "../components/ui/Badge";
import { Card } from "../components/ui/Card";
import { featuredProjects } from "../content";
import NotFoundPage from "./NotFoundPage";

export default function ProjectDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const project = featuredProjects.find(item => item.id === slug);

  if (!project) return <NotFoundPage />;

  return (
    <div className="min-h-screen bg-surface text-ink">
      <header className="border-b border-line-soft bg-surface/95 backdrop-blur">
        <nav aria-label="Project navigation" className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-4 sm:px-8">
          <Link to="/" className="flex items-center gap-3 font-semibold tracking-tight"><BrandMark />Shawn Lapuz</Link>
          <Link to="/#projects" className="text-sm font-semibold text-accent-strong hover:underline">Back to projects</Link>
        </nav>
      </header>

      <main id="main">
        <section className="hero-gradient border-b border-line-soft">
          <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-24">
            <Link to="/#projects" className="text-sm font-semibold text-accent-strong hover:underline">← Featured projects</Link>
            <div className="mt-8 grid items-center gap-10 lg:grid-cols-[1fr_0.9fr]">
              <div className="max-w-4xl">
                <Badge tone="accent">{project.status}</Badge>
                <h1 className="mt-5 text-4xl font-semibold tracking-tight text-night-text sm:text-6xl">{project.title}</h1>
                <p className="mt-4 text-xl font-medium text-sky sm:text-2xl">{project.subtitle}</p>
                <p className="mt-6 max-w-3xl text-lg leading-8 text-night-muted">{project.description}</p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <a href={project.liveDemoUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center justify-center rounded-control bg-sky px-5 text-sm font-semibold text-night-foreground hover:bg-sky-strong">Open live demo ↗</a>
                  <a href={project.repositoryUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center justify-center rounded-control border border-night-line px-5 text-sm font-semibold text-night-text hover:bg-night-panel">View repository ↗</a>
                </div>
              </div>
              <div className="overflow-hidden rounded-card border border-night-line bg-night-panel p-2 shadow-2xl shadow-black/20"><img src={project.coverImage.src} alt={project.coverImage.alt} className="aspect-[16/10] w-full rounded-control object-cover" /></div>
            </div>
          </div>
        </section>

        {project.screenshots && project.screenshots.length > 0 && <section aria-labelledby="gallery-heading" className="border-b border-line-soft bg-panel"><div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-24"><p className="text-sm font-semibold uppercase tracking-[0.16em] text-accent">Interface gallery</p><h2 id="gallery-heading" className="mt-2 text-2xl font-bold tracking-tight sm:text-3xl">Project in use</h2><div className="mt-8 grid items-start gap-6 lg:grid-cols-2">{project.screenshots.map(screenshot => { const isPortrait = screenshot.orientation === "portrait"; return <figure key={screenshot.src} className={`overflow-hidden rounded-card border border-line-soft bg-surface ${isPortrait ? "lg:max-w-[17rem] lg:justify-self-center" : ""}`}><div className={isPortrait ? "bg-night/5 p-2" : ""}><img src={screenshot.src} alt={screenshot.alt} className={isPortrait ? "h-auto w-full" : "aspect-[16/9] w-full object-cover object-top"} /></div>{screenshot.caption && <figcaption className="px-5 py-4 text-sm leading-6 text-muted">{screenshot.caption}</figcaption>}</figure>; })}</div></div></section>}

        <div className="mx-auto grid max-w-7xl gap-6 px-5 py-16 sm:px-8 lg:grid-cols-[1.2fr_0.8fr] lg:py-24">
          <section aria-labelledby="highlights-heading">
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-accent">Implementation</p>
            <h2 id="highlights-heading" className="mt-2 text-2xl font-bold tracking-tight sm:text-3xl">Engineering highlights</h2>
            <ul className="mt-8 grid gap-3 sm:grid-cols-2">
              {project.engineeringHighlights.map(highlight => <li key={highlight} className="rounded-card border border-line-soft bg-panel px-4 py-4 text-sm leading-6 text-muted">{highlight}</li>)}
            </ul>
          </section>

          <aside aria-labelledby="technology-heading">
            <Card className="p-5 lg:sticky lg:top-6">
              <p className="text-sm font-semibold uppercase tracking-[0.16em] text-subtle">Stack</p>
              <h2 id="technology-heading" className="mt-2 text-xl font-semibold">Technologies used</h2>
              <div className="mt-5 flex flex-wrap gap-2">{project.technologies.map(technology => <Badge key={technology}>{technology}</Badge>)}</div>
            </Card>
          </aside>
        </div>
      </main>

      <footer className="border-t border-line-soft px-5 py-6 text-center text-sm text-subtle sm:px-8">© {new Date().getFullYear()} Shawn Lapuz</footer>
    </div>
  );
}
