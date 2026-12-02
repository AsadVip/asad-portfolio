import { Download, ExternalLink, X } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useEffect } from 'react';
import { siteData } from '../data/site';

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
}

export function ResumeModal({ open, onClose }: ResumeModalProps) {
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="resume-modal-title"
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-[70] flex items-center justify-center bg-black/80 p-3 backdrop-blur-md sm:p-6"
        >
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            onClick={(event) => event.stopPropagation()}
            className="flex w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-white/15 bg-[#0D0D11] shadow-2xl sm:rounded-3xl"
          >
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 px-4 py-3.5 sm:px-6 sm:py-4">
              <div>
                <p className="text-[10px] font-bold tracking-[0.2em] text-[#A855F7] uppercase">
                  Curriculum Vitae · PDF
                </p>
                <h3
                  id="resume-modal-title"
                  className="font-display text-base font-extrabold tracking-tight text-white sm:text-lg"
                >
                  {siteData.resume.title}
                </h3>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <a
                  href={siteData.resume.pdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-9 items-center gap-1.5 rounded-full border border-white/20 bg-white/[0.04] px-3.5 py-1.5 text-xs font-semibold text-white transition-colors hover:border-white/45"
                >
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Open in New Tab</span>
                </a>

                <a
                  href={siteData.resume.pdfUrl}
                  download={siteData.resume.downloadFileName}
                  className="pill-cta-vivid inline-flex min-h-9 items-center gap-1.5 rounded-full px-4 py-1.5 font-display text-xs font-extrabold tracking-[0.12em] text-white uppercase"
                >
                  <Download className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Download PDF</span>
                </a>

                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close resume preview"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-white transition-colors hover:border-[#A855F7]"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="bg-[#16161C] p-3 sm:p-5">
              <iframe
                src={siteData.resume.pdfUrl}
                title="Asad Chaudhary Resume PDF"
                className="h-[72vh] w-full rounded-xl border border-white/10 bg-white"
              />
              <p className="mt-2.5 text-center text-xs text-[#A5A5A5]">
                If your browser does not render embedded PDFs, use{' '}
                <a
                  href={siteData.resume.pdfUrl}
                  download={siteData.resume.downloadFileName}
                  className="font-semibold text-white underline underline-offset-4 hover:text-[#C084FC]"
                >
                  Download PDF
                </a>{' '}
                or{' '}
                <a
                  href={siteData.resume.pdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-white underline underline-offset-4 hover:text-[#C084FC]"
                >
                  Open in New Tab
                </a>
                .
              </p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
