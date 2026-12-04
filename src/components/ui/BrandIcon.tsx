import type { SVGProps } from "react";

export type BrandIconName = "github" | "linkedin" | "youtube" | "email" | "jobstreet";

export function BrandIcon({ name, ...props }: SVGProps<SVGSVGElement> & { name: BrandIconName }) {
  if (name === "email") return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" {...props}><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m4 7 8 6 8-6" /></svg>;
  if (name === "linkedin") return <svg viewBox="0 0 24 24" fill="currentColor" {...props}><path d="M5.2 3.5A2.2 2.2 0 1 1 5.2 7.9a2.2 2.2 0 0 1 0-4.4ZM3.4 9.5H7v11.1H3.4V9.5Zm5.9 0h3.4V11h.1c.5-.9 1.7-1.9 3.6-1.9 3.8 0 4.5 2.4 4.5 5.5v6h-3.6v-5.3c0-1.3 0-3-1.9-3s-2.2 1.4-2.2 2.9v5.4H9.3V9.5Z" /></svg>;
  if (name === "youtube") return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" {...props}><path d="M21.3 7.2a2.7 2.7 0 0 0-1.9-1.9C17.7 4.8 12 4.8 12 4.8s-5.7 0-7.4.5a2.7 2.7 0 0 0-1.9 1.9C2.2 8.9 2.2 12 2.2 12s0 3.1.5 4.8a2.7 2.7 0 0 0 1.9 1.9c1.7.5 7.4.5 7.4.5s5.7 0 7.4-.5a2.7 2.7 0 0 0 1.9-1.9c.5-1.7.5-4.8.5-4.8s0-3.1-.5-4.8Z" /><path d="m10 15.5 5-3.5-5-3.5v7Z" fill="currentColor" stroke="none" /></svg>;
  if (name === "jobstreet") return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" {...props}><rect x="4" y="7" width="16" height="13" rx="2" /><path d="M8 7V5.8A1.8 1.8 0 0 1 9.8 4h4.4A1.8 1.8 0 0 1 16 5.8V7M4 11h16M9 14h6" /></svg>;
  return <svg viewBox="0 0 24 24" fill="currentColor" {...props}><path d="M12 .5a11.5 11.5 0 0 0-3.6 22.4c.6.1.8-.3.8-.6v-2.2c-3.2.7-3.9-1.4-3.9-1.4-.5-1.3-1.3-1.6-1.3-1.6-1-.7.1-.7.1-.7 1.1.1 1.7 1.1 1.7 1.1 1 .1.1.2.1.2 1.8 1.2 3.2.9 4 .7.1-.7.4-1.2.7-1.5-2.8-.3-5.8-1.4-5.8-6.3 0-1.4.5-2.5 1.2-3.4-.1-.3-.5-1.6.1-3.3 0 0 1-.3 3.4 1.3a11.8 11.8 0 0 1 6.2 0c2.4-1.6 3.4-1.3 3.4-1.3.6 1.7.2 3 .1 3.3.8.9 1.2 2 1.2 3.4 0 4.9-3 6-5.8 6.3.5.4.8 1.1.8 2.2v3.2c0 .3.2.7.8.6A11.5 11.5 0 0 0 12 .5Z" /></svg>;
}
