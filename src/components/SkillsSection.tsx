import { motion } from "framer-motion";
import { BrainCircuit, Code2, Database, Layers, Users, Workflow } from "lucide-react";
import { SKILL_GROUPS, type SkillGroup } from "../data/portfolio";
import { SectionHeading } from "./SectionHeading";
import { SpotlightCard } from "./SpotlightCard";

const ICON_MAP: Record<SkillGroup["icon"], typeof Code2> = {
  code: Code2,
  workflow: Workflow,
  database: Database,
  brain: BrainCircuit,
  layers: Layers,
  users: Users,
};

export function SkillsSection() {
  return (
    <section
      id="skills"
      className="relative border-t border-slate-200/70 bg-slate-100/50 py-22 dark:border-slate-800/60 dark:bg-slate-950/45 sm:py-26"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="02 · Chuyên môn"
          title="Hệ sinh thái Kỹ năng"
          subtitle="Bộ công nghệ mình làm chủ để xây dựng đường ống dữ liệu tin cậy, REST API tốc độ cao, giao diện SaaS và ứng dụng AI/RAG."
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SKILL_GROUPS.map((group, idx) => {
            const Icon = ICON_MAP[group.icon];
            return (
              <motion.div
                key={group.id}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: idx * 0.06 }}
              >
                <SpotlightCard tilt className="h-full p-6">
                  <div className="flex h-full flex-col">
                    <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-500/15 via-violet-500/15 to-cyan-500/15 text-indigo-600 transition-transform duration-300 group-hover:scale-110 group-hover:from-indigo-500 group-hover:to-cyan-500 group-hover:text-white dark:text-cyan-300">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                      {group.title}
                    </h3>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                      {group.description}
                    </p>
                    <div className="mt-5 flex flex-wrap gap-1.5 border-t border-slate-200/70 pt-4 dark:border-slate-800/80">
                      {group.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 font-mono text-[11px] font-medium text-slate-700 transition group-hover:border-indigo-400/40 dark:border-slate-800 dark:bg-slate-950/70 dark:text-slate-300 dark:group-hover:border-cyan-400/35"
                        >
                          {tag}
                        </span>
                      ))}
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
