import React, { useMemo, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  Home,
  Compass,
  BookMarked,
  Code2,
  Sigma,
  BrainCircuit,
  Network,
  MessageSquareText,
  Container,
  FolderGit2,
  ClipboardCheck,
  Briefcase,
  LayoutDashboard,
  ChevronDown,
  ChevronRight,
  CheckCircle2,
  Flame,
  Target,
  Search,
  Bot,
  Sparkles,
  Workflow,
  Plug,
  Cpu,
  BookOpenCheck,
  Newspaper,
  X,
} from 'lucide-react';
import { MODULES, MODULE_ACCENT_STYLES, TOTAL_LESSONS } from '../../data/syllabus';
import { useAcademy } from '../../hooks/useProgress';

const PLATFORM_NAV = [
  { to: '/dashboard/', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/', label: 'Home', icon: Home },
  { to: '/syllabus/', label: 'Courses & Syllabus', icon: BookMarked },
  { to: '/learning-paths/', label: 'Learning Paths', icon: Compass },
];

const TOOLS_NAV = [
  { to: '/news/', label: 'AI & Tech News Hub', icon: Newspaper },
  { to: '/glossary/', label: 'AI Glossary (Plain English)', icon: BookOpenCheck },
  { to: '/practice/', label: 'Practice Lab', icon: ClipboardCheck },
  { to: '/projects/', label: 'Projects', icon: FolderGit2 },
  { to: '/interviews/', label: 'Interview Prep', icon: Briefcase },
];

const CORE_MODULE_NAV = [
  { to: '/start-here/', label: 'Start Here (Zero to AI)', icon: Compass, color: 'text-emerald-400' },
  { to: '/python/', label: 'Python', icon: Code2, color: 'text-blue-400' },
  { to: '/statistics/', label: 'Statistics & Math', icon: Sigma, color: 'text-emerald-400' },
  { to: '/machine-learning/', label: 'Machine Learning', icon: BrainCircuit, color: 'text-violet-400' },
  { to: '/mlops/', label: 'MLOps', icon: Container, color: 'text-amber-400' },
  { to: '/nlp/', label: 'NLP', icon: MessageSquareText, color: 'text-teal-400' },
];

const SPECIALIZATION_NAV = [
  { to: '/deep-learning/', label: 'Deep Learning', icon: Network, color: 'text-rose-400' },
  { to: '/rag/', label: 'RAG, Agents & APIs', icon: Bot, color: 'text-cyan-400' },
  { to: '/genai/', label: 'GenAI & LLMOps', icon: Sparkles, color: 'text-fuchsia-400' },
  { to: '/agentic-ai/', label: 'Agentic AI & LangGraph', icon: Workflow, color: 'text-indigo-400' },
  { to: '/mcp/', label: 'MCP (Model Context Protocol)', icon: Plug, color: 'text-sky-400' },
  { to: '/llm-finetune/', label: 'LLM Fine-Tune', icon: Cpu, color: 'text-orange-400' },
];

interface SidebarProps {
  open: boolean;
  onClose: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ open, onClose }) => {
  const location = useLocation();
  const { isLessonComplete, progress, todayCompleted, dailyGoal } = useAcademy();
  const [treeQuery, setTreeQuery] = useState('');
  const [showSpecializations, setShowSpecializations] = useState(() =>
    SPECIALIZATION_NAV.some((item) => location.pathname.startsWith(item.to.replace(/\/$/, '')))
  );
  const [expandedModules, setExpandedModules] = useState<Record<string, boolean>>(() => {
    const activeMod = MODULES.find((m) => location.pathname.startsWith(`/${m.slug}`));
    return activeMod ? { [activeMod.slug]: true } : { 'start-here': true, python: true };
  });

  const toggleModule = (slug: string) => {
    setExpandedModules((prev) => ({ ...prev, [slug]: !prev[slug] }));
  };

  const isRouteActive = (to: string) => {
    if (to === '/') return location.pathname === '/';
    return location.pathname.startsWith(to.replace(/\/$/, ''));
  };

  const streakCount = Math.max(progress.streakDays, 1);
  const goalPct = Math.min(100, Math.round((todayCompleted / Math.max(dailyGoal, 1)) * 100));
  const totalPct = Math.round((progress.completedLessons.length / Math.max(TOTAL_LESSONS, 1)) * 100);

  const normalizedQuery = treeQuery.trim().toLowerCase();

  const filteredModules = useMemo(() => {
    if (!normalizedQuery) return MODULES;
    return MODULES.map((mod) => ({
      ...mod,
      sections: mod.sections
        .map((sec) => ({
          ...sec,
          subtopics: sec.subtopics.filter(
            (st) =>
              st.title.toLowerCase().includes(normalizedQuery) ||
              sec.title.toLowerCase().includes(normalizedQuery)
          ),
        }))
        .filter((sec) => sec.subtopics.length > 0),
    })).filter((mod) => mod.sections.length > 0);
  }, [normalizedQuery]);

  const sidebarContent = (
    <div className="flex h-full flex-col bg-white dark:bg-[#0f1120]">
      {/* Mobile close header */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-slate-200 dark:border-[#212541] lg:hidden">
        <span className="font-bold text-sm text-slate-900 dark:text-white">Navigation</span>
        <button
          type="button"
          onClick={onClose}
          className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 dark:hover:bg-[#1a1e38]"
          aria-label="Close sidebar"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-5" aria-label="Academy navigation">
        {/* Platform Links (Learnix style) */}
        <div className="space-y-0.5">
          {PLATFORM_NAV.map((item) => {
            const Icon = item.icon;
            const active = isRouteActive(item.to);
            return (
              <Link
                key={item.to}
                to={item.to}
                onClick={onClose}
                className={`flex items-center gap-2.5 rounded-xl px-3 py-2 text-sm font-medium transition ${
                  active
                    ? 'bg-gradient-to-r from-brand-600/90 to-brand-500/80 text-white shadow-sm'
                    : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-[#191d36]'
                }`}
              >
                <Icon className="h-4 w-4 shrink-0" />
                <span className="truncate">{item.label}</span>
              </Link>
            );
          })}
        </div>

        {/* Tools */}
        <div className="space-y-0.5">
          <div className="px-3 mb-1.5 text-[10px] font-bold uppercase tracking-widest text-slate-400 dark:text-slate-500">
            Tools &amp; Labs
          </div>
          {TOOLS_NAV.map((item) => {
            const Icon = item.icon;
            const active = isRouteActive(item.to);
            return (
              <Link
                key={item.to}
                to={item.to}
                onClick={onClose}
                className={`flex items-center gap-2.5 rounded-xl px-3 py-1.5 text-sm font-medium transition ${
                  active
                    ? 'bg-brand-50 text-brand-700 dark:bg-brand-950/60 dark:text-brand-300'
                    : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-[#191d36]'
                }`}
              >
                <Icon className="h-4 w-4 shrink-0" />
                <span className="truncate">{item.label}</span>
              </Link>
            );
          })}
        </div>

        {/* Aspira-inspired 7-Day Streak Widget */}
        <div className="rounded-2xl p-3.5 bg-gradient-to-br from-brand-600 via-violet-600 to-indigo-700 text-white shadow-glow space-y-3">
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-white/15 backdrop-blur-sm">
              <Flame className="h-4 w-4 text-amber-300" />
            </div>
            <div>
              <div className="text-xs font-bold leading-tight">{streakCount}-Day Streak!</div>
              <div className="text-[10px] text-white/75">Keep learning every day</div>
            </div>
          </div>
          <div className="grid grid-cols-7 gap-1">
            {[1, 2, 3, 4, 5, 6, 7].map((day) => {
              const lit = day <= Math.min(streakCount, 7);
              return (
                <div
                  key={day}
                  className={`flex h-6 items-center justify-center rounded-full text-[10px] font-bold transition ${
                    lit ? 'bg-white text-brand-700 shadow-sm' : 'bg-white/15 text-white/60'
                  }`}
                >
                  {day}
                </div>
              );
            })}
          </div>
          <div className="pt-2 border-t border-white/15 space-y-1.5">
            <div className="flex items-center justify-between text-[11px]">
              <span className="inline-flex items-center gap-1 font-semibold">
                <Target className="h-3 w-3 text-emerald-300" /> Today’s Goal
              </span>
              <span className="font-bold">{todayCompleted}/{dailyGoal}</span>
            </div>
            <div className="h-1.5 w-full rounded-full bg-white/20 overflow-hidden">
              <div
                className="h-full rounded-full bg-emerald-300 transition-all duration-300"
                style={{ width: `${goalPct}%` }}
              />
            </div>
          </div>
        </div>

        {/* Core Foundations quick links */}
        <div className="space-y-0.5">
          <div className="px-3 mb-1.5 text-[10px] font-bold uppercase tracking-widest text-slate-400 dark:text-slate-500">
            Core Foundations ({totalPct}%)
          </div>
          {CORE_MODULE_NAV.map((item) => {
            const Icon = item.icon;
            const active = isRouteActive(item.to);
            return (
              <Link
                key={item.to}
                to={item.to}
                onClick={onClose}
                className={`flex items-center gap-2.5 rounded-xl px-3 py-1.5 text-xs font-medium transition ${
                  active
                    ? 'bg-slate-100 dark:bg-[#1d2140] text-slate-900 dark:text-white font-semibold'
                    : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-[#191d36] hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                <Icon className={`h-3.5 w-3.5 shrink-0 ${item.color}`} />
                <span className="truncate">{item.label}</span>
              </Link>
            );
          })}
        </div>

        {/* Modern AI Specializations (collapsible to keep beginners calm!) */}
        <div className="space-y-0.5">
          <button
            type="button"
            onClick={() => setShowSpecializations((v) => !v)}
            aria-expanded={showSpecializations}
            className="w-full flex items-center justify-between px-3 mb-1 text-[10px] font-bold uppercase tracking-widest text-slate-400 dark:text-slate-500 hover:text-slate-600 dark:hover:text-slate-300"
          >
            <span>AI Specializations (6)</span>
            {showSpecializations ? <ChevronDown className="h-3.5 w-3.5" /> : <ChevronRight className="h-3.5 w-3.5" />}
          </button>
          {showSpecializations &&
            SPECIALIZATION_NAV.map((item) => {
              const Icon = item.icon;
              const active = isRouteActive(item.to);
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  onClick={onClose}
                  className={`flex items-center gap-2.5 rounded-xl px-3 py-1.5 text-xs font-medium transition ${
                    active
                      ? 'bg-slate-100 dark:bg-[#1d2140] text-slate-900 dark:text-white font-semibold'
                      : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-[#191d36] hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  <Icon className={`h-3.5 w-3.5 shrink-0 ${item.color}`} />
                  <span className="truncate">{item.label}</span>
                </Link>
              );
            })}
        </div>

        {/* Searchable 64-Section Lesson Tree (Boot.dev style) */}
        <div className="space-y-2 pt-3 border-t border-slate-200/80 dark:border-[#212541]">
          <div className="px-1 flex items-center justify-between">
            <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400 dark:text-slate-500">
              Lessons ({TOTAL_LESSONS})
            </span>
            <span className="text-[10px] font-mono text-emerald-600 dark:text-emerald-400">
              {progress.completedLessons.length}/{TOTAL_LESSONS}
            </span>
          </div>

          <div className="relative">
            <Search className="h-3.5 w-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={treeQuery}
              onChange={(e) => setTreeQuery(e.target.value)}
              placeholder="Filter lessons..."
              className="w-full rounded-xl border border-slate-200 dark:border-[#262a4a] bg-slate-50 dark:bg-[#14172b] pl-8 pr-3 py-1.5 text-xs text-slate-800 dark:text-slate-200 placeholder:text-slate-400"
            />
          </div>

          <div className="space-y-1">
            {filteredModules.map((mod) => {
              const isOpen = !!expandedModules[mod.slug] || !!normalizedQuery;
              const accent = MODULE_ACCENT_STYLES[mod.slug];
              const modTotal = mod.sections.reduce((acc, s) => acc + s.subtopics.length, 0);
              const modDone = mod.sections.reduce(
                (acc, s) =>
                  acc +
                  s.subtopics.filter((st) =>
                    progress.completedLessons.includes(`${mod.slug}/${st.slug}`)
                  ).length,
                0
              );
              return (
                <div key={mod.slug} className="space-y-0.5">
                  <button
                    type="button"
                    onClick={() => toggleModule(mod.slug)}
                    aria-expanded={isOpen}
                    className="w-full flex items-center justify-between gap-2 rounded-xl px-2.5 py-2 text-left text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-[#191d36] transition"
                  >
                    <span className="flex items-center gap-2 min-w-0">
                      <span className={`h-2 w-2 rounded-full shrink-0 ${accent.dot}`} />
                      <span className="truncate">
                        M{mod.number}: {mod.shortTitle}
                      </span>
                    </span>
                    <span className="flex items-center gap-1 shrink-0 text-[10px] font-mono text-slate-400">
                      <span>{modDone}/{modTotal}</span>
                      {isOpen ? (
                        <ChevronDown className="h-3.5 w-3.5" />
                      ) : (
                        <ChevronRight className="h-3.5 w-3.5" />
                      )}
                    </span>
                  </button>

                  {isOpen && (
                    <div className="pl-3 pr-0.5 pb-1 space-y-2 border-l border-slate-200 dark:border-[#242845] ml-3.5">
                      {mod.sections.map((sec) => (
                        <div key={sec.slug} className="space-y-0.5">
                          <div className="px-2 pt-1 text-[10px] font-bold uppercase tracking-wide text-slate-400 dark:text-slate-500 truncate">
                            {sec.number}. {sec.title}
                          </div>
                          {sec.subtopics.map((st) => {
                            const key = `${mod.slug}/${st.slug}`;
                            const to = `/${mod.slug}/${st.slug}/`;
                            const active =
                              location.pathname === to || location.pathname === `/${mod.slug}/${st.slug}`;
                            const done = isLessonComplete(key);
                            return (
                              <Link
                                key={st.slug}
                                to={to}
                                onClick={onClose}
                                className={`flex items-center justify-between gap-1.5 rounded-lg px-2 py-1 text-xs transition ${
                                  active
                                    ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 font-semibold border border-emerald-500/30'
                                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-[#191d36]'
                                }`}
                              >
                                <span className="flex items-center gap-1.5 min-w-0">
                                  {done ? (
                                    <CheckCircle2 className="h-3 w-3 text-emerald-500 shrink-0" />
                                  ) : (
                                    <span className="h-1.5 w-1.5 rounded-full bg-slate-300 dark:bg-slate-600 shrink-0" />
                                  )}
                                  <span className="truncate">{st.title}</span>
                                </span>
                                <span className="text-[10px] font-mono text-slate-400 shrink-0">
                                  {st.readTimeMinutes}m
                                </span>
                              </Link>
                            );
                          })}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </nav>
    </div>
  );

  return (
    <>
      <aside className="hidden lg:block w-72 shrink-0 border-r border-slate-200/80 dark:border-[#212541] h-[calc(100vh-76px)] sticky top-[76px]">
        {sidebarContent}
      </aside>

      {open && (
        <div className="fixed inset-0 z-40 lg:hidden flex">
          <div className="fixed inset-0 bg-slate-950/60 backdrop-blur-sm" onClick={onClose} />
          <aside className="relative z-50 w-80 max-w-[86vw] border-r border-slate-200 dark:border-[#212541] shadow-2xl h-full">
            {sidebarContent}
          </aside>
        </div>
      )}
    </>
  );
};
