import { Link } from "react-router-dom";

export default function NotFoundPage() {
  return (
    <main id="main" className="grid min-h-screen place-items-center bg-surface px-5 text-center text-ink">
      <div>
        <p className="text-sm font-semibold uppercase tracking-[0.16em] text-accent">Page not found</p>
        <h1 className="mt-3 text-4xl font-semibold tracking-tight">That page does not exist.</h1>
        <p className="mt-4 max-w-md text-muted">The link may be outdated or the project may not be available yet.</p>
        <Link to="/" className="mt-8 inline-flex min-h-12 items-center justify-center rounded-control bg-accent px-5 text-sm font-semibold text-white hover:bg-accent-strong">Return to portfolio</Link>
      </div>
    </main>
  );
}
