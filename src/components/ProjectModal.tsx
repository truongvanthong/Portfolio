import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  BookOpen,
  CheckCircle2,
  Cpu,
  Github,
  Lightbulb,
  Target,
  X,
} from "lucide-react";
import type { ProjectItem } from "../data/portfolio";

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-6"
        >
          <div
            onClick={onClose}
            className="absolute inset-0 bg-slate-950/75 backdrop-blur-md"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 12 }}
            transition={{ type: "spring", stiffness: 320, damping: 28 }}
            className="relative z-10 flex max-h-[88vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl dark:border-slate-800 dark:bg-slate-950"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4 border-b border-slate-200 px-5 py-4 dark:border-slate-800 sm:px-6">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full bg-indigo-500/12 px-2.5 py-0.5 font-mono text-[11px] font-bold text-indigo-600 dark:bg-indigo-500/20 dark:text-cyan-300">
                    {project.category}
                  </span>
                  {project.period && (
                    <span className="font-mono text-xs text-slate-500 dark:text-slate-400">
                      {project.period}
                    </span>
                  )}
                </div>
                <h3
                  id="project-modal-title"
                  className="mt-1.5 text-xl font-extrabold text-slate-900 dark:text-white sm:text-2xl"
                >
                  {project.title}
                </h3>
                <p className="text-sm text-slate-500 dark:text-slate-400">{project.subtitle}</p>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Đóng chi tiết dự án"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-slate-500 transition hover:border-rose-400 hover:bg-rose-500/10 hover:text-rose-500 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Scrollable Body */}
            <div className="space-y-5 overflow-y-auto px-5 py-5 sm:px-6">
              {/* Metrics Pills */}
              <div className="flex flex-wrap gap-2">
                {project.metrics.map((m) => (
                  <span
                    key={m}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-emerald-500/25 bg-emerald-500/10 px-3 py-1 font-mono text-xs font-semibold text-emerald-700 dark:text-emerald-300"
                  >
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    {m}
                  </span>
                ))}
              </div>

              {/* Problem */}
              <div className="rounded-xl border border-slate-200/80 bg-slate-50/80 p-4 dark:border-slate-800/80 dark:bg-slate-900/60">
                <div className="mb-1.5 flex items-center gap-2 font-mono text-xs font-bold tracking-wider text-indigo-600 uppercase dark:text-cyan-400">
                  <Target className="h-4 w-4" />
                  Bài toán thực tế
                </div>
                <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                  {project.problem}
                </p>
              </div>

              {/* Architecture */}
              <div className="rounded-xl border border-slate-200/80 bg-slate-50/80 p-4 dark:border-slate-800/80 dark:bg-slate-900/60">
                <div className="mb-1.5 flex items-center gap-2 font-mono text-xs font-bold tracking-wider text-violet-600 uppercase dark:text-violet-400">
                  <Cpu className="h-4 w-4" />
                  Kiến trúc &amp; Giải pháp kỹ thuật
                </div>
                <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                  {project.architecture}
                </p>
              </div>

              {/* Engineering Highlights */}
              <div>
                <div className="mb-2.5 flex items-center gap-2 font-mono text-xs font-bold tracking-wider text-emerald-600 uppercase dark:text-emerald-400">
                  <Lightbulb className="h-4 w-4" />
                  Điểm nổi bật &amp; Kết quả kiểm chứng
                </div>
                <ul className="space-y-2 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                  {project.highlights.map((item) => (
                    <li key={item} className="relative pl-5">
                      <span className="absolute top-2 left-0 h-2 w-2 rounded-full bg-gradient-to-r from-indigo-500 to-cyan-400" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Tech Stack */}
              <div>
                <div className="mb-2 font-mono text-xs font-bold tracking-wider text-slate-500 uppercase dark:text-slate-400">
                  Tech Stack
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="rounded-lg border border-slate-200 bg-slate-100 px-2.5 py-1 font-mono text-xs font-medium text-slate-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Footer Links */}
            <div className="flex flex-wrap items-center gap-3 border-t border-slate-200 bg-slate-50 px-5 py-3.5 dark:border-slate-800 dark:bg-slate-900/90 sm:px-6">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-sheen inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-indigo-600 via-violet-600 to-cyan-600 px-4 py-2 text-xs font-semibold text-white shadow-sm sm:text-sm"
                >
                  <span>{project.liveLabel || "Live Demo"}</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              )}
              {project.apiUrl && (
                <a
                  href={project.apiUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-700 transition hover:border-indigo-400 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-200 sm:text-sm"
                >
                  <BookOpen className="h-4 w-4" />
                  <span>Swagger API</span>
                </a>
              )}
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-700 transition hover:border-indigo-400 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-200 sm:text-sm"
              >
                <Github className="h-4 w-4" />
                <span>Xem mã nguồn GitHub</span>
              </a>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
