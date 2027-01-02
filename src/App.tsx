import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { ArrowUp, CheckCircle2, Github, Linkedin, Mail } from "lucide-react";
import { PROFILE, type ProjectItem } from "./data/portfolio";
import { AchievementsSection } from "./components/AchievementsSection";
import { BentoAbout } from "./components/BentoAbout";
import { CommandPalette } from "./components/CommandPalette";
import { ContactSection } from "./components/ContactSection";
import { CvModal } from "./components/CvModal";
import { HeroSection } from "./components/HeroSection";
import { Navbar } from "./components/Navbar";
import { ProjectModal } from "./components/ProjectModal";
import { ProjectsSection } from "./components/ProjectsSection";
import { SkillsSection } from "./components/SkillsSection";
import { TechMarquee } from "./components/TechMarquee";

const SECTION_IDS = ["home", "about", "skills", "projects", "achievements", "contact"];

export default function App() {
  const [isDark, setIsDark] = useState<boolean>(() => {
    try {
      return localStorage.getItem("portfolio-v2-theme") !== "light";
    } catch {
      return true;
    }
  });
  const [activeSection, setActiveSection] = useState("home");
  const [cvOpen, setCvOpen] = useState(false);
  const [commandOpen, setCommandOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [showBackTop, setShowBackTop] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 26,
    restDelta: 0.001,
  });

  // Sync Dark Mode Class & theme-color meta
  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle("dark", isDark);
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute("content", isDark ? "#050816" : "#f8fafc");
    }
    try {
      localStorage.setItem("portfolio-v2-theme", isDark ? "dark" : "light");
    } catch {
      // ignore storage errors
    }
  }, [isDark]);

  // Global Ctrl+K / Cmd+K shortcut
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCommandOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  // Scroll to hash section on initial SPA load
  useEffect(() => {
    const hash = window.location.hash.replace(/^#/, "");
    if (!hash) return;
    window.setTimeout(() => {
      const target = document.getElementById(hash);
      if (target) target.scrollIntoView({ behavior: "auto", block: "start" });
    }, 80);
  }, []);

  // Scroll spy & Back-to-top button
  useEffect(() => {
    const onScroll = () => {
      setShowBackTop(window.scrollY > 450);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: "-32% 0px -55% 0px", threshold: 0 }
    );

    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => {
      window.removeEventListener("scroll", onScroll);
      observer.disconnect();
    };
  }, []);

  const handleCopy = useCallback(async (text: string, label: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setToast(`Đã sao chép ${label}: ${text}`);
    } catch {
      setToast(`Giá trị ${label}: ${text}`);
    }
  }, []);

  useEffect(() => {
    if (!toast) return;
    const t = window.setTimeout(() => setToast(null), 2600);
    return () => window.clearTimeout(t);
  }, [toast]);

  const currentYear = new Date().getFullYear();

  return (
    <div className="relative min-h-screen bg-[#f8fafc] text-slate-900 transition-colors duration-300 dark:bg-[#050816] dark:text-slate-100">
      {/* Top Scroll Progress Bar */}
      <motion.div
        style={{ scaleX: smoothProgress }}
        aria-hidden="true"
        className="fixed inset-x-0 top-0 z-[60] h-[3px] origin-left bg-gradient-to-r from-indigo-500 via-violet-500 to-cyan-400"
      />

      <Navbar
        activeSection={activeSection}
        isDark={isDark}
        onToggleTheme={() => setIsDark((prev) => !prev)}
        onOpenCv={() => setCvOpen(true)}
        onOpenCommand={() => setCommandOpen(true)}
      />

      <main>
        <HeroSection isDark={isDark} onOpenCv={() => setCvOpen(true)} />
        <TechMarquee />
        <BentoAbout onOpenCv={() => setCvOpen(true)} onSelectProject={setSelectedProject} />
        <SkillsSection />
        <ProjectsSection onSelectProject={setSelectedProject} />
        <AchievementsSection />
        <ContactSection onCopy={handleCopy} />
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-200/80 bg-white/80 py-8 backdrop-blur-md dark:border-slate-800/80 dark:bg-slate-950/80">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 sm:flex-row sm:px-6">
          <div className="text-center text-sm text-slate-600 dark:text-slate-400 sm:text-left">
            © {currentYear}{" "}
            <strong className="font-semibold text-slate-900 dark:text-white">
              {PROFILE.name}
            </strong>{" "}
            · {PROFILE.degreeTitle}. Built with React, TypeScript &amp; Framer Motion.
          </div>

          <div className="flex items-center gap-4 text-sm font-medium text-slate-500 dark:text-slate-400">
            <button
              type="button"
              onClick={() => setCvOpen(true)}
              className="transition hover:text-indigo-600 dark:hover:text-cyan-400"
            >
              Xem CV
            </button>
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="transition hover:text-indigo-600 dark:hover:text-cyan-400"
            >
              <Github className="h-4.5 w-4.5" />
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="transition hover:text-indigo-600 dark:hover:text-cyan-400"
            >
              <Linkedin className="h-4.5 w-4.5" />
            </a>
            <a
              href={`mailto:${PROFILE.email}`}
              aria-label="Email"
              className="transition hover:text-indigo-600 dark:hover:text-cyan-400"
            >
              <Mail className="h-4.5 w-4.5" />
            </a>
          </div>
        </div>
      </footer>

      {/* Interactive Modals */}
      <CvModal open={cvOpen} onClose={() => setCvOpen(false)} />
      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
      <CommandPalette
        open={commandOpen}
        isDark={isDark}
        onClose={() => setCommandOpen(false)}
        onToggleTheme={() => setIsDark((prev) => !prev)}
        onOpenCv={() => setCvOpen(true)}
        onCopy={handleCopy}
      />

      {/* Copy Toast */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 14, scale: 0.96 }}
            role="status"
            aria-live="polite"
            className="fixed bottom-6 left-1/2 z-[120] inline-flex -translate-x-1/2 items-center gap-2 rounded-xl border border-slate-700 bg-slate-900/95 px-4 py-2.5 text-sm font-semibold text-white shadow-2xl backdrop-blur-md dark:border-slate-700 dark:bg-slate-800/95"
          >
            <CheckCircle2 className="h-4 w-4 text-emerald-400" />
            <span>{toast}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Back to Top */}
      <AnimatePresence>
        {showBackTop && (
          <motion.button
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            aria-label="Lên đầu trang"
            title="Lên đầu trang"
            className="fixed right-5 bottom-6 z-40 flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 bg-white/90 text-slate-700 shadow-lg backdrop-blur-md transition hover:-translate-y-1 hover:border-indigo-400 hover:text-indigo-600 dark:border-slate-800 dark:bg-slate-900/90 dark:text-slate-200 dark:hover:border-cyan-400 dark:hover:text-cyan-300"
          >
            <ArrowUp className="h-4.5 w-4.5" />
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}
