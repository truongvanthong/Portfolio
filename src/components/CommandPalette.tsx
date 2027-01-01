import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  Award,
  Code2,
  Copy,
  Database,
  Download,
  Eye,
  Github,
  Home,
  Mail,
  Moon,
  Search,
  Sun,
  User,
  X,
} from "lucide-react";
import { PROFILE } from "../data/portfolio";

interface CommandAction {
  id: string;
  group: string;
  label: string;
  hint?: string;
  keywords: string;
  icon: typeof Home;
  run: () => void;
}

interface CommandPaletteProps {
  open: boolean;
  isDark: boolean;
  onClose: () => void;
  onToggleTheme: () => void;
  onOpenCv: () => void;
  onCopy: (text: string, label: string) => void;
}

export function CommandPalette({
  open,
  isDark,
  onClose,
  onToggleTheme,
  onOpenCv,
  onCopy,
}: CommandPaletteProps) {
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement | null>(null);

  const actions = useMemo<CommandAction[]>(() => {
    const goTo = (id: string) => {
      onClose();
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    };

    return [
      {
        id: "cv-online",
        group: "Hành động nhanh",
        label: "Xem CV Online (PDF trực tiếp)",
        hint: "Không cần tải về",
        keywords: "cv resume pdf xem online",
        icon: Eye,
        run: () => {
          onClose();
          onOpenCv();
        },
      },
      {
        id: "cv-download",
        group: "Hành động nhanh",
        label: "Tải xuống CV (PDF)",
        hint: "1 trang A4",
        keywords: "download tai cv pdf",
        icon: Download,
        run: () => {
          onClose();
          const a = document.createElement("a");
          a.href = PROFILE.cvPdfUrl;
          a.download = PROFILE.cvDownloadName;
          a.click();
        },
      },
      {
        id: "copy-email",
        group: "Hành động nhanh",
        label: `Sao chép Email (${PROFILE.email})`,
        keywords: "copy email mail lien he",
        icon: Copy,
        run: () => {
          onClose();
          onCopy(PROFILE.email, "email");
        },
      },
      {
        id: "copy-phone",
        group: "Hành động nhanh",
        label: `Sao chép Số điện thoại (${PROFILE.phone})`,
        keywords: "copy phone sdt dien thoai",
        icon: Copy,
        run: () => {
          onClose();
          onCopy(PROFILE.phoneRaw, "số điện thoại");
        },
      },
      {
        id: "toggle-theme",
        group: "Giao diện",
        label: isDark ? "Chuyển sang chế độ Sáng (Light Mode)" : "Chuyển sang chế độ Tối (Dark Mode)",
        keywords: "theme dark light sang toi giao dien",
        icon: isDark ? Sun : Moon,
        run: () => {
          onToggleTheme();
          onClose();
        },
      },
      {
        id: "nav-home",
        group: "Điều hướng",
        label: "Trang chủ",
        keywords: "home trang chu hero",
        icon: Home,
        run: () => goTo("home"),
      },
      {
        id: "nav-about",
        group: "Điều hướng",
        label: "Hồ sơ Kỹ sư & Kinh nghiệm",
        keywords: "about gioi thieu hoc van kinh nghiem iuh ky su",
        icon: User,
        run: () => goTo("about"),
      },
      {
        id: "nav-skills",
        group: "Điều hướng",
        label: "Hệ sinh thái Kỹ năng",
        keywords: "skills ky nang python dbt airflow rag fastapi react",
        icon: Code2,
        run: () => goTo("skills"),
      },
      {
        id: "nav-projects",
        group: "Điều hướng",
        label: "Dự án tiêu biểu",
        keywords: "projects du an vn-it-jobs chatbot django airflow",
        icon: Database,
        run: () => goTo("projects"),
      },
      {
        id: "nav-achievements",
        group: "Điều hướng",
        label: "Thành tựu & FAIR 2024",
        keywords: "achievements thanh tuu fair 2024 paper ai club mentor",
        icon: Award,
        run: () => goTo("achievements"),
      },
      {
        id: "nav-contact",
        group: "Điều hướng",
        label: "Liên hệ & Gửi tin nhắn",
        keywords: "contact lien he form",
        icon: Mail,
        run: () => goTo("contact"),
      },
      {
        id: "ext-vnitjobs",
        group: "Liên kết trực tiếp",
        label: "Mở Live Web App — VN IT Job Market (Vercel)",
        hint: "vn-it-jobs.vercel.app",
        keywords: "live demo vercel vn it jobs app",
        icon: ArrowUpRight,
        run: () => {
          onClose();
          window.open("https://vn-it-jobs.vercel.app/", "_blank", "noopener,noreferrer");
        },
      },
      {
        id: "ext-github",
        group: "Liên kết trực tiếp",
        label: "Mở trang GitHub (@truongvanthong)",
        keywords: "github repo code",
        icon: Github,
        run: () => {
          onClose();
          window.open(PROFILE.github, "_blank", "noopener,noreferrer");
        },
      },
    ];
  }, [isDark, onClose, onCopy, onOpenCv, onToggleTheme]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return actions;
    return actions.filter(
      (a) => a.label.toLowerCase().includes(q) || a.keywords.toLowerCase().includes(q)
    );
  }, [actions, query]);

  useEffect(() => {
    if (open) {
      setQuery("");
      setActiveIndex(0);
      window.setTimeout(() => inputRef.current?.focus(), 40);
    }
  }, [open]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        setActiveIndex((prev) => (filtered.length ? (prev + 1) % filtered.length : 0));
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setActiveIndex((prev) =>
          filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0
        );
      } else if (e.key === "Enter" && filtered[activeIndex]) {
        e.preventDefault();
        filtered[activeIndex].run();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, filtered, activeIndex, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          role="dialog"
          aria-modal="true"
          aria-label="Bảng lệnh nhanh"
          className="fixed inset-0 z-[110] flex items-start justify-center px-3 pt-[12vh] sm:px-6"
        >
          <div onClick={onClose} className="absolute inset-0 bg-slate-950/70 backdrop-blur-sm" />

          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: -10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -8 }}
            transition={{ type: "spring", stiffness: 380, damping: 30 }}
            className="relative z-10 w-full max-w-xl overflow-hidden rounded-2xl border border-slate-200 bg-white/95 shadow-2xl backdrop-blur-xl dark:border-slate-800 dark:bg-slate-950/95"
          >
            {/* Search Bar */}
            <div className="flex items-center gap-3 border-b border-slate-200 px-4 py-3.5 dark:border-slate-800">
              <Search className="h-4.5 w-4.5 shrink-0 text-indigo-500 dark:text-cyan-400" />
              <input
                ref={inputRef}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Tìm nhanh: Xem CV, Dự án, Email, Dark Mode..."
                className="w-full bg-transparent text-sm text-slate-900 outline-none placeholder:text-slate-400 dark:text-white dark:placeholder:text-slate-500"
              />
              <button
                type="button"
                onClick={onClose}
                aria-label="Đóng bảng lệnh"
                className="flex h-7 w-7 items-center justify-center rounded-lg text-slate-400 transition hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-slate-800 dark:hover:text-slate-200"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Results */}
            <div className="max-h-[56vh] overflow-y-auto p-2">
              {filtered.length === 0 ? (
                <div className="py-10 text-center text-sm text-slate-500 dark:text-slate-400">
                  Không tìm thấy lệnh phù hợp với “{query}”.
                </div>
              ) : (
                filtered.map((action, idx) => {
                  const Icon = action.icon;
                  const isSelected = idx === activeIndex;
                  return (
                    <button
                      key={action.id}
                      type="button"
                      onMouseEnter={() => setActiveIndex(idx)}
                      onClick={action.run}
                      className={`flex w-full items-center justify-between gap-3 rounded-xl px-3.5 py-2.5 text-left text-sm transition ${
                        isSelected
                          ? "bg-indigo-500/12 text-indigo-700 dark:bg-indigo-500/20 dark:text-white"
                          : "text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-900"
                      }`}
                    >
                      <span className="flex min-w-0 items-center gap-3">
                        <Icon
                          className={`h-4 w-4 shrink-0 ${
                            isSelected
                              ? "text-indigo-600 dark:text-cyan-400"
                              : "text-slate-400 dark:text-slate-500"
                          }`}
                        />
                        <span className="truncate font-medium">{action.label}</span>
                      </span>
                      <span className="shrink-0 font-mono text-[11px] text-slate-400 dark:text-slate-500">
                        {action.hint || action.group}
                      </span>
                    </button>
                  );
                })
              )}
            </div>

            {/* Footer Shortcuts */}
            <div className="flex items-center justify-between border-t border-slate-200 bg-slate-50 px-4 py-2 font-mono text-[11px] text-slate-500 dark:border-slate-800 dark:bg-slate-900/80 dark:text-slate-400">
              <span>↑↓ Di chuyển · Enter Chọn</span>
              <span>ESC Đóng</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
