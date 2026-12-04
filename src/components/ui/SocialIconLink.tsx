import { BrandIcon, type BrandIconName } from "./BrandIcon";

interface SocialIconLinkProps {
  label: string;
  url: string;
  icon: BrandIconName;
}

export function SocialIconLink({ label, url, icon }: SocialIconLinkProps) {
  return <a href={url} target="_blank" rel="noopener noreferrer" aria-label={label} title={label} className="grid h-14 w-14 place-items-center rounded-full border border-night-line text-night-muted transition-colors hover:border-sky hover:bg-night-panel hover:text-sky focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-sky"><BrandIcon name={icon} aria-hidden="true" className="h-6 w-6" /><span className="sr-only">{label}</span></a>;
}
