import { MARQUEE_ROW_1, MARQUEE_ROW_2 } from "../data/portfolio";

export function TechMarquee() {
  return (
    <div
      aria-label="Công nghệ sử dụng"
      className="marquee-wrapper relative overflow-hidden border-y border-slate-200/80 bg-slate-100/60 py-7 backdrop-blur-sm dark:border-slate-800/70 dark:bg-slate-950/60"
    >
      {/* Left/Right Soft Fade Masks */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-[#f8fafc] to-transparent dark:from-[#050816] sm:w-28"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-[#f8fafc] to-transparent dark:from-[#050816] sm:w-28"
      />

      <div className="flex flex-col gap-3">
        <div className="marquee-track">
          {[...MARQUEE_ROW_1, ...MARQUEE_ROW_1].map((item, idx) => (
            <span
              key={`r1-${idx}`}
              className="inline-flex items-center gap-2 rounded-full border border-slate-200/90 bg-white/90 px-4 py-1.5 font-mono text-xs font-semibold text-slate-700 shadow-xs transition hover:border-indigo-400 hover:text-indigo-600 dark:border-slate-800 dark:bg-slate-900/90 dark:text-slate-200 dark:hover:border-cyan-400/60 dark:hover:text-cyan-300"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-indigo-500 dark:bg-cyan-400" />
              {item}
            </span>
          ))}
        </div>

        <div className="marquee-track-reverse">
          {[...MARQUEE_ROW_2, ...MARQUEE_ROW_2].map((item, idx) => (
            <span
              key={`r2-${idx}`}
              className="inline-flex items-center gap-2 rounded-full border border-slate-200/90 bg-white/90 px-4 py-1.5 font-mono text-xs font-semibold text-slate-700 shadow-xs transition hover:border-violet-400 hover:text-violet-600 dark:border-slate-800 dark:bg-slate-900/90 dark:text-slate-200 dark:hover:border-violet-400/60 dark:hover:text-violet-300"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-violet-500 dark:bg-violet-400" />
              {item}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
