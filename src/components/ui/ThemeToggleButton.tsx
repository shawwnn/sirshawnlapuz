import type { Theme } from "../../lib/theme";

interface ThemeToggleButtonProps {
  theme: Theme;
  onToggle: () => void;
}

export function ThemeToggleButton({ theme, onToggle }: ThemeToggleButtonProps) {
  const isDark = theme === "dark";
  return <button type="button" aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"} aria-pressed={isDark} title={isDark ? "Switch to light theme" : "Switch to dark theme"} onClick={onToggle} className="grid h-11 w-11 place-items-center rounded-full border border-night-line text-night-muted transition-colors hover:bg-night-panel hover:text-night-text focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-sky">{isDark ? <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-5 w-5" aria-hidden="true"><circle cx="12" cy="12" r="4" /><path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32 1.41 1.41M2 12h2m16 0h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" /></svg> : <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-5 w-5" aria-hidden="true"><path d="M20.5 15.5A8.5 8.5 0 0 1 8.5 3.5 8.5 8.5 0 1 0 20.5 15.5Z" /></svg>}<span className="sr-only">{isDark ? "Light theme" : "Dark theme"}</span></button>;
}
