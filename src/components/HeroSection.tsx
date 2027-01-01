import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  Download,
  Eye,
  Github,
  GraduationCap,
  Linkedin,
  Mail,
  MapPin,
  Send,
  Sparkles,
} from "lucide-react";
import { HERO_METRICS, PROFILE } from "../data/portfolio";
import { MagneticButton } from "./MagneticButton";
import { NeuralBackground } from "./NeuralBackground";
import { SpotlightCard } from "./SpotlightCard";

interface HeroSectionProps {
  isDark: boolean;
  onOpenCv: () => void;
}

function useTypewriter(words: string[]) {
  const [wordIndex, setWordIndex] = useState(0);
  const [text, setText] = useState(words[0] ?? "");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const prefersReduced =
      window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      setText(words[0] ?? "");
      return;
    }

    const currentWord = words[wordIndex % words.length];
    let timeoutId: number;

    if (!deleting && text === currentWord) {
      timeoutId = window.setTimeout(() => setDeleting(true), 1900);
    } else if (deleting && text === "") {
      setDeleting(false);
      setWordIndex((prev) => (prev + 1) % words.length);
      return;
    } else {
      const nextLength = deleting ? text.length - 1 : text.length + 1;
      timeoutId = window.setTimeout(
        () => setText(currentWord.slice(0, nextLength)),
        deleting ? 34 : 58
      );
    }

    return () => window.clearTimeout(timeoutId);
  }, [text, deleting, wordIndex, words]);

  return text;
}

function AnimatedNumber({
  target,
  decimals = 0,
  suffix = "",
}: {
  target: number;
  decimals?: number;
  suffix?: string;
}) {
  const [val, setVal] = useState(target);

  useEffect(() => {
    const prefersReduced =
      window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    let frame = 0;
    const duration = 1100;
    const start = performance.now();

    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      setVal(target * eased);
      if (t < 1) frame = window.requestAnimationFrame(tick);
      else setVal(target);
    };

    frame = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(frame);
  }, [target]);

  return (
    <>
      {val.toFixed(decimals)}
      {suffix}
    </>
  );
}

