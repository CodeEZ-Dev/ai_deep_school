import React, { useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  CheckCircle2,
  Flame,
  Award,
  BookOpen,
  ArrowRight,
  RotateCcw,
  Clock,
  ClipboardCheck,
  Compass,
  FolderGit2,
  Briefcase,
  Sparkles,
  Plus,
  Minus,
  Download,
  Upload,
  Bookmark,
  NotebookPen,
  AlertCircle,
  Trophy,
  X,
  Search,
  Newspaper,
} from 'lucide-react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Cell,
  AreaChart,
  Area,
  CartesianGrid,
} from 'recharts';
import {
  ALL_LESSONS,
  MODULES,
  MODULE_ACCENT_STYLES,
  TOTAL_LESSONS,
} from '../../data/syllabus';
import { LEARNING_PATHS } from '../../data/learningPaths';
import { toLocalISO, useAcademy } from '../../hooks/useProgress';
import { ProgressBar } from '../../components/ProgressBar/ProgressBar';

function formatRelativeTime(timestamp: number): string {
  const diffSec = Math.max(0, Math.floor((Date.now() - timestamp) / 1000));
  if (diffSec < 60) return 'Just now';
  const diffMin = Math.floor(diffSec / 60);
  if (diffMin < 60) return `${diffMin}m ago`;
  const diffHr = Math.floor(diffMin / 60);
  if (diffHr < 24) return `${diffHr}h ago`;
  const diffDay = Math.floor(diffHr / 24);
  if (diffDay === 1) return 'Yesterday';
  return `${diffDay}d ago`;
}

