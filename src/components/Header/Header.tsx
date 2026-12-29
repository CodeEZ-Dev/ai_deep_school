import React from 'react';
import { Link } from 'react-router-dom';
import { Menu, Search, Sun, Moon, Flame, Compass } from 'lucide-react';
import { useAcademy } from '../../hooks/useProgress';
import { TOTAL_LESSONS } from '../../data/syllabus';

interface HeaderProps {
  onOpenSidebar: () => void;
  onOpenSearch: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onOpenSidebar, onOpenSearch }) => {
  const { theme, toggleTheme, progress } = useAcademy();
  const completionPct = Math.round((progress.completedLessons.length / Math.max(TOTAL_LESSONS, 1)) * 100);

  return (
    <header className="sticky top-0 z-30 h-[76px] border-b border-slate-200/80 dark:border-[#212541] bg-white/90 dark:bg-[#0d0f1d]/90 backdrop-blur-xl">
      <div className="flex h-full items-center justify-between gap-3 px-4 lg:px-6">
        {/* Left: menu button + brand */}
        <div className="flex items-center gap-3 min-w-0">
          <button
            type="button"
            onClick={onOpenSidebar}
            className="lg:hidden rounded-xl p-2 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-[#1a1e38]"
            aria-label="Open navigation sidebar"
          >
            <Menu className="h-5 w-5" />
          </button>

          <Link
            to="/"
            className="flex items-center shrink-0 rounded-xl dark:bg-white dark:px-2.5 dark:py-0.5 transition hover:opacity-95"
            aria-label="AI Deep School — Home"
          >
            <img
              src={`${import.meta.env.BASE_URL}images/ai-deep-school-logo.webp`}
              alt="AI Deep School — Understand AI. Build the Future."
              width={198}
              height={66}
              decoding="async"
              className="h-14 sm:h-[66px] w-auto object-contain select-none"
            />
          </Link>
        </div>

        {/* Center: Sleek global search pill */}
        <button
          type="button"
          onClick={onOpenSearch}
          className="flex items-center gap-2.5 w-full max-w-md rounded-xl border border-slate-200 dark:border-[#262a4a] bg-slate-50 dark:bg-[#14172b] px-3.5 py-2 text-left text-xs sm:text-sm text-slate-500 dark:text-slate-400 hover:border-brand-400 dark:hover:border-brand-500/70 transition"
        >
          <Search className="h-4 w-4 shrink-0 text-slate-400" />
          <span className="truncate">Search {TOTAL_LESSONS} lessons, formulas, algorithms...</span>
          <kbd className="ml-auto hidden md:inline-flex rounded-md border border-slate-200 dark:border-[#2e3358] bg-white dark:bg-[#1c203b] px-1.5 py-0.5 text-[10px] font-mono text-slate-500 dark:text-slate-400">
            ⌘K
          </kbd>
        </button>

        {/* Right: streak dot, progress, Explore CTA, theme toggle */}
        <div className="flex items-center gap-2 shrink-0">
          <Link
            to="/dashboard/"
            className="hidden md:inline-flex items-center gap-1.5 rounded-xl bg-amber-50 dark:bg-amber-950/35 border border-amber-200/80 dark:border-amber-800/50 px-2.5 py-1.5 text-xs font-semibold text-amber-700 dark:text-amber-300"
            title="Current learning streak"
          >
            <Flame className="h-3.5 w-3.5" />
            <span>{Math.max(progress.streakDays, 1)}-day streak</span>
          </Link>

          <Link
            to="/dashboard/"
            className="hidden xl:inline-flex items-center gap-1.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/35 border border-emerald-200/80 dark:border-emerald-800/50 px-2.5 py-1.5 text-xs font-semibold text-emerald-700 dark:text-emerald-300"
            title="Overall completion"
          >
            <span className="h-2 w-2 rounded-full bg-emerald-500" />
            {completionPct}%
          </Link>

          <Link
            to="/syllabus/"
            className="hidden sm:inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-brand-600 to-violet-500 hover:from-brand-500 hover:to-violet-400 px-3.5 py-2 text-xs font-semibold text-white shadow-sm transition"
          >
            <Compass className="h-3.5 w-3.5" />
            Explore Courses
          </Link>

          <button
            type="button"
            onClick={toggleTheme}
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 dark:border-[#262a4a] bg-white dark:bg-[#14172b] text-slate-600 dark:text-slate-300 hover:border-brand-400 dark:hover:border-brand-500/70 transition"
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
          >
            {theme === 'dark' ? <Sun className="h-4 w-4 text-amber-400" /> : <Moon className="h-4 w-4" />}
          </button>
        </div>
      </div>
    </header>
  );
};
