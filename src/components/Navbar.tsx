import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Command, Eye, Menu, Moon, Sun, X } from "lucide-react";
import { PROFILE } from "../data/portfolio";

const NAV_ITEMS = [
  { id: "home", label: "Trang chủ" },
  { id: "about", label: "Giới thiệu" },
  { id: "skills", label: "Kỹ năng" },
  { id: "projects", label: "Dự án" },
  { id: "achievements", label: "Thành tựu" },
  { id: "contact", label: "Liên hệ" },
];

interface NavbarProps {
  activeSection: string;
  isDark: boolean;
  onToggleTheme: () => void;
  onOpenCv: () => void;
  onOpenCommand: () => void;
}

export function Navbar({
  activeSection,
  isDark,
  onToggleTheme,
  onOpenCv,
  onOpenCommand,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-6 sm:pt-4">
      <div className="mx-auto max-w-6xl">
        <div className="flex h-15 items-center justify-between gap-3 rounded-2xl border border-slate-200/80 bg-white/80 px-3.5 shadow-[0_8px_32px_-12px_rgba(15,23,42,0.12)] backdrop-blur-xl transition-colors dark:border-slate-800/80 dark:bg-slate-950/75 dark:shadow-[0_12px_40px_-14px_rgba(0,0,0,0.75)] sm:px-4">
          {/* Brand */}
          <a
            href="#home"
            className="group flex items-center gap-2.5 rounded-xl px-1.5 py-1 focus-visible:outline-2 focus-visible:outline-indigo-500"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 via-violet-500 to-cyan-500 font-mono text-sm font-bold text-white shadow-md shadow-indigo-500/30 transition-transform duration-300 group-hover:scale-105">
              {PROFILE.initials}
            </span>
            <div className="hidden flex-col sm:flex">
              <span className="text-sm font-bold leading-tight text-slate-900 dark:text-white">
                {PROFILE.shortName}
              </span>
              <span className="font-mono text-[11px] font-medium text-indigo-600 dark:text-indigo-400">
                Data &amp; AI Engineer
              </span>
            </div>
          </a>

          {/* Desktop Navigation Pills */}
          <nav aria-label="Điều hướng chính" className="hidden items-center gap-1 lg:flex">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  aria-current={isActive ? "page" : undefined}
                  className={`relative rounded-xl px-3.5 py-2 text-sm font-medium transition-colors ${
                    isActive
                      ? "text-indigo-600 dark:text-white"
                      : "text-slate-600 hover:text-slate-950 dark:text-slate-400 dark:hover:text-slate-100"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      className="absolute inset-0 -z-10 rounded-xl border border-indigo-500/20 bg-indigo-500/10 dark:border-indigo-400/25 dark:bg-indigo-500/20"
                    />
                  )}
                  {item.label}
                </a>
              );
            })}
          </nav>

          {/* Right Action Cluster */}
          <div className="flex items-center gap-2">
            {/* Command Palette Shortcut */}
            <button
              type="button"
              onClick={onOpenCommand}
              title="Mở bảng lệnh nhanh (Ctrl + K)"
              aria-label="Mở bảng lệnh nhanh"
              className="hidden items-center gap-2 rounded-xl border border-slate-200 bg-slate-100/80 px-2.5 py-1.5 text-xs font-medium text-slate-600 transition hover:border-indigo-400/50 hover:text-indigo-600 dark:border-slate-800 dark:bg-slate-900/90 dark:text-slate-400 dark:hover:border-indigo-500/50 dark:hover:text-indigo-300 md:inline-flex"
            >
              <Command className="h-3.5 w-3.5" />
              <span>Tìm nhanh</span>
              <kbd className="rounded-md border border-slate-300/80 bg-white px-1.5 py-0.5 font-mono text-[10px] font-semibold text-slate-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300">
                Ctrl K
              </kbd>
            </button>

            {/* Theme Switch */}
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={isDark ? "Chuyển sang chế độ sáng" : "Chuyển sang chế độ tối"}
              title={isDark ? "Chế độ sáng" : "Chế độ tối"}
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 transition hover:border-indigo-400/50 hover:text-indigo-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-indigo-500/50 dark:hover:text-cyan-300"
            >
              {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>

            {/* View CV Button */}
            <button
              type="button"
              onClick={onOpenCv}
              className="btn-sheen inline-flex h-9 items-center gap-1.5 rounded-xl bg-gradient-to-r from-indigo-600 via-violet-600 to-indigo-600 px-3.5 text-xs font-semibold text-white shadow-md shadow-indigo-500/25 transition hover:brightness-110 sm:text-sm"
            >
              <Eye className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
              <span>Xem CV</span>
            </button>

            {/* Mobile Hamburger */}
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? "Đóng menu" : "Mở menu"}
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 transition hover:border-indigo-400/50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 lg:hidden"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.nav
              initial={{ opacity: 0, y: -12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.98 }}
              transition={{ duration: 0.2 }}
              aria-label="Điều hướng di động"
              className="mt-2 rounded-2xl border border-slate-200/80 bg-white/95 p-3 shadow-2xl backdrop-blur-xl dark:border-slate-800 dark:bg-slate-950/95 lg:hidden"
            >
              <div className="grid grid-cols-2 gap-1.5">
                {NAV_ITEMS.map((item) => {
                  const isActive = activeSection === item.id;
                  return (
                    <a
                      key={item.id}
                      href={`#${item.id}`}
                      onClick={() => setMobileOpen(false)}
                      className={`rounded-xl px-3.5 py-2.5 text-sm font-medium transition ${
                        isActive
                          ? "bg-indigo-500/15 font-semibold text-indigo-600 dark:text-indigo-300"
                          : "text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-900"
                      }`}
                    >
                      {item.label}
                    </a>
                  );
                })}
              </div>
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenCommand();
                }}
                className="mt-2.5 flex w-full items-center justify-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300"
              >
                <Command className="h-3.5 w-3.5" />
                <span>Mở bảng lệnh nhanh (Ctrl + K)</span>
              </button>
            </motion.nav>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
