import React, { useMemo } from 'react';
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
import { useAcademy } from '../../hooks/useProgress';
import { ProgressBar } from '../../components/ProgressBar/ProgressBar';

export const DashboardPage: React.FC = () => {
  const {
    progress,
    resetProgress,
    exportProgress,
    importProgress,
    todayCompleted,
    dailyGoal,
    setDailyGoal,
  } = useAcademy();
  const fileInputRef = React.useRef<HTMLInputElement>(null);
  const bookmarkedLessons = (progress.bookmarks || [])
    .map((k) => ALL_LESSONS.find((l) => l.key === k))
    .filter((l): l is (typeof ALL_LESSONS)[number] => !!l);

  const completedCount = progress.completedLessons.length;
  const pct = Math.round((completedCount / Math.max(TOTAL_LESSONS, 1)) * 100);
  const estHours = Math.round(
    progress.completedLessons.reduce((sum, key) => {
      const found = ALL_LESSONS.find((l) => l.key === key);
      return sum + (found?.subtopic.readTimeMinutes || 10);
    }, 0) / 6
  ) / 10;

  const quizEntries = Object.entries(progress.quizScores);
  const avgQuizPct =
    quizEntries.length > 0
      ? Math.round(
          (quizEntries.reduce((sum, [, q]) => sum + q.score / Math.max(q.total, 1), 0) /
            quizEntries.length) *
            100
        )
      : 0;

  const activePath =
    LEARNING_PATHS.find((lp) => lp.id === progress.selectedPath) || LEARNING_PATHS[0];

  const weekData = useMemo(() => {
    const labels = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
    const now = new Date();
    const todayIdx = (now.getDay() + 6) % 7;
    const log = progress.dailyLog || {};
    return labels.map((day, idx) => {
      const d = new Date(now);
      d.setDate(now.getDate() - (todayIdx - idx));
      const iso = d.toISOString().slice(0, 10);
      return { day, lessons: log[iso] || 0, isToday: idx === todayIdx };
    });
  }, [progress.dailyLog]);

  const quizTrend = useMemo(() => {
    if (quizEntries.length === 0) {
      return [
        { name: 'Quiz 1', score: 0 },
        { name: 'Quiz 2', score: 0 },
        { name: 'Quiz 3', score: 0 },
      ];
    }
    return quizEntries
      .sort((a, b) => a[1].lastAttempt - b[1].lastAttempt)
      .slice(-8)
      .map(([key, val], idx) => ({
        name: key.split('/')[1]?.slice(0, 10) || `Q${idx + 1}`,
        score: Math.round((val.score / Math.max(val.total, 1)) * 100),
      }));
  }, [quizEntries]);

  const recentLessons = progress.visitedLessons
    .map((v) => ({
      ref: ALL_LESSONS.find((l) => l.key === v.key),
      visitedAt: v.visitedAt,
    }))
    .filter((x): x is { ref: (typeof ALL_LESSONS)[number]; visitedAt: number } => !!x.ref)
    .slice(0, 4);

  const recommendedNext = useMemo(() => {
    const candidates = ALL_LESSONS.filter(
      (l) => activePath.modules.includes(l.module.slug) && !progress.completedLessons.includes(l.key)
    );
    return candidates.slice(0, 4);
  }, [activePath.modules, progress.completedLessons]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      {/* Learnix Greeting Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            Welcome back 👋
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            What are you learning today? Track your progress across all {MODULES.reduce((a, m) => a + m.sections.length, 0)} syllabus sections.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          {/* Daily Goal Adjuster */}
          <div className="inline-flex items-center gap-2 rounded-xl border border-slate-200 dark:border-[#262a4a] bg-white dark:bg-[#131528] px-3 py-1.5 text-xs">
            <span className="text-slate-500 dark:text-slate-400 font-medium">Daily goal:</span>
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
          </div>

          <button
            type="button"
            onClick={exportProgress}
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
                window.alert(ok ? 'Progress restored successfully!' : 'Invalid backup file.');
              };
              reader.readAsText(file);
              e.target.value = '';
            }}
          />

          <button
            type="button"
            onClick={() => {
              if (window.confirm('Reset all saved lesson completions, quiz scores, and homework status?')) {
                resetProgress();
              }
            }}
            className="btn-secondary text-xs py-2"
          >
            <RotateCcw className="h-3.5 w-3.5" /> Reset
          </button>
        </div>
      </div>

      {bookmarkedLessons.length > 0 && (
        <div className="card p-5 space-y-3">
          <div className="flex items-center gap-2">
            <Bookmark className="h-4 w-4 text-amber-400" />
            <h2 className="text-sm font-bold text-slate-900 dark:text-white">
              Saved for Revision ({bookmarkedLessons.length})
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
            {bookmarkedLessons.slice(0, 8).map((ref) => (
              <Link
                key={ref.key}
                to={ref.path}
                className="rounded-xl border border-slate-200 dark:border-[#242845] bg-slate-50 dark:bg-[#161930] px-3 py-2.5 hover:border-brand-400 transition"
              >
                <div className="text-xs font-semibold text-slate-900 dark:text-white truncate">
                  {ref.subtopic.title}
                </div>
                <div className="text-[11px] text-slate-500 truncate mt-0.5">{ref.module.shortTitle}</div>
              </Link>
            ))}
          </div>
        </div>
      )}

      {/* Main Learnix Bento Grid */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
        {/* Left 8 columns */}
        <div className="xl:col-span-8 space-y-6">
          {/* 4 Bold KPI Cards */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { label: 'Lessons done', value: String(completedCount), sub: `${pct}% of ${TOTAL_LESSONS}`, color: 'text-emerald-500', icon: CheckCircle2 },
              { label: 'Hours learned', value: `${estHours}h`, sub: `${todayCompleted}/${dailyGoal} today`, color: 'text-brand-400', icon: Clock },
              { label: 'Avg quiz score', value: quizEntries.length ? `${avgQuizPct}%` : '—', sub: `${quizEntries.length} taken`, color: 'text-violet-400', icon: Award },
              { label: 'Current streak', value: `${Math.max(progress.streakDays, 1)}d`, sub: 'Active daily', color: 'text-amber-400', icon: Flame },
            ].map((k) => {
              const Icon = k.icon;
              return (
                <div key={k.label} className="card p-4 sm:p-5 space-y-2.5">
                  <div className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400 font-medium">
                    <Icon className={`h-3.5 w-3.5 ${k.color}`} />
                    <span className="truncate">{k.label}</span>
                  </div>
                  <div className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
                    {k.value}
                  </div>
                  <div className={`text-xs font-semibold ${k.color}`}>{k.sub}</div>
                </div>
              );
            })}
          </div>

          {/* Weekly Activity Bar Chart + Quick Actions */}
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
                    <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fill: '#94a3b8', fontSize: 11 }} />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: '#0e1121',
                        border: '1px solid #292e54',
                        borderRadius: '10px',
                        color: '#fff',
                        fontSize: '12px',
                      }}
                    />
                    <Bar dataKey="lessons" radius={[8, 8, 0, 0]} name="Lessons completed">
                      {weekData.map((entry, idx) => (
                        <Cell
                          key={idx}
                          fill={entry.isToday ? '#7c5cff' : entry.lessons > 0 ? '#10b981' : '#334155'}
                        />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>

              {/* Per-module inline bars inside card (Learnix style!) */}
              <div className="space-y-3 pt-2 border-t border-slate-100 dark:border-[#212541]">
                {MODULES.slice(0, 3).map((m) => {
                  const total = m.sections.reduce((a, s) => a + s.subtopics.length, 0);
                  const done = m.sections.reduce(
                    (a, s) =>
                      a + s.subtopics.filter((st) => progress.completedLessons.includes(`${m.slug}/${st.slug}`)).length,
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

            {/* Learnix Quick Action Stack */}
            <div className="md:col-span-4 space-y-2.5">
              {[
                { to: '/python/variables/', label: 'Open Python IDE', icon: Sparkles, accent: 'text-brand-400' },
                { to: '/syllabus/', label: 'Explore Syllabus', icon: BookOpen, accent: 'text-emerald-400' },
                { to: '/practice/', label: 'Practice Lab', icon: ClipboardCheck, accent: 'text-violet-400' },
                { to: '/projects/', label: 'Capstone Projects', icon: FolderGit2, accent: 'text-amber-400' },
                { to: '/interviews/', label: 'Interview Prep', icon: Briefcase, accent: 'text-rose-400' },
                { to: '/learning-paths/', label: 'Switch Path', icon: Compass, accent: 'text-cyan-400' },
              ].map((act) => {
                const Icon = act.icon;
                return (
                  <Link
                    key={act.to}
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

          {/* Quiz Performance Trend Area Chart (PUZZLE style!) */}
          <div className="card p-5 sm:p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h2 className="text-base font-bold text-slate-900 dark:text-white">
                  Quiz Performance Trend
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {quizEntries.length
                    ? `Average ${avgQuizPct}% across ${quizEntries.length} completed quizzes`
                    : 'Submit your first lesson quiz to plot your accuracy trend'}
                </p>
              </div>
              <span className="badge bg-emerald-50 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-300">
                {quizEntries.length ? `${avgQuizPct}% Avg` : 'No quizzes yet'}
              </span>
            </div>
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
                  <XAxis dataKey="name" tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                  <YAxis domain={[0, 100]} tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#0e1121',
                      border: '1px solid #292e54',
                      borderRadius: '10px',
                      color: '#fff',
                      fontSize: '12px',
                    }}
                  />
                  <Area type="monotone" dataKey="score" stroke="#7c5cff" strokeWidth={2.5} fill="url(#quizGrad)" name="Score %" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* All 6 Modules Progress */}
          <div className="card p-5 sm:p-6 space-y-4">
            <h2 className="text-base font-bold text-slate-900 dark:text-white">
              All Modules Breakdown
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {MODULES.map((m) => {
                const total = m.sections.reduce((a, s) => a + s.subtopics.length, 0);
                const done = m.sections.reduce(
                  (a, s) =>
                    a + s.subtopics.filter((st) => progress.completedLessons.includes(`${m.slug}/${st.slug}`)).length,
                  0
                );
                return (
                  <Link key={m.slug} to={`/${m.slug}/`} className="block rounded-xl border border-slate-100 dark:border-[#212541] p-3.5 hover:border-brand-400/60 transition">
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

        {/* Right 4 columns — Learnix Suggested Next Steps Rail */}
        <div className="xl:col-span-4 space-y-5">
          {/* Active Path Highlight */}
          <div className="rounded-2xl p-5 bg-gradient-to-br from-[#1d1847] via-[#171b36] to-[#0f1326] border border-[#2f2b63] text-white space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-bold uppercase tracking-wider text-violet-300">
                Active Learning Path
              </span>
              <span className="badge bg-white/10 text-white">{activePath.duration}</span>
            </div>
            <h3 className="text-lg font-bold leading-snug">{activePath.title}</h3>
            <p className="text-xs text-slate-300 leading-relaxed">{activePath.audience}</p>
            <div className="flex items-center gap-2 pt-1">
              <Link to={recommendedNext[0]?.path || activePath.recommendedStart} className="btn-primary text-xs py-2 flex-1">
                Resume Track <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <Link to="/learning-paths/" className="rounded-xl border border-white/20 px-3 py-2 text-xs font-semibold hover:bg-white/10 transition">
                Change
              </Link>
            </div>
          </div>

          {/* Suggested Next Steps (Learnix Style) */}
          <div className="space-y-3">
            <h2 className="text-sm font-bold text-slate-900 dark:text-white">
              Suggested next steps
            </h2>
            {recommendedNext.map((ref, idx) => {
              const badges = [
                { text: 'Resume', cls: 'bg-brand-500/15 text-brand-600 dark:text-brand-300' },
                { text: 'Recommended', cls: 'bg-rose-500/15 text-rose-600 dark:text-rose-300' },
                { text: 'Up next', cls: 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-300' },
                { text: 'Skill boost', cls: 'bg-amber-500/15 text-amber-700 dark:text-amber-300' },
              ];
              const b = badges[idx % badges.length];
              return (
                <Link
                  key={ref.key}
                  to={ref.path}
                  className="card-hover p-4 block space-y-2"
                >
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

          {/* Recently Visited */}
          <div className="card p-5 space-y-3">
            <h2 className="text-sm font-bold text-slate-900 dark:text-white">Recently visited</h2>
            {recentLessons.length === 0 ? (
              <p className="text-xs text-slate-500">
                Open any lesson to track your history here.
              </p>
            ) : (
              <div className="space-y-2">
                {recentLessons.map(({ ref }) => (
                  <Link
                    key={ref.key}
                    to={ref.path}
                    className="flex items-center justify-between gap-2 rounded-xl bg-slate-50 dark:bg-[#181c36] px-3 py-2 text-xs hover:bg-brand-50 dark:hover:bg-[#22264a] transition"
                  >
                    <span className="font-medium text-slate-800 dark:text-slate-200 truncate">
                      {ref.subtopic.title}
                    </span>
                    {progress.completedLessons.includes(ref.key) ? (
                      <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500 shrink-0" />
                    ) : (
                      <ArrowRight className="h-3.5 w-3.5 text-slate-400 shrink-0" />
                    )}
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
