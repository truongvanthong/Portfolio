import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Download, FileText, Info, Loader2, X } from "lucide-react";
import { PROFILE } from "../data/portfolio";

interface CvModalProps {
  open: boolean;
  onClose: () => void;
}

export function CvModal({ open, onClose }: CvModalProps) {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const fallbackTimer = window.setTimeout(() => setLoaded(true), 2000);
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.clearTimeout(fallbackTimer);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          role="dialog"
          aria-modal="true"
          aria-labelledby="cv-modal-title"
          className="fixed inset-0 z-[100] flex items-center justify-center p-2.5 sm:p-5"
        >
          {/* Backdrop */}
          <div
            onClick={onClose}
            className="absolute inset-0 bg-slate-950/75 backdrop-blur-md"
          />

          {/* Dialog */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 12 }}
            transition={{ type: "spring", stiffness: 320, damping: 28 }}
            className="relative z-10 flex h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-2xl dark:border-slate-800 dark:bg-slate-950"
          >
            {/* Header */}
            <div className="flex items-center justify-between gap-3 border-b border-slate-200 px-4 py-3.5 dark:border-slate-800 sm:px-5">
              <div className="flex min-w-0 items-center gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-600 via-violet-600 to-cyan-500 text-white shadow-md shadow-indigo-500/30">
                  <FileText className="h-5 w-5" />
                </span>
                <div className="min-w-0">
                  <h3
                    id="cv-modal-title"
                    className="truncate text-sm font-bold text-slate-900 dark:text-white sm:text-base"
                  >
                    CV — {PROFILE.name}
                  </h3>
                  <p className="hidden truncate font-mono text-xs text-slate-500 dark:text-slate-400 sm:block">
                    {PROFILE.degreeTitle} ({PROFILE.degreeEnglish}) · 1 trang A4
                  </p>
                </div>
              </div>

              <div className="flex shrink-0 items-center gap-2">
                <a
                  href={PROFILE.cvPdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  title="Mở PDF trong tab mới"
                  className="inline-flex h-9 items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3 text-xs font-semibold text-slate-700 transition hover:border-indigo-400 hover:text-indigo-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-cyan-400 dark:hover:text-cyan-300"
                >
                  <ArrowUpRight className="h-4 w-4" />
                  <span className="hidden sm:inline">Mở tab mới</span>
                </a>
                <a
                  href={PROFILE.cvPdfUrl}
                  download={PROFILE.cvDownloadName}
                  title="Tải xuống CV PDF"
                  className="btn-sheen inline-flex h-9 items-center gap-1.5 rounded-xl bg-gradient-to-r from-indigo-600 via-violet-600 to-cyan-600 px-3.5 text-xs font-semibold text-white shadow-sm transition hover:brightness-110"
                >
                  <Download className="h-4 w-4" />
                  <span className="hidden sm:inline">Tải PDF</span>
                </a>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Đóng xem trước CV"
                  title="Đóng (ESC)"
                  className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-slate-500 transition hover:border-rose-400 hover:bg-rose-500/10 hover:text-rose-500 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* PDF Body */}
            <div className="relative flex-1 bg-slate-900">
              {!loaded && (
                <div className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-3 bg-slate-900 text-sm text-slate-300">
                  <Loader2 className="h-7 w-7 animate-spin text-indigo-400" />
                  <span>Đang tải bản xem trước CV...</span>
                </div>
              )}
              <iframe
                src={`${PROFILE.cvPdfUrl}#view=FitH&navpanes=0`}
                onLoad={() => setLoaded(true)}
                title={`CV ${PROFILE.name}`}
                className="h-full w-full border-0 bg-slate-900"
              />
            </div>

            {/* Footer Helper */}
            <div className="flex items-center gap-2 border-t border-slate-200 bg-slate-50 px-4 py-2.5 text-xs text-slate-500 dark:border-slate-800 dark:bg-slate-900/90 dark:text-slate-400 sm:px-5">
              <Info className="h-3.5 w-3.5 shrink-0 text-indigo-500 dark:text-cyan-400" />
              <span>
                Bạn có thể phóng to, sao chép chữ hoặc nhấn link dự án trực tiếp trên CV. Trên di
                động, chọn <strong className="text-slate-700 dark:text-slate-200">Mở tab mới</strong>{" "}
                nếu trình duyệt không hỗ trợ nhúng PDF.
              </span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
