import { cn } from "../../lib/cn";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  level?: "h2" | "h3";
  className?: string;
}

export function SectionHeading({ eyebrow, title, description, level = "h2", className }: SectionHeadingProps) {
  const Heading = level;
  return (
    <div className={cn("max-w-2xl", className)}>
      {eyebrow && <p className="text-sm font-semibold uppercase tracking-[0.16em] text-accent">{eyebrow}</p>}
      <Heading className="mt-2 text-2xl font-bold tracking-tight text-ink sm:text-3xl">{title}</Heading>
      {description && <p className="mt-3 text-base leading-7 text-muted">{description}</p>}
    </div>
  );
}
