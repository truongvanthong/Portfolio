import { motion } from "framer-motion";

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  subtitle: string;
}

export function SectionHeading({ eyebrow, title, subtitle }: SectionHeadingProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.35 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className="mb-11 max-w-2xl"
    >
      <div className="mb-3 inline-flex items-center gap-2.5 font-mono text-xs font-semibold tracking-widest text-indigo-600 uppercase dark:text-cyan-400">
        <span className="h-0.5 w-6 rounded-full bg-gradient-to-r from-indigo-500 to-cyan-400" />
        <span>{eyebrow}</span>
      </div>
      <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
        {title}
      </h2>
      <p className="mt-3 text-base leading-relaxed text-slate-600 dark:text-slate-400">
        {subtitle}
      </p>
    </motion.div>
  );
}