export const DashboardPage: React.FC = () => {
  const {
    progress,
    theme,
    resetProgress,
    exportProgress,
    importProgress,
    toggleBookmark,
    todayCompleted,
    dailyGoal,
    setDailyGoal,
  } = useAcademy();

  const fileInputRef = useRef<HTMLInputElement>(null);
  const [notice, setNotice] = useState<{ kind: 'success' | 'error'; text: string } | null>(null);
  const [showAllBookmarks, setShowAllBookmarks] = useState(false);
  const [notesQuery, setNotesQuery] = useState('');
  const [moduleQuery, setModuleQuery] = useState('');
  const [quizView, setQuizView] = useState<'recent' | 'all' | 'module'>('recent');
  const [confirmReset, setConfirmReset] = useState(false);

  const tooltipStyle = useMemo(
    () =>
      theme === 'dark'
        ? {
            backgroundColor: '#0e1121',
            border: '1px solid #292e54',
            borderRadius: '10px',
            color: '#f8fafc',
            fontSize: '12px',
          }
        : {
            backgroundColor: '#ffffff',
            border: '1px solid #e2e8f0',
            borderRadius: '10px',
            color: '#0f172a',
            fontSize: '12px',
            boxShadow: '0 4px 12px rgba(15, 23, 42, 0.08)',
          },
    [theme]
  );

  const axisTickColor = theme === 'dark' ? '#94a3b8' : '#64748b';

  const completedSet = useMemo(() => new Set(progress.completedLessons), [progress.completedLessons]);
  const completedCount = progress.completedLessons.length;
  const totalPct = Math.round((completedCount / Math.max(TOTAL_LESSONS, 1)) * 100);
  const homeworkCount = progress.completedHomework.length;

  const estHours =
    Math.round(
      progress.completedLessons.reduce((sum, key) => {
        const found = ALL_LESSONS.find((l) => l.key === key);
        return sum + (found?.subtopic.readTimeMinutes || 10);
      }, 0) / 6
    ) / 10;

  const activePath =
    LEARNING_PATHS.find((lp) => lp.id === progress.selectedPath) || LEARNING_PATHS[0];

  const activePathLessons = useMemo(
    () => ALL_LESSONS.filter((l) => activePath.modules.includes(l.module.slug)),
    [activePath.modules]
  );
  const activePathDone = useMemo(
    () => activePathLessons.filter((l) => completedSet.has(l.key)).length,
    [activePathLessons, completedSet]
  );
  const activePathRemaining = Math.max(0, activePathLessons.length - activePathDone);
  const activePathPct = activePathLessons.length
    ? Math.round((activePathDone / activePathLessons.length) * 100)
    : 0;

  const etaInfo = useMemo(() => {
    if (activePathRemaining === 0) return { label: 'Track completed!' };
    const daysLeft = Math.ceil(activePathRemaining / Math.max(dailyGoal, 1));
    const targetDate = new Date();
    targetDate.setDate(targetDate.getDate() + daysLeft);
    const formatted = targetDate.toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
    return { label: `~${daysLeft}d left (${formatted}) at ${dailyGoal}/day` };
  }, [activePathRemaining, dailyGoal]);

  const activePathModules = useMemo(
    () => MODULES.filter((m) => activePath.modules.includes(m.slug)).slice(0, 4),
    [activePath.modules]
  );

  // Local-timezone weekly chart (fixes UTC/IST midnight mismatch!)
  const weekData = useMemo(() => {
    const labels = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
    const now = new Date();
    const todayIdx = (now.getDay() + 6) % 7;
    const log = progress.dailyLog || {};
    return labels.map((day, idx) => {
      const d = new Date(now);
      d.setDate(now.getDate() - (todayIdx - idx));
      const iso = toLocalISO(d);
      return { day, lessons: log[iso] || 0, isToday: idx === todayIdx };
    });
  }, [progress.dailyLog]);

  const quizEntries = useMemo(() => Object.entries(progress.quizScores), [progress.quizScores]);
  const avgQuizPct =
    quizEntries.length > 0
      ? Math.round(
          (quizEntries.reduce((sum, [, q]) => sum + q.score / Math.max(q.total, 1), 0) /
            quizEntries.length) *
            100
        )
      : 0;

  const strongQuizzesCount = useMemo(
    () => quizEntries.filter(([, q]) => q.score / Math.max(q.total, 1) >= 0.8).length,
    [quizEntries]
  );

  const weakQuizzes = useMemo(
    () =>
      quizEntries
        .map(([key, val]) => {
          const ref = ALL_LESSONS.find((l) => l.key === key);
          const pctVal = Math.round((val.score / Math.max(val.total, 1)) * 100);
          return ref ? { ref, score: val.score, total: val.total, pct: pctVal } : null;
        })
        .filter(
          (x): x is { ref: (typeof ALL_LESSONS)[number]; score: number; total: number; pct: number } =>
            !!x && x.pct < 70
        )
        .sort((a, b) => a.pct - b.pct),
    [quizEntries]
  );

  const quizTrend = useMemo(() => {
    if (quizView === 'module') {
      const buckets: Record<string, { sum: number; count: number; label: string }> = {};
      for (const [key, val] of quizEntries) {
        const modSlug = key.split('/')[0];
        const mod = MODULES.find((m) => m.slug === modSlug);
        if (!mod) continue;
        if (!buckets[modSlug]) buckets[modSlug] = { sum: 0, count: 0, label: mod.shortTitle.slice(0, 12) };
        buckets[modSlug].sum += (val.score / Math.max(val.total, 1)) * 100;
        buckets[modSlug].count += 1;
      }
      return Object.values(buckets).map((b) => ({
        name: b.label,
        score: Math.round(b.sum / b.count),
      }));
    }
    const sorted = [...quizEntries].sort((a, b) => a[1].lastAttempt - b[1].lastAttempt);
    const sliced = quizView === 'recent' ? sorted.slice(-8) : sorted;
    return sliced.map(([key, val], idx) => ({
      name: key.split('/')[1]?.slice(0, 10) || `Q${idx + 1}`,
      score: Math.round((val.score / Math.max(val.total, 1)) * 100),
    }));
  }, [quizEntries, quizView]);

  const bookmarkedLessons = useMemo(
    () =>
      (progress.bookmarks || [])
        .map((k) => ALL_LESSONS.find((l) => l.key === k))
        .filter((l): l is (typeof ALL_LESSONS)[number] => !!l),
    [progress.bookmarks]
  );

  const savedNotes = useMemo(() => {
    const q = notesQuery.trim().toLowerCase();
    return Object.entries(progress.lessonNotes || {})
      .filter(([, text]) => text.trim().length > 0)
      .map(([key, text]) => {
        const ref = ALL_LESSONS.find((l) => l.key === key);
        return ref ? { ref, text } : null;
      })
      .filter((x): x is { ref: (typeof ALL_LESSONS)[number]; text: string } => {
        if (!x) return false;
        if (!q) return true;
        return (
          x.ref.subtopic.title.toLowerCase().includes(q) ||
          x.text.toLowerCase().includes(q)
        );
      });
  }, [progress.lessonNotes, notesQuery]);

  const recentLessons = progress.visitedLessons
    .map((v) => ({
      ref: ALL_LESSONS.find((l) => l.key === v.key),
      visitedAt: v.visitedAt,
    }))
    .filter((x): x is { ref: (typeof ALL_LESSONS)[number]; visitedAt: number } => !!x.ref)
    .slice(0, 5);

  const recommendedNext = useMemo(
    () => activePathLessons.filter((l) => !completedSet.has(l.key)).slice(0, 4),
    [activePathLessons, completedSet]
  );

  const quickWinLesson = useMemo(
    () =>
      activePathLessons.find((l) => !completedSet.has(l.key) && l.subtopic.readTimeMinutes <= 5) ||
      recommendedNext[0] ||
      null,
    [activePathLessons, completedSet, recommendedNext]
  );

  const startHereDone = useMemo(() => {
    const sh = ALL_LESSONS.filter((l) => l.module.slug === 'start-here');
    return sh.length > 0 && sh.every((l) => completedSet.has(l.key));
  }, [completedSet]);

  const milestones = useMemo(
    () => [
      { label: 'First Lesson', unlocked: completedCount >= 1, hint: 'Complete 1 lesson' },
      { label: 'Start Here Done', unlocked: startHereDone, hint: 'Finish Module 0' },
      { label: '10 Lessons', unlocked: completedCount >= 10, hint: `${Math.min(completedCount, 10)}/10` },
      { label: '7-Day Streak', unlocked: progress.streakDays >= 7, hint: `${Math.min(progress.streakDays, 7)}/7d` },
      { label: 'Quiz Ace', unlocked: strongQuizzesCount >= 5, hint: `${Math.min(strongQuizzesCount, 5)}/5 ≥80%` },
      { label: '50 Lessons', unlocked: completedCount >= 50, hint: `${Math.min(completedCount, 50)}/50` },
    ],
    [completedCount, startHereDone, progress.streakDays, strongQuizzesCount]
  );

  const filteredModules = useMemo(() => {
    const q = moduleQuery.trim().toLowerCase();
    if (!q) return MODULES;
    return MODULES.filter(
      (m) => m.title.toLowerCase().includes(q) || m.shortTitle.toLowerCase().includes(q)
    );
  }, [moduleQuery]);

  const nextLessonPath = recommendedNext[0]?.path || activePath.recommendedStart;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      {/* Greeting Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            Welcome back 👋
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Active track: <strong className="text-slate-700 dark:text-slate-200">{activePath.title}</strong> · {MODULES.reduce((a, m) => a + m.sections.length, 0)} sections across {MODULES.length} modules
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          {/* Daily Goal Adjuster with explicit unit */}
          <div className="inline-flex items-center gap-2 rounded-xl border border-slate-200 dark:border-[#262a4a] bg-white dark:bg-[#131528] px-3 py-1.5 text-xs">
            <span className="text-slate-500 dark:text-slate-400 font-medium">Goal:</span>
            <button
              type="button"
              onClick={() => setDailyGoal(dailyGoal - 1)}
              className="rounded-md p-0.5 hover:bg-slate-100 dark:hover:bg-[#1e2240]"
              aria-label="Decrease daily goal"
            >
              <Minus className="h-3.5 w-3.5" />
            </button>
            <span className="font-bold text-slate-900 dark:text-white w-4 text-center">{dailyGoal}</span>
            <button
              type="button"
              onClick={() => setDailyGoal(dailyGoal + 1)}
              className="rounded-md p-0.5 hover:bg-slate-100 dark:hover:bg-[#1e2240]"
              aria-label="Increase daily goal"
            >
              <Plus className="h-3.5 w-3.5" />
            </button>
            <span className="text-slate-400">lessons/day</span>
          </div>

          <button
            type="button"
            onClick={() => {
              exportProgress();
              setNotice({ kind: 'success', text: 'Progress backup downloaded as JSON.' });
            }}
            className="btn-secondary text-xs py-2"
            title="Download progress backup JSON"
          >
            <Download className="h-3.5 w-3.5" /> Backup
          </button>

          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="btn-secondary text-xs py-2"
            title="Restore progress from a backup JSON file"
          >
            <Upload className="h-3.5 w-3.5" /> Restore
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept="application/json,.json"
            className="hidden"
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (!file) return;
              const reader = new FileReader();
              reader.onload = () => {
                const ok = importProgress(String(reader.result || ''));
                setNotice(
                  ok
                    ? { kind: 'success', text: 'Progress restored successfully!' }
                    : { kind: 'error', text: 'Invalid backup JSON file. Please pick an AI Deep School export.' }
                );
              };
              reader.readAsText(file);
              e.target.value = '';
            }}
          />

          <button
            type="button"
            onClick={() => setConfirmReset(true)}
            className="btn-secondary text-xs py-2"
          >
            <RotateCcw className="h-3.5 w-3.5" /> Reset
          </button>
        </div>
      </div>

      {/* Inline Toast Banner (replaces window.alert) */}
      {notice && (
        <div
          className={`flex items-center justify-between gap-3 rounded-xl border px-4 py-2.5 text-xs font-medium ${
            notice.kind === 'success'
              ? 'border-emerald-500/30 bg-emerald-50 text-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-300'
              : 'border-rose-500/30 bg-rose-50 text-rose-800 dark:bg-rose-950/40 dark:text-rose-300'
          }`}
        >
          <span>{notice.text}</span>
          <button
            type="button"
            onClick={() => setNotice(null)}
            className="opacity-70 hover:opacity-100"
            aria-label="Dismiss notification"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      )}

      {/* Safer Reset Confirmation Bar */}
      {confirmReset && (
        <div className="rounded-2xl border border-rose-300 dark:border-rose-900/70 bg-rose-50/70 dark:bg-rose-950/30 p-4 flex flex-wrap items-center justify-between gap-3">
          <div className="text-xs sm:text-sm text-rose-900 dark:text-rose-200">
            <strong>Reset all local progress?</strong> Download a JSON backup first so you never lose your streak, notes, or quiz scores.
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => {
                exportProgress();
                setNotice({ kind: 'success', text: 'Backup downloaded. Safe to reset when ready.' });
              }}
              className="btn-secondary text-xs py-1.5"
            >
              <Download className="h-3.5 w-3.5" /> Backup First
            </button>
            <button
              type="button"
              onClick={() => {
                resetProgress();
                setConfirmReset(false);
                setNotice({ kind: 'success', text: 'All local progress has been reset.' });
              }}
              className="rounded-xl bg-rose-600 hover:bg-rose-500 px-3 py-1.5 text-xs font-semibold text-white transition"
            >
              Confirm Reset
            </button>
            <button
              type="button"
              onClick={() => setConfirmReset(false)}
              className="btn-secondary text-xs py-1.5"
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      {/* Streak Momentum Nudge when todayCompleted === 0 */}
      {todayCompleted === 0 && quickWinLesson && (
        <div className="rounded-2xl border border-amber-300/60 dark:border-amber-700/40 bg-amber-50/80 dark:bg-amber-950/25 px-5 py-3.5 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3 text-xs sm:text-sm text-amber-950 dark:text-amber-200">
            <Flame className="h-5 w-5 text-amber-500 shrink-0" />
            <span>
              {progress.streakDays > 0
                ? `Keep your ${progress.streakDays}-day streak alive!`
                : 'Start your learning streak today!'}{' '}
              Try a quick <strong>{quickWinLesson.subtopic.readTimeMinutes}-min</strong> lesson: <em>{quickWinLesson.subtopic.title}</em>
            </span>
          </div>
          <Link to={quickWinLesson.path} className="btn-primary text-xs py-2 shrink-0">
            Start Quick Lesson <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      )}

      {/* Main Bento Grid */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
        {/* Left 8 columns */}
        <div className="xl:col-span-8 space-y-6">
          {/* 4 Student-Centric KPI Cards */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              {
                label: 'Active track',
                value: `${activePathPct}%`,
                sub: `${activePathDone}/${activePathLessons.length} (${completedCount} total)`,
                color: 'text-emerald-500',
                icon: CheckCircle2,
              },
              {
                label: 'Time & streak',
                value: `${progress.streakDays}d`,
                sub: `${estHours}h learned · ${todayCompleted}/${dailyGoal} today`,
                color: 'text-amber-400',
                icon: Flame,
              },
              {
                label: 'Avg quiz score',
                value: quizEntries.length ? `${avgQuizPct}%` : '—',
                sub: quizEntries.length ? `${quizEntries.length} quiz${quizEntries.length === 1 ? '' : 'zes'} taken` : 'Take your 1st quiz',
                color: 'text-violet-400',
                icon: Award,
              },
              {
                label: 'Homework done',
                value: String(homeworkCount),
                sub: `${bookmarkedLessons.length} saved · ${savedNotes.length} notes`,
                color: 'text-brand-400',
                icon: ClipboardCheck,
              },
            ].map((k) => {
              const Icon = k.icon;
              return (
                <div key={k.label} className="card p-4 sm:p-5 space-y-2">
                  <div className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400 font-medium">
                    <Icon className={`h-3.5 w-3.5 ${k.color}`} />
                    <span className="truncate">{k.label}</span>
                  </div>
                  <div className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
                    {k.value}
                  </div>
                  <div className={`text-[11px] font-semibold ${k.color}`}>{k.sub}</div>
                </div>
              );
            })}
          </div>

          {/* Weekly Activity Bar Chart + Smart Quick Actions */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
            <div className="md:col-span-8 card p-5 space-y-5">
              <div className="flex items-center justify-between">
                <h2 className="text-base font-bold text-slate-900 dark:text-white">
                  Learning activity — this week
                </h2>
                <span className="badge bg-brand-50 text-brand-700 dark:bg-brand-950/60 dark:text-brand-300">
                  {todayCompleted} today
                </span>
              </div>
              <div className="h-44 w-full">
                <ResponsiveContainer>
                  <BarChart data={weekData}>
                    <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fill: axisTickColor, fontSize: 11 }} />
                    <YAxis allowDecimals={false} width={24} axisLine={false} tickLine={false} tick={{ fill: axisTickColor, fontSize: 11 }} />
                    <Tooltip contentStyle={tooltipStyle} />
                    <Bar dataKey="lessons" radius={[8, 8, 0, 0]} name="Lessons completed">
                      {weekData.map((entry, idx) => (
                        <Cell
                          key={idx}
                          fill={entry.isToday ? '#7c5cff' : entry.lessons > 0 ? '#10b981' : theme === 'dark' ? '#334155' : '#cbd5e1'}
                        />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>

              {/* Active Track Module Progress (replaces hardcoded first 3!) */}
              <div className="space-y-3 pt-2 border-t border-slate-100 dark:border-[#212541]">
                <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                  Active Track Modules ({totalPct}% overall)
                </div>
                {activePathModules.map((m) => {
                  const total = m.sections.reduce((a, s) => a + s.subtopics.length, 0);
                  const done = m.sections.reduce(
                    (a, s) => a + s.subtopics.filter((st) => completedSet.has(`${m.slug}/${st.slug}`)).length,
                    0
                  );
                  return (
                    <Link key={m.slug} to={`/${m.slug}/`} className="block group">
                      <ProgressBar
                        value={done}
                        max={total}
                        label={`${m.title} (${done}/${total})`}
                        colorClass={MODULE_ACCENT_STYLES[m.slug].dot}
                      />
                    </Link>
                  );
                })}
              </div>
            </div>

            {/* Smart Quick Action Stack */}
            <div className="md:col-span-4 space-y-2.5">
              {[
                { to: nextLessonPath, label: completedCount ? 'Resume Next Lesson' : 'Start from Zero', icon: Sparkles, accent: 'text-brand-400' },
                { to: '/glossary/', label: 'AI Glossary', icon: BookOpen, accent: 'text-emerald-400' },
                { to: '/news/', label: 'AI & Tech News Hub', icon: Newspaper, accent: 'text-sky-400' },
                { to: '/practice/', label: 'Practice Lab', icon: ClipboardCheck, accent: 'text-violet-400' },
                { to: '/projects/', label: 'Capstone Projects', icon: FolderGit2, accent: 'text-amber-400' },
                { to: '/interviews/', label: 'Interview Prep', icon: Briefcase, accent: 'text-rose-400' },
                { to: '/learning-paths/', label: 'Switch Path', icon: Compass, accent: 'text-cyan-400' },
              ].map((act) => {
                const Icon = act.icon;
                return (
                  <Link
                    key={act.label}
                    to={act.to}
                    className="card-hover px-4 py-3.5 flex items-center justify-between gap-2 text-sm font-semibold text-slate-800 dark:text-slate-100"
                  >
                    <span className="flex items-center gap-2.5">
                      <Icon className={`h-4 w-4 ${act.accent}`} />
                      {act.label}
                    </span>
                    <ArrowRight className="h-3.5 w-3.5 text-slate-400" />
                  </Link>
                );
              })}
            </div>
          </div>

          {/* Quiz Performance Trend with Honest Empty State & Range Toggle */}
          <div className="card p-5 sm:p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h2 className="text-base font-bold text-slate-900 dark:text-white">
                  Quiz Performance Trend
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {quizEntries.length
                    ? `Average ${avgQuizPct}% across ${quizEntries.length} completed quizzes`
                    : 'Complete a lesson quiz to track your accuracy and spot weak topics.'}
                </p>
              </div>
              {quizEntries.length > 0 && (
                <div className="flex items-center gap-1 rounded-xl bg-slate-100 dark:bg-[#191d36] p-1 text-[11px] font-semibold">
                  {([
                    ['recent', 'Last 8'],
                    ['all', 'All'],
                    ['module', 'By Module'],
                  ] as const).map(([id, label]) => (
                    <button
                      key={id}
                      type="button"
                      onClick={() => setQuizView(id)}
                      className={`rounded-lg px-2.5 py-1 transition ${
                        quizView === id
                          ? 'bg-white dark:bg-[#2a2f52] text-slate-900 dark:text-white shadow-sm'
                          : 'text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'
                      }`}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {quizEntries.length === 0 ? (
              <div className="rounded-xl border border-dashed border-slate-200 dark:border-[#2a2f52] py-10 px-4 text-center space-y-3">
                <Award className="h-8 w-8 mx-auto text-slate-400" />
                <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
                  No quiz attempts yet. Every lesson includes 5 quick MCQs to test yourself!
                </p>
                <Link to={nextLessonPath} className="btn-primary text-xs py-2">
                  Try Your First Quiz <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            ) : (
              <div className="h-52 w-full">
                <ResponsiveContainer>
                  <AreaChart data={quizTrend}>
                    <defs>
                      <linearGradient id="quizGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#7c5cff" stopOpacity={0.35} />
                        <stop offset="95%" stopColor="#7c5cff" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" strokeOpacity={0.15} />
                    <XAxis dataKey="name" tick={{ fontSize: 11, fill: axisTickColor }} axisLine={false} tickLine={false} />
                    <YAxis domain={[0, 100]} tick={{ fontSize: 11, fill: axisTickColor }} axisLine={false} tickLine={false} />
                    <Tooltip contentStyle={tooltipStyle} />
                    <Area type="monotone" dataKey="score" stroke="#7c5cff" strokeWidth={2.5} fill="url(#quizGrad)" name="Score %" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            )}
          </div>

          {/* Saved for Revision (Bookmarks with Show All + Remove) */}
          {bookmarkedLessons.length > 0 && (
            <div className="card p-5 sm:p-6 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <Bookmark className="h-4 w-4 text-amber-400" />
                  <h2 className="text-base font-bold text-slate-900 dark:text-white">
                    Saved for Revision ({bookmarkedLessons.length})
                  </h2>
                </div>
                {bookmarkedLessons.length > 6 && (
                  <button
                    type="button"
                    onClick={() => setShowAllBookmarks((v) => !v)}
                    className="text-xs font-semibold text-brand-500 hover:underline"
                  >
                    {showAllBookmarks ? 'Show less' : `Show all (${bookmarkedLessons.length})`}
                  </button>
                )}
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                {(showAllBookmarks ? bookmarkedLessons : bookmarkedLessons.slice(0, 6)).map((ref) => (
                  <div
                    key={ref.key}
                    className="flex items-center justify-between gap-2 rounded-xl border border-slate-200 dark:border-[#242845] bg-slate-50 dark:bg-[#161930] px-3 py-2.5"
                  >
                    <Link to={ref.path} className="min-w-0 flex-1 hover:text-brand-500 transition">
                      <div className="text-xs font-semibold text-slate-900 dark:text-white truncate">
                        {ref.subtopic.title}
                      </div>
                      <div className="text-[11px] text-slate-500 truncate mt-0.5">{ref.module.shortTitle}</div>
                    </Link>
                    <button
                      type="button"
                      onClick={() => toggleBookmark(ref.key)}
                      className="rounded-lg p-1 text-slate-400 hover:text-rose-500 hover:bg-slate-200/60 dark:hover:bg-[#232746] shrink-0"
                      title="Remove bookmark"
                      aria-label={`Remove ${ref.subtopic.title} from bookmarks`}
                    >
                      <X className="h-3.5 w-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* My Lesson Notes Revision Hub */}
          <div className="card p-5 sm:p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <NotebookPen className="h-4 w-4 text-brand-400" />
                <h2 className="text-base font-bold text-slate-900 dark:text-white">
                  My Lesson Notes ({savedNotes.length})
                </h2>
              </div>
              {Object.keys(progress.lessonNotes || {}).some((k) => progress.lessonNotes?.[k]?.trim()) && (
                <div className="relative w-full sm:w-56">
                  <Search className="h-3.5 w-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={notesQuery}
                    onChange={(e) => setNotesQuery(e.target.value)}
                    placeholder="Search your notes..."
                    className="w-full rounded-xl border border-slate-200 dark:border-[#262a4a] bg-slate-50 dark:bg-[#14172b] pl-8 pr-3 py-1.5 text-xs text-slate-800 dark:text-slate-200"
                  />
                </div>
              )}
            </div>
            {savedNotes.length === 0 ? (
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Open any lesson and jot takeaways inside <strong>My Personal Notes</strong> — they’ll appear here for fast exam &amp; interview revision!
              </p>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {savedNotes.map(({ ref, text }) => (
                  <Link
                    key={ref.key}
                    to={ref.path}
                    className="rounded-xl border border-slate-200 dark:border-[#242845] bg-slate-50/70 dark:bg-[#161930] p-3.5 hover:border-brand-400 transition space-y-1.5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-bold text-slate-900 dark:text-white truncate">
                        {ref.subtopic.title}
                      </span>
                      <span className="text-[10px] text-slate-400 shrink-0">{ref.module.shortTitle}</span>
                    </div>
                    <p className="text-xs text-slate-600 dark:text-slate-300 line-clamp-3 whitespace-pre-line">
                      {text}
                    </p>
                  </Link>
                ))}
              </div>
            )}
          </div>

          {/* All 12 Modules Breakdown with Search */}
          <div className="card p-5 sm:p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="text-base font-bold text-slate-900 dark:text-white">
                All {MODULES.length} Modules Breakdown
              </h2>
              <div className="relative w-full sm:w-52">
                <Search className="h-3.5 w-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={moduleQuery}
                  onChange={(e) => setModuleQuery(e.target.value)}
                  placeholder="Filter modules..."
                  className="w-full rounded-xl border border-slate-200 dark:border-[#262a4a] bg-slate-50 dark:bg-[#14172b] pl-8 pr-3 py-1.5 text-xs text-slate-800 dark:text-slate-200"
                />
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filteredModules.map((m) => {
                const total = m.sections.reduce((a, s) => a + s.subtopics.length, 0);
                const done = m.sections.reduce(
                  (a, s) => a + s.subtopics.filter((st) => completedSet.has(`${m.slug}/${st.slug}`)).length,
                  0
                );
                return (
                  <Link
                    key={m.slug}
                    to={`/${m.slug}/`}
                    className="block rounded-xl border border-slate-100 dark:border-[#212541] p-3.5 hover:border-brand-400/60 transition"
                  >
                    <ProgressBar
                      value={done}
                      max={total}
                      label={`M${m.number}: ${m.title} (${done}/${total})`}
                      colorClass={MODULE_ACCENT_STYLES[m.slug].dot}
                    />
                  </Link>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right 4 columns */}
        <div className="xl:col-span-4 space-y-5">
          {/* Active Path Highlight + ETA Pacing */}
          <div className="rounded-2xl p-5 bg-gradient-to-br from-[#1d1847] via-[#171b36] to-[#0f1326] border border-[#2f2b63] text-white space-y-3">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[11px] font-bold uppercase tracking-wider text-violet-300">
                Active Learning Path
              </span>
              <span className="badge bg-white/10 text-white">{activePathPct}%</span>
            </div>
            <h3 className="text-lg font-bold leading-snug">{activePath.title}</h3>
            <p className="text-xs text-slate-300 leading-relaxed flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5 text-emerald-400 shrink-0" />
              {etaInfo.label}
            </p>
            <div className="w-full h-1.5 rounded-full bg-white/15 overflow-hidden">
              <div
                className="h-full rounded-full bg-gradient-to-r from-brand-400 to-emerald-400 transition-all"
                style={{ width: `${activePathPct}%` }}
              />
            </div>
            <div className="flex items-center gap-2 pt-1">
              <Link to={nextLessonPath} className="btn-primary text-xs py-2 flex-1">
                {activePathDone > 0 ? 'Resume Track' : 'Start Track'} <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <Link
                to="/learning-paths/"
                className="rounded-xl border border-white/20 px-3 py-2 text-xs font-semibold hover:bg-white/10 transition"
              >
                Change
              </Link>
            </div>
          </div>

          {/* Needs Review Queue (< 70% quiz score) */}
          {weakQuizzes.length > 0 && (
            <div className="card p-5 space-y-3 border-rose-200/70 dark:border-rose-900/50">
              <div className="flex items-center gap-2">
                <AlertCircle className="h-4 w-4 text-rose-500" />
                <h2 className="text-sm font-bold text-slate-900 dark:text-white">
                  Needs Review ({weakQuizzes.length})
                </h2>
              </div>
              <div className="space-y-2">
                {weakQuizzes.slice(0, 4).map(({ ref, score, total, pct: qPct }) => (
                  <Link
                    key={ref.key}
                    to={ref.path}
                    className="flex items-center justify-between gap-2 rounded-xl bg-rose-50/60 dark:bg-rose-950/25 px-3 py-2 text-xs hover:bg-rose-100/70 dark:hover:bg-rose-950/40 transition"
                  >
                    <span className="font-medium text-slate-800 dark:text-slate-200 truncate">
                      {ref.subtopic.title}
                    </span>
                    <span className="badge bg-rose-500/15 text-rose-600 dark:text-rose-300 shrink-0">
                      {score}/{total} ({qPct}%)
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          )}

          {/* Milestones */}
          <div className="card p-5 space-y-3">
            <div className="flex items-center gap-2">
              <Trophy className="h-4 w-4 text-amber-400" />
              <h2 className="text-sm font-bold text-slate-900 dark:text-white">Milestones</h2>
            </div>
            <div className="grid grid-cols-2 gap-2">
              {milestones.map((m) => (
                <div
                  key={m.label}
                  className={`rounded-xl border px-3 py-2 text-xs ${
                    m.unlocked
                      ? 'border-emerald-500/40 bg-emerald-50/60 dark:bg-emerald-950/25 text-emerald-800 dark:text-emerald-300'
                      : 'border-slate-200/70 dark:border-[#242845] bg-slate-50/50 dark:bg-[#14172b] text-slate-400'
                  }`}
                >
                  <div className="font-bold truncate flex items-center gap-1">
                    {m.unlocked && <CheckCircle2 className="h-3 w-3 shrink-0" />}
                    <span className="truncate">{m.label}</span>
                  </div>
                  <div className="text-[10px] opacity-80 mt-0.5">{m.unlocked ? 'Unlocked' : m.hint}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Suggested Next Steps */}
          <div className="space-y-3">
            <h2 className="text-sm font-bold text-slate-900 dark:text-white">Suggested next steps</h2>
            {recommendedNext.map((ref, idx) => {
              const badges = [
                { text: 'Resume', cls: 'bg-brand-500/15 text-brand-600 dark:text-brand-300' },
                { text: 'Recommended', cls: 'bg-rose-500/15 text-rose-600 dark:text-rose-300' },
                { text: 'Up next', cls: 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-300' },
                { text: 'Skill boost', cls: 'bg-amber-500/15 text-amber-700 dark:text-amber-300' },
              ];
              const b = badges[idx % badges.length];
              return (
                <Link key={ref.key} to={ref.path} className="card-hover p-4 block space-y-2">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="font-bold text-sm text-slate-900 dark:text-white leading-snug">
                      {ref.subtopic.title}
                    </h3>
                    <ArrowRight className="h-4 w-4 text-slate-400 shrink-0 mt-0.5" />
                  </div>
                  <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-2">
                    {ref.section.title} · {ref.subtopic.readTimeMinutes}m
                  </p>
                  <span className={`badge ${b.cls}`}>{b.text}</span>
                </Link>
              );
            })}
          </div>

          {/* Recently Visited with Relative Time & Quiz Score */}
          <div className="card p-5 space-y-3">
            <h2 className="text-sm font-bold text-slate-900 dark:text-white">Recently visited</h2>
            {recentLessons.length === 0 ? (
              <p className="text-xs text-slate-500">Open any lesson to track your history here.</p>
            ) : (
              <div className="space-y-2">
                {recentLessons.map(({ ref, visitedAt }) => {
                  const q = progress.quizScores[ref.key];
                  return (
                    <Link
                      key={ref.key}
                      to={ref.path}
                      className="flex items-center justify-between gap-2 rounded-xl bg-slate-50 dark:bg-[#181c36] px-3 py-2 text-xs hover:bg-brand-50 dark:hover:bg-[#22264a] transition"
                    >
                      <div className="min-w-0">
                        <div className="font-medium text-slate-800 dark:text-slate-200 truncate">
                          {ref.subtopic.title}
                        </div>
                        <div className="text-[10px] text-slate-400">
                          {formatRelativeTime(visitedAt)}
                          {q ? ` · Quiz ${q.score}/${q.total}` : ''}
                        </div>
                      </div>
                      {completedSet.has(ref.key) ? (
                        <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500 shrink-0" />
                      ) : (
                        <ArrowRight className="h-3.5 w-3.5 text-slate-400 shrink-0" />
                      )}
                    </Link>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
