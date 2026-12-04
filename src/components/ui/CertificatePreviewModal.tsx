import { useEffect, useRef } from "react";
import type { Certificate } from "../../content/types";

interface CertificatePreviewModalProps {
  certificate: Certificate;
  onClose: () => void;
}

export function CertificatePreviewModal({ certificate, onClose }: CertificatePreviewModalProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => { if (event.key === "Escape") onClose(); };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", handleKeyDown);
    closeButtonRef.current?.focus();
    return () => { document.body.style.overflow = previousOverflow; document.removeEventListener("keydown", handleKeyDown); };
  }, [onClose]);

  return <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm sm:p-8" role="presentation" onMouseDown={event => { if (event.target === event.currentTarget) onClose(); }}>
    <section role="dialog" aria-modal="true" aria-labelledby="certificate-preview-title" className="flex max-h-[92vh] w-full max-w-6xl flex-col overflow-hidden rounded-card border border-line bg-panel shadow-2xl">
      <header className="flex items-start justify-between gap-4 border-b border-line-soft p-4 sm:p-5"><div><p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent">Certificate preview</p><h2 id="certificate-preview-title" className="mt-2 text-lg font-semibold">{certificate.title}</h2><p className="mt-1 text-sm text-muted">{certificate.issuer ?? certificate.detail ?? "Owner-supplied PDF"}</p></div><button ref={closeButtonRef} type="button" onClick={onClose} aria-label="Close certificate preview" className="grid h-10 w-10 shrink-0 place-items-center rounded-control border border-line text-xl text-muted hover:bg-accent-soft hover:text-ink">×</button></header>
      <div className="min-h-0 flex-1 bg-slate-100 p-2 sm:p-4"><iframe src={`${certificate.pdfUrl}#view=FitH`} title={`${certificate.title} PDF preview`} className="h-[70vh] min-h-[24rem] w-full rounded-control bg-white" /></div>
      <footer className="flex flex-wrap items-center justify-between gap-3 border-t border-line-soft p-4"><p className="text-xs text-subtle">{certificate.pageCount ? `${certificate.pageCount} pages` : "PDF document"}</p><a href={certificate.pdfUrl} target="_blank" rel="noopener noreferrer" className="text-sm font-semibold text-accent-strong hover:underline">Open PDF in new tab <span aria-hidden="true">↗</span></a></footer>
    </section>
  </div>;
}
