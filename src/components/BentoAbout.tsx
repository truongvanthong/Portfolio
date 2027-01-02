import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Briefcase,
  Calendar,
  CheckCircle2,
  Download,
  Eye,
  FolderGit2,
  GraduationCap,
  IdCard,
  MessageSquare,
  Sparkles,
  Star,
} from "lucide-react";
import {
  EDUCATION,
  EXPERIENCE,
  PROFICIENCIES,
  PROFILE,
  PROJECTS,
  type ProjectItem,
} from "../data/portfolio";
import { SectionHeading } from "./SectionHeading";
import { SpotlightCard } from "./SpotlightCard";

interface BentoAboutProps {
  onOpenCv: () => void;
  onSelectProject: (project: ProjectItem) => void;
}

export function BentoAbout({ onOpenCv, onSelectProject }: BentoAboutProps) {
  return (
    <section id="about" className="relative py-22 sm:py-26">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="01 · Giới thiệu"
          title="Hồ sơ Kỹ sư & Kinh nghiệm"
          subtitle="Nền tảng đào tạo Hệ Kỹ sư Khoa học Dữ liệu (5 năm), năng lực kỹ thuật cốt lõi và hành trình triển khai sản phẩm thực tế."
        />

        {/* Top Asymmetric Bento Row */}
        <div className="grid gap-6 lg:grid-cols-12">
          {/* Personal Info Bento */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-7"
          >
            <SpotlightCard className="h-full p-6 sm:p-7">
              <div className="mb-6 flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-500/12 text-indigo-600 dark:bg-indigo-500/20 dark:text-indigo-300">
                  <IdCard className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                    Thông tin tóm tắt
                  </h3>
                  <p className="font-mono text-xs text-slate-500 dark:text-slate-400">
                    {PROFILE.degreeEnglish} · IUH
                  </p>
                </div>
              </div>

              <div className="grid gap-x-6 gap-y-4 sm:grid-cols-2">
                {[
                  { label: "Học vị & Ngành", value: `${PROFILE.degreeTitle} (Hệ Kỹ sư)` },
                  { label: "Ngày sinh", value: PROFILE.birthDate },
                  { label: "Email", value: PROFILE.email, href: `mailto:${PROFILE.email}` },
                  { label: "Số điện thoại", value: PROFILE.phone, href: `tel:${PROFILE.phoneRaw}` },
                  { label: "Khu vực", value: PROFILE.location },
                  { label: "Ngôn ngữ", value: PROFILE.languages },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="border-b border-slate-200/70 pb-3 dark:border-slate-800/80"
                  >
                    <div className="font-mono text-[11px] font-semibold tracking-wider text-slate-400 uppercase dark:text-slate-500">
                      {item.label}
                    </div>
                    <div className="mt-1 text-sm font-medium text-slate-800 dark:text-slate-100">
                      {item.href ? (
                        <a
                          href={item.href}
                          className="font-semibold text-indigo-600 transition hover:underline dark:text-cyan-400"
                        >
                          {item.value}
                        </a>
                      ) : (
                        item.value
                      )}
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={onOpenCv}
                  className="btn-sheen inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-indigo-600 via-violet-600 to-cyan-600 px-4.5 py-2.5 text-sm font-semibold text-white shadow-md shadow-indigo-500/25 transition hover:brightness-110"
                >
                  <Eye className="h-4 w-4" />
                  <span>Xem CV Online</span>
                </button>
                <a
                  href={PROFILE.cvPdfUrl}
                  download={PROFILE.cvDownloadName}
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:border-indigo-400 hover:text-indigo-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-cyan-400 dark:hover:text-cyan-300"
                >
                  <Download className="h-4 w-4" />
                  <span>Tải PDF</span>
                </a>
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:border-indigo-400 hover:text-indigo-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-indigo-400"
                >
                  <MessageSquare className="h-4 w-4" />
                  <span>Liên hệ</span>
                </a>
                <span className="ml-auto inline-flex items-center gap-1.5 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-700 dark:text-emerald-300">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  {PROFILE.status}
                </span>
              </div>
            </SpotlightCard>
          </motion.div>

          {/* Core Proficiency Bars Bento */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: 0.08 }}
            className="lg:col-span-5"
          >
            <SpotlightCard className="h-full p-6 sm:p-7">
              <div className="mb-6 flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-500/12 text-cyan-600 dark:bg-cyan-500/20 dark:text-cyan-300">
                  <Sparkles className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                    Năng lực cốt lõi
                  </h3>
                  <p className="font-mono text-xs text-slate-500 dark:text-slate-400">
                    Kiểm chứng qua dự án thực tế
                  </p>
                </div>
              </div>

              <div className="space-y-4">
                {PROFICIENCIES.map((skill) => (
                  <div
                    key={skill.name}
                    className="rounded-xl border border-slate-200/75 bg-slate-50/75 p-3.5 transition-colors hover:border-indigo-400/45 dark:border-slate-800/80 dark:bg-slate-950/55 dark:hover:border-cyan-400/35"
                  >
                    <div className="flex flex-wrap items-baseline justify-between gap-1.5">
                      <div className="text-sm font-bold text-slate-900 dark:text-white">
                        {skill.name}
                      </div>
                      <span className="font-mono text-[10.5px] font-medium text-indigo-600 dark:text-cyan-400">
                        {skill.usedIn.length} minh chứng
                      </span>
                    </div>
                    <div className="mt-0.5 font-mono text-[11px] text-slate-500 dark:text-slate-400">
                      {skill.detail}
                    </div>
                    <div className="mt-2.5 flex flex-wrap gap-1.5">
                      {skill.usedIn.map((ref) => {
                        const matchedProject = ref.projectId
                          ? PROJECTS.find((p) => p.id === ref.projectId)
                          : undefined;

                        if (matchedProject) {
                          return (
                            <button
                              key={ref.label}
                              type="button"
                              onClick={() => onSelectProject(matchedProject)}
                              title={`Xem Case Study: ${matchedProject.title}`}
                              className="inline-flex items-center gap-1 rounded-lg border border-indigo-500/25 bg-indigo-500/10 px-2.5 py-1 font-mono text-[11px] font-semibold text-indigo-700 transition hover:-translate-y-0.5 hover:border-indigo-500 hover:bg-indigo-500 hover:text-white dark:border-cyan-400/25 dark:bg-cyan-500/10 dark:text-cyan-300 dark:hover:border-cyan-400 dark:hover:bg-cyan-500 dark:hover:text-slate-950"
                            >
                              <FolderGit2 className="h-3 w-3 shrink-0" />
                              <span>{ref.label}</span>
                              <ArrowUpRight className="h-3 w-3 shrink-0 opacity-75" />
                            </button>
                          );
                        }

                        return (
                          <span
                            key={ref.label}
                            className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1 font-mono text-[11px] font-medium text-slate-600 dark:border-slate-700/80 dark:bg-slate-900 dark:text-slate-300"
                          >
                            <FolderGit2 className="h-3 w-3 shrink-0 text-slate-400 dark:text-slate-500" />
                            <span>{ref.label}</span>
                          </span>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </SpotlightCard>
          </motion.div>
        </div>

        {/* Bottom Bento Row: Education & Experience Timelines */}
        <div className="mt-6 grid gap-6 lg:grid-cols-2">
          {/* Education */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
          >
            <SpotlightCard className="h-full p-6 sm:p-7">
              <div className="mb-6 flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-500/12 text-violet-600 dark:bg-violet-500/20 dark:text-violet-300">
                  <GraduationCap className="h-5 w-5" />
                </span>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white">Học vấn</h3>
              </div>

              <div className="relative space-y-6 before:absolute before:top-2 before:bottom-2 before:left-[7px] before:w-0.5 before:bg-gradient-to-b before:from-indigo-500 before:via-violet-500/40 before:to-transparent">
                {EDUCATION.map((edu) => (
                  <div key={edu.title} className="relative pl-7">
                    <span className="absolute top-1.5 left-0 h-4 w-4 rounded-full border-2 border-white bg-indigo-500 shadow-[0_0_0_4px_rgba(99,102,241,0.2)] dark:border-slate-950" />
                    <span className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-500/10 px-2.5 py-1 font-mono text-xs font-semibold text-indigo-600 dark:bg-indigo-500/20 dark:text-indigo-300">
                      <Calendar className="h-3 w-3" />
                      {edu.period}
                    </span>
                    <h4 className="mt-2.5 text-base font-bold text-slate-900 dark:text-white sm:text-lg">
                      {edu.title}
                    </h4>
                    <p className="mt-0.5 text-sm font-semibold text-indigo-600/90 dark:text-cyan-400">
                      {edu.org}
                    </p>
                    {edu.summary && (
                      <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300/90">
                        {edu.summary}
                      </p>
                    )}
                    {edu.badge && (
                      <div className="mt-4 inline-flex items-center gap-2 rounded-xl border border-indigo-500/25 bg-indigo-500/8 px-3.5 py-2 font-mono text-xs font-bold text-indigo-700 dark:border-cyan-400/25 dark:bg-cyan-500/10 dark:text-cyan-300">
                        <Star className="h-3.5 w-3.5 fill-current" />
                        <span>{edu.badge}</span>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </SpotlightCard>
          </motion.div>

          {/* Experience */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: 0.08 }}
          >
            <SpotlightCard className="h-full p-6 sm:p-7">
              <div className="mb-6 flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/12 text-emerald-600 dark:bg-emerald-500/20 dark:text-emerald-300">
                  <Briefcase className="h-5 w-5" />
                </span>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                  Kinh nghiệm làm việc
                </h3>
              </div>

              <div className="relative space-y-7 before:absolute before:top-2 before:bottom-2 before:left-[7px] before:w-0.5 before:bg-gradient-to-b before:from-cyan-500 before:via-indigo-500/40 before:to-transparent">
                {EXPERIENCE.map((exp) => (
                  <div key={exp.title} className="relative pl-7">
                    <span className="absolute top-1.5 left-0 h-4 w-4 rounded-full border-2 border-white bg-cyan-500 shadow-[0_0_0_4px_rgba(6,182,212,0.2)] dark:border-slate-950" />
                    <span className="inline-flex items-center gap-1.5 rounded-lg bg-cyan-500/10 px-2.5 py-1 font-mono text-xs font-semibold text-cyan-700 dark:bg-cyan-500/15 dark:text-cyan-300">
                      <Calendar className="h-3 w-3" />
                      {exp.period}
                    </span>
                    <h4 className="mt-2 text-base font-bold text-slate-900 dark:text-white">
                      {exp.title}
                    </h4>
                    <p className="text-sm font-semibold text-slate-500 dark:text-slate-400">
                      {exp.org}
                    </p>
                    {exp.bullets && (
                      <ul className="mt-2.5 space-y-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300/90">
                        {exp.bullets.map((b) => (
                          <li key={b} className="relative pl-4">
                            <span className="absolute top-2 left-0 h-1.5 w-1.5 rounded-full bg-indigo-500 dark:bg-cyan-400" />
                            {b}
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                ))}
              </div>
            </SpotlightCard>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
