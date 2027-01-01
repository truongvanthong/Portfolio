import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  BookOpen,
  Bot,
  CheckCircle2,
  Cog,
  Database,
  Github,
  Layers,
  ShoppingCart,
  Sparkles,
  Star,
} from "lucide-react";
import { PIPELINE_STAGES, PROJECTS, type ProjectItem } from "../data/portfolio";
import { SectionHeading } from "./SectionHeading";
import { SpotlightCard } from "./SpotlightCard";

const PROJECT_ICONS: Record<ProjectItem["icon"], typeof Database> = {
  database: Database,
  gears: Cog,
  bot: Bot,
  cart: ShoppingCart,
  chart: BarChart3,
};

interface ProjectsSectionProps {
  onSelectProject: (project: ProjectItem) => void;
}

export function ProjectsSection({ onSelectProject }: ProjectsSectionProps) {
  const featured = PROJECTS.find((p) => p.featured);
  const others = PROJECTS.filter((p) => !p.featured);

  return (
    <section id="projects" className="relative py-22 sm:py-26">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="03 · Sản phẩm thực tế"
          title="Dự án tiêu biểu"
          subtitle="Từ kho dữ liệu Star Schema end-to-end có CI/CD & RAG Upload CV cho đến hệ thống nghiên cứu FAIR 2024 và ứng dụng web fullstack."
        />

        {/* Flagship Featured Project with Animated Border Beam & Live Pipeline Visualizer */}
        {featured && (
          <motion.div
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.6 }}
            className="mb-7"
          >
            <SpotlightCard beam className="overflow-hidden p-6 sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-600 via-violet-600 to-cyan-500 text-white shadow-lg shadow-indigo-500/30">
                    <Database className="h-6 w-6" />
                  </span>
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="inline-flex items-center gap-1 rounded-full bg-gradient-to-r from-indigo-600 to-violet-600 px-2.5 py-0.5 font-mono text-[11px] font-bold text-white">
                        <Star className="h-3 w-3 fill-current" />
                        DỰ ÁN NỔI BẬT
                      </span>
                      <span className="rounded-full border border-indigo-500/25 bg-indigo-500/10 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-indigo-600 dark:text-cyan-300">
                        {featured.category}
                      </span>
                    </div>
                    <h3 className="mt-1.5 text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
                      {featured.title}
                    </h3>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => onSelectProject(featured)}
                  className="inline-flex items-center gap-2 rounded-xl border border-indigo-500/30 bg-indigo-500/10 px-3.5 py-2 text-xs font-bold text-indigo-600 transition hover:bg-indigo-500 hover:text-white dark:border-cyan-400/30 dark:bg-cyan-500/10 dark:text-cyan-300 dark:hover:bg-cyan-500 dark:hover:text-slate-950"
                >
                  <Layers className="h-3.5 w-3.5" />
                  <span>Xem Case Study &amp; Kiến trúc</span>
                </button>
              </div>

              <p className="mt-4 max-w-4xl text-sm leading-relaxed text-slate-600 dark:text-slate-300 sm:text-base">
                {featured.shortDesc}
              </p>

              {/* Animated Live Architecture Pipeline Visualizer */}
              <div className="mt-6 rounded-2xl border border-slate-200/80 bg-slate-50/90 p-4 dark:border-slate-800/90 dark:bg-slate-950/70 sm:p-5">
                <div className="mb-3 flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-2 font-mono text-[11px] font-bold tracking-wider text-indigo-600 uppercase dark:text-cyan-400">
                    <Sparkles className="h-3.5 w-3.5" />
                    End-to-End Architecture Flow
                  </span>
                  <span className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
                    Automated Daily · 02:00 GMT+7
                  </span>
                </div>

                <div className="grid gap-3 md:grid-cols-5">
                  {PIPELINE_STAGES.map((stage, i) => (
                    <div key={stage.step} className="relative flex flex-col">
                      <div className="relative flex-1 rounded-xl border border-slate-200/90 bg-white/95 p-3 shadow-xs transition hover:-translate-y-0.5 hover:border-indigo-400/60 dark:border-slate-800 dark:bg-slate-900/90 dark:hover:border-cyan-400/50">
                        <div className="flex items-center justify-between">
                          <span
                            className={`inline-block rounded-md bg-gradient-to-r ${stage.accent} px-1.5 py-0.5 font-mono text-[10px] font-bold text-white`}
                          >
                            {stage.step}
                          </span>
                          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                        </div>
                        <div className="mt-2 text-xs font-bold text-slate-900 dark:text-white">
                          {stage.title}
                        </div>
                        <div className="mt-0.5 font-mono text-[10.5px] leading-snug text-slate-500 dark:text-slate-400">
                          {stage.detail}
                        </div>
                      </div>

                      {/* Animated Connector Bar on Desktop */}
                      {i < PIPELINE_STAGES.length - 1 && (
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute top-1/2 -right-3 hidden h-0.5 w-3 -translate-y-1/2 overflow-hidden bg-slate-300 dark:bg-slate-700 md:block"
                        >
                          <div
                            className="pipeline-packet h-full w-2 rounded-full bg-gradient-to-r from-indigo-400 to-cyan-300"
                            style={{ animationDelay: `${i * 0.35}s` }}
                          />
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Verified Metrics */}
              <div className="mt-5 flex flex-wrap gap-2.5">
                {featured.metrics.map((metric) => (
                  <span
                    key={metric}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-emerald-500/25 bg-emerald-500/8 px-3 py-1.5 font-mono text-xs font-semibold text-emerald-700 dark:text-emerald-300"
                  >
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    {metric}
                  </span>
                ))}
              </div>

              {/* Tech Stack */}
              <div className="mt-4 flex flex-wrap gap-1.5">
                {featured.tech.map((t) => (
                  <span
                    key={t}
                    className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 font-mono text-[11px] font-medium text-slate-700 dark:border-slate-800 dark:bg-slate-900/90 dark:text-slate-300"
                  >
                    {t}
                  </span>
                ))}
              </div>

              {/* Action Footer */}
              <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-slate-200/80 pt-5 dark:border-slate-800/80">
                {featured.liveUrl && (
                  <a
                    href={featured.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-sheen inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-indigo-600 via-violet-600 to-cyan-600 px-4.5 py-2.5 text-sm font-semibold text-white shadow-md shadow-indigo-500/30 transition hover:brightness-110"
                  >
                    <span className="relative flex h-2 w-2">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-300 opacity-80" />
                      <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                    </span>
                    <span>{featured.liveLabel}</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                )}
                {featured.apiUrl && (
                  <a
                    href={featured.apiUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:border-indigo-400 hover:text-indigo-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-cyan-400 dark:hover:text-cyan-300"
                  >
                    <BookOpen className="h-4 w-4" />
                    <span>Swagger API</span>
                  </a>
                )}
                <a
                  href={featured.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:border-indigo-400 hover:text-indigo-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-indigo-400 dark:hover:text-white"
                >
                  <Github className="h-4 w-4" />
                  <span>Mã nguồn GitHub</span>
                  <ArrowRight className="h-4 w-4" />
                </a>
              </div>
            </SpotlightCard>
          </motion.div>
        )}

        {/* Secondary Projects 2x2 Bento Grid */}
        <div className="grid gap-6 md:grid-cols-2">
          {others.map((project, idx) => {
            const Icon = PROJECT_ICONS[project.icon];
            return (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.18 }}
                transition={{ duration: 0.5, delay: idx * 0.07 }}
              >
                <SpotlightCard tilt className="h-full p-6">
                  <div className="flex h-full flex-col">
                    <div className="flex items-center justify-between gap-3">
                      <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-500/12 text-indigo-600 transition-colors duration-300 group-hover:bg-gradient-to-br group-hover:from-indigo-500 group-hover:to-cyan-500 group-hover:text-white dark:bg-indigo-500/20 dark:text-cyan-300">
                        <Icon className="h-5 w-5" />
                      </span>
                      <span className="rounded-full border border-indigo-500/20 bg-indigo-500/8 px-3 py-1 font-mono text-[11px] font-semibold text-indigo-600 dark:text-indigo-300">
                        {project.category}
                      </span>
                    </div>

                    <h3 className="mt-4 text-xl font-bold text-slate-900 dark:text-white">
                      {project.title}
                    </h3>
                    <p className="font-mono text-xs text-slate-500 dark:text-slate-400">
                      {project.subtitle} {project.period ? `· ${project.period}` : ""}
                    </p>

                    <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-600 dark:text-slate-300/90">
                      {project.shortDesc}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {project.tech.map((t) => (
                        <span
                          key={t}
                          className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 font-mono text-[11px] font-medium text-slate-700 dark:border-slate-800 dark:bg-slate-950/70 dark:text-slate-300"
                        >
                          {t}
                        </span>
                      ))}
                    </div>

                    <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200/80 pt-4 dark:border-slate-800/80">
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-indigo-600 transition hover:gap-2.5 dark:text-cyan-400"
                      >
                        <Github className="h-4 w-4" />
                        <span>GitHub</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </a>

                      <button
                        type="button"
                        onClick={() => onSelectProject(project)}
                        className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:border-indigo-400 hover:text-indigo-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-cyan-400 dark:hover:text-cyan-300"
                      >
                        Chi tiết kiến trúc →
                      </button>
                    </div>
                  </div>
                </SpotlightCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