export function HeroSection({ isDark, onOpenCv }: HeroSectionProps) {
  const typedRole = useTypewriter(PROFILE.roles);

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden pt-28 pb-18 sm:pt-32 sm:pb-24"
    >
      {/* Ambient Aurora + Tech Grid + Interactive Neural Canvas */}
      <div className="bg-tech-grid pointer-events-none absolute inset-0 opacity-75 [mask-image:radial-gradient(ellipse_78%_70%_at_50%_40%,#000_25%,transparent_100%)]" />
      <div className="aurora-blob aurora-blob-1 -top-28 -right-24 h-[460px] w-[460px] bg-indigo-500/20 dark:bg-indigo-500/25" />
      <div className="aurora-blob aurora-blob-2 -bottom-32 -left-24 h-[420px] w-[420px] bg-cyan-500/15 dark:bg-cyan-500/20" />
      <NeuralBackground isDark={isDark} />

      <div className="relative z-10 mx-auto w-full max-w-6xl px-4 sm:px-6">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Engineering Identity & CTAs */}
          <div className="order-2 lg:order-1 lg:col-span-7">
            {/* Live Availability Pill */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55 }}
              className="mb-6 inline-flex flex-wrap items-center gap-2.5 rounded-full border border-indigo-500/25 bg-white/85 px-3.5 py-1.5 text-xs font-semibold text-slate-700 shadow-sm backdrop-blur-md dark:border-indigo-400/25 dark:bg-slate-900/80 dark:text-slate-200"
            >
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500" />
              </span>
              <span>{PROFILE.status}</span>
              <span className="text-slate-300 dark:text-slate-700">•</span>
              <span className="font-mono text-indigo-600 dark:text-cyan-300">
                {PROFILE.degreeTitle} (IUH)
              </span>
            </motion.div>

            {/* Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.08 }}
              className="text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-5xl lg:text-[3.5rem] lg:leading-[1.12]"
            >
              Xin chào, tôi là <br />
              <span className="text-gradient-animated">{PROFILE.name}</span>
            </motion.h1>

            {/* Dynamic Typed Role */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.16 }}
              className="mt-4 flex min-h-[2rem] flex-wrap items-center gap-2 text-lg font-semibold text-slate-600 dark:text-slate-300 sm:text-xl"
            >
              <Sparkles className="h-5 w-5 shrink-0 text-indigo-500 dark:text-cyan-400" />
              <span className="font-mono text-indigo-600 dark:text-indigo-300">{typedRole}</span>
              <span className="inline-block h-5 w-0.5 animate-pulse bg-indigo-500 dark:bg-cyan-400" />
            </motion.div>

            {/* Concise Bio */}
            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.24 }}
              className="mt-5 max-w-2xl text-base leading-relaxed text-slate-600 dark:text-slate-300/90 sm:text-[17px]"
            >
              <strong className="font-semibold text-slate-900 dark:text-white">
                Kỹ sư Khoa học Dữ liệu (B.Eng.)
              </strong>{" "}
              tốt nghiệp Đại học Công nghiệp TP.HCM, chuyên thiết kế nền tảng dữ liệu tự động (
              <code className="rounded-md border border-indigo-500/20 bg-indigo-500/10 px-1.5 py-0.5 font-mono text-[0.86em] text-indigo-600 dark:text-indigo-300">
                dbt-core
              </code>
              ,{" "}
              <code className="rounded-md border border-indigo-500/20 bg-indigo-500/10 px-1.5 py-0.5 font-mono text-[0.86em] text-indigo-600 dark:text-indigo-300">
                Apache Airflow
              </code>
              ,{" "}
              <code className="rounded-md border border-indigo-500/20 bg-indigo-500/10 px-1.5 py-0.5 font-mono text-[0.86em] text-indigo-600 dark:text-indigo-300">
                Star Schema
              </code>
              ), phát triển ứng dụng{" "}
              <code className="rounded-md border border-cyan-500/20 bg-cyan-500/10 px-1.5 py-0.5 font-mono text-[0.86em] text-cyan-700 dark:text-cyan-300">
                FastAPI / React
              </code>{" "}
              và xây dựng hệ thống{" "}
              <strong className="font-semibold text-slate-900 dark:text-white">RAG / LLM</strong>{" "}
              vận hành thực tế.
            </motion.p>

            {/* Primary CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.32 }}
              className="mt-8 flex flex-wrap items-center gap-3"
            >
              <MagneticButton
                onClick={onOpenCv}
                className="btn-sheen inline-flex h-12 items-center gap-2.5 rounded-xl bg-gradient-to-r from-indigo-600 via-violet-600 to-cyan-600 px-6 text-sm font-semibold text-white shadow-lg shadow-indigo-500/30 transition hover:brightness-110 sm:text-[15px]"
              >
                <Eye className="h-4 w-4" />
                <span>Xem CV Online</span>
              </MagneticButton>

              <MagneticButton
                href="#contact"
                className="inline-flex h-12 items-center gap-2.5 rounded-xl border border-slate-300 bg-white/90 px-6 text-sm font-semibold text-slate-800 shadow-sm backdrop-blur-md transition hover:border-indigo-400 hover:text-indigo-600 dark:border-slate-700 dark:bg-slate-900/80 dark:text-slate-100 dark:hover:border-indigo-400 dark:hover:text-indigo-300 sm:text-[15px]"
              >
                <Send className="h-4 w-4" />
                <span>Liên hệ với tôi</span>
              </MagneticButton>

              <MagneticButton
                href={PROFILE.cvPdfUrl}
                download={PROFILE.cvDownloadName}
                ariaLabel="Tải xuống CV PDF"
                title="Tải xuống CV PDF"
                className="inline-flex h-12 w-12 items-center justify-center rounded-xl border border-slate-300 bg-white/90 text-slate-700 shadow-sm backdrop-blur-md transition hover:border-indigo-400 hover:text-indigo-600 dark:border-slate-700 dark:bg-slate-900/80 dark:text-slate-200 dark:hover:border-cyan-400 dark:hover:text-cyan-300"
              >
                <Download className="h-4 w-4" />
              </MagneticButton>
            </motion.div>

            {/* Social Links */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.4 }}
              className="mt-6 flex flex-wrap items-center gap-2.5"
            >
              {[
                { label: "GitHub", href: PROFILE.github, icon: Github },
                { label: "LinkedIn", href: PROFILE.linkedin, icon: Linkedin },
                { label: "Email", href: `mailto:${PROFILE.email}`, icon: Mail },
              ].map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target={social.href.startsWith("http") ? "_blank" : undefined}
                    rel={social.href.startsWith("http") ? "noopener noreferrer" : undefined}
                    className="inline-flex items-center gap-2 rounded-xl border border-slate-200/90 bg-white/75 px-3.5 py-2 text-xs font-semibold text-slate-700 backdrop-blur-md transition hover:-translate-y-0.5 hover:border-indigo-400/60 hover:text-indigo-600 dark:border-slate-800 dark:bg-slate-900/70 dark:text-slate-300 dark:hover:border-indigo-400/50 dark:hover:text-white"
                  >
                    <Icon className="h-3.5 w-3.5 text-indigo-500 dark:text-cyan-400" />
                    <span>{social.label}</span>
                  </a>
                );
              })}
            </motion.div>
          </div>

          {/* Right Column: 3D Beveled Portrait with Animated Border Beam */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
            className="order-1 flex justify-center lg:order-2 lg:col-span-5"
          >
            <div className="relative w-full max-w-[270px] sm:max-w-[330px] lg:max-w-[365px]">
              {/* Back Halo Glow */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-4 rounded-[34px] bg-gradient-to-tr from-indigo-500/30 via-violet-500/20 to-cyan-400/25 opacity-75 blur-2xl dark:opacity-65"
              />

              <SpotlightCard beam tilt className="rounded-[28px] p-3">
                <div className="relative aspect-square w-full overflow-hidden rounded-[20px] bg-slate-100 dark:bg-slate-800 lg:aspect-[4/4.6]">
                  <img
                    src={PROFILE.portraitUrl}
                    alt={`Ảnh chân dung Kỹ sư ${PROFILE.name}`}
                    fetchPriority="high"
                    className="h-full w-full origin-[50%_26%] scale-[1.46] object-cover object-[50%_24%] transition-transform duration-700 ease-out group-hover:scale-[1.52] lg:origin-[50%_30%] lg:scale-[1.42] lg:object-[50%_29%] lg:group-hover:scale-[1.48]"
                  />
                  {/* Subtle Editorial Vignette */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/55 via-transparent to-transparent"
                  />
                  {/* Inner Bottom Tag */}
                  <div className="absolute right-3 bottom-3 left-3 flex items-center justify-between gap-2 rounded-xl border border-white/20 bg-slate-950/65 px-3 py-2 text-xs font-medium text-white backdrop-blur-md">
                    <span className="inline-flex items-center gap-1.5 truncate">
                      <MapPin className="h-3.5 w-3.5 shrink-0 text-cyan-400" />
                      <span className="truncate">{PROFILE.shortLocation}</span>
                    </span>
                    <span className="shrink-0 rounded-md bg-indigo-500/30 px-2 py-0.5 font-mono text-[10px] font-semibold text-indigo-200">
                      B.Eng.
                    </span>
                  </div>
                </div>
              </SpotlightCard>

              {/* Floating Academic Chip */}
              <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
                className="pointer-events-none absolute -top-4 -right-3 hidden items-center gap-2 rounded-2xl border border-slate-200/90 bg-white/90 px-3.5 py-2 text-xs font-semibold text-slate-800 shadow-xl backdrop-blur-xl dark:border-slate-700/90 dark:bg-slate-900/90 dark:text-slate-100 sm:flex"
              >
                <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-indigo-500/15 text-indigo-600 dark:text-cyan-400">
                  <GraduationCap className="h-4 w-4" />
                </span>
                <div className="leading-tight">
                  <div className="font-mono text-[11px] font-bold text-indigo-600 dark:text-indigo-300">
                    GPA 3.30 / 4.00
                  </div>
                  <div className="text-[11px] text-slate-500 dark:text-slate-400">
                    Kỹ sư Data Science
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* Bottom Hero Metrics Strip */}
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.48 }}
          className="mt-14 grid grid-cols-2 gap-3.5 sm:grid-cols-4"
        >
          {HERO_METRICS.map((m) => (
            <SpotlightCard key={m.label} className="p-4 sm:p-5">
              <div className="font-mono text-xs font-medium text-slate-500 dark:text-slate-400">
                {m.label}
              </div>
              <div className="mt-1.5 font-mono text-xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-2xl">
                {m.numericTarget !== undefined ? (
                  <AnimatedNumber
                    target={m.numericTarget}
                    decimals={m.decimals}
                    suffix={m.suffix}
                  />
                ) : (
                  m.value
                )}
              </div>
              <div className="mt-1 text-xs text-indigo-600 dark:text-cyan-400">{m.sub}</div>
            </SpotlightCard>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
