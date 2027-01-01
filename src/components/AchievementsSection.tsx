import { motion } from "framer-motion";
import { Award, BookOpen, Calendar, MapPin, Users } from "lucide-react";
import { ACHIEVEMENTS } from "../data/portfolio";
import { SectionHeading } from "./SectionHeading";
import { SpotlightCard } from "./SpotlightCard";

export function AchievementsSection() {
  return (
    <section
      id="achievements"
      className="relative border-t border-slate-200/70 bg-slate-100/50 py-22 dark:border-slate-800/60 dark:bg-slate-950/45 sm:py-26"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="04 · Công bố & Hoạt động"
          title="Thành tựu & Cộng đồng"
          subtitle="Công bố nghiên cứu khoa học cấp quốc gia về AI/RAG và đóng góp đào tạo cho cộng đồng sinh viên Khoa học Dữ liệu."
        />

        <div className="grid gap-6 lg:grid-cols-2">
          {ACHIEVEMENTS.map((item, idx) => {
            const Icon = item.icon === "book" ? BookOpen : Users;
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.55, delay: idx * 0.09 }}
              >
                <SpotlightCard className="h-full p-6 sm:p-7">
                  <div className="flex h-full flex-col">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500/15 to-cyan-500/15 text-indigo-600 dark:text-cyan-300">
                        <Icon className="h-5 w-5" />
                      </span>
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-500/12 px-3 py-1 font-mono text-xs font-bold text-indigo-600 dark:bg-indigo-500/20 dark:text-indigo-300">
                        <Award className="h-3.5 w-3.5" />
                        {item.badge}
                      </span>
                    </div>

                    <div className="mt-3 flex flex-wrap items-center gap-3 font-mono text-xs text-slate-500 dark:text-slate-400">
                      <span className="inline-flex items-center gap-1">
                        <MapPin className="h-3.5 w-3.5 text-indigo-500 dark:text-cyan-400" />
                        {item.location}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Calendar className="h-3.5 w-3.5 text-indigo-500 dark:text-cyan-400" />
                        {item.date}
                      </span>
                    </div>

                    <h3 className="mt-4 text-lg font-bold leading-snug text-slate-900 dark:text-white sm:text-xl">
                      {item.title}
                    </h3>

                    <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-600 dark:text-slate-300/90">
                      {item.description}
                    </p>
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
