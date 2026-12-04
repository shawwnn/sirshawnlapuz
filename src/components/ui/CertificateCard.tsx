import { Button } from "./Button";
import type { Certificate } from "../../content/types";

interface CertificateCardProps {
  certificate: Certificate;
  onOpen: (certificate: Certificate) => void;
}

function DocumentIcon() {
  return <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-7 w-7"><path d="M7 3.75h7.2L19 8.55v11.7H7z" /><path d="M14 3.75v5h5M10 13h6M10 16.5h6" /></svg>;
}

export function CertificateCard({ certificate, onOpen }: CertificateCardProps) {
  return (
    <article className="group flex min-h-56 flex-col justify-between rounded-card border border-line-soft bg-surface p-5 shadow-sm transition-transform hover:-translate-y-1 sm:p-6">
      <div className="flex gap-4">
        <div className="grid h-16 w-16 shrink-0 place-items-center rounded-control border border-line bg-panel text-accent-strong"><DocumentIcon /><span className="text-[0.6rem] font-bold uppercase tracking-[0.16em]">PDF</span></div>
        <div className="min-w-0 flex-1">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent-strong">{certificate.kind === "collection" ? "Archive" : "Certificate"}</p>
          <h3 className="mt-2 text-lg font-semibold leading-6 tracking-tight">{certificate.title}</h3>
          {certificate.issuer && <p className="mt-2 text-sm text-muted">{certificate.issuer}</p>}
        </div>
      </div>
      <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-line-soft pt-4">
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-subtle">{certificate.period}{certificate.detail && ` · ${certificate.detail}`}</p>
        <Button type="button" variant="ghost" size="sm" onClick={() => onOpen(certificate)} className="px-0 text-accent-strong hover:bg-transparent hover:underline">View {certificate.kind === "collection" ? "archive" : "certificate"} <span aria-hidden="true" className="ml-2">↗</span></Button>
      </div>
    </article>
  );
}
