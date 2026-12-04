import type { FeaturedProject } from "../../content/types";

interface ProjectPreviewProps {
  project: FeaturedProject;
}

export function ProjectPreview({ project }: ProjectPreviewProps) {
  return (
    <div className="relative aspect-[16/10] overflow-hidden bg-night">
      <img src={project.coverImage.src} alt={project.coverImage.alt} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]" />
      <div className="absolute inset-0 bg-gradient-to-t from-night/80 via-transparent to-night/10" />
      <div className="absolute inset-x-0 bottom-0 flex items-center justify-between px-5 pb-4 text-xs font-semibold uppercase tracking-[0.16em] text-night-text sm:px-6"><span>Project preview</span><span>0{project.displayOrder}</span></div>
    </div>
  );
}
