import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BookOpen,
  Calculator,
  Code2,
  Compass,
  FolderGit2,
  Sparkles,
  CheckCircle2,
  Terminal,
  Sigma,
  BrainCircuit,
  Network,
  MessageSquareText,
  Container,
  Star,
  Clock,
  Bot,
  Workflow,
  Plug,
} from 'lucide-react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  Tooltip,
  Cell,
} from 'recharts';
import { MODULES, TOTAL_LESSONS, TOTAL_SECTIONS } from '../../data/syllabus';
import { LEARNING_PATHS } from '../../data/learningPaths';
import { PROJECTS } from '../../data/projects';
import { useAcademy } from '../../hooks/useProgress';
import type { ModuleSlug } from '../../types/curriculum';

const MODULE_ICONS: Record<string, React.FC<{ className?: string }>> = {
  Compass,
  Code2,
  Sigma,
  BrainCircuit,
  Network,
  MessageSquareText,
  Container,
  Bot,
  Sparkles,
  Workflow,
  Plug,
};

const MODULE_BANNERS: Record<
  ModuleSlug,
  {
    banner: string;
    pastel: string;
    tags: string[];
    hours: string;
    rating: string;
  }
> = {
  'start-here': {
    banner: 'from-emerald-500 via-teal-500 to-cyan-500',
    pastel: 'bg-[#e6fbf5] text-slate-900',
    tags: ['Zero Code', 'Study Plan', 'APIs', 'Errors'],
    hours: '2 hrs',
    rating: '5.0',
  },
  python: {
    banner: 'from-blue-600 via-indigo-600 to-cyan-500',
    pastel: 'bg-[#eef1ff] text-slate-900',
    tags: ['Python', 'OOP', 'NumPy', 'Flask'],
    hours: '24 hrs',
    rating: '4.9',
  },
  statistics: {
    banner: 'from-emerald-600 via-teal-600 to-cyan-500',
    pastel: 'bg-[#e8f8f1] text-slate-900',
    tags: ['Stats', 'Probability', 'CLT', 'EDA'],
    hours: '16 hrs',
    rating: '4.8',
  },
  'machine-learning': {
    banner: 'from-violet-600 via-purple-600 to-indigo-600',
    pastel: 'bg-[#f4eeff] text-slate-900',
    tags: ['Regression', 'XGBoost', 'PCA', 'K-Means'],
    hours: '32 hrs',
    rating: '4.9',
  },
  mlops: {
    banner: 'from-amber-500 via-orange-500 to-rose-500',
    pastel: 'bg-[#fff4e6] text-slate-900',
    tags: ['Docker', 'Git', 'MLflow', 'AWS'],
    hours: '18 hrs',
    rating: '4.8',
  },
  nlp: {
    banner: 'from-teal-600 via-emerald-600 to-sky-500',
    pastel: 'bg-[#e7f7f7] text-slate-900',
    tags: ['TF-IDF', 'Word2Vec', 'Sentiment'],
    hours: '12 hrs',
    rating: '4.8',
  },
  'deep-learning': {
    banner: 'from-rose-600 via-pink-600 to-violet-600',
    pastel: 'bg-[#ffedf3] text-slate-900',
    tags: ['ANN', 'CNN', 'LSTM', 'Transformers'],
    hours: '30 hrs',
    rating: '4.9',
  },
  rag: {
    banner: 'from-cyan-500 via-sky-500 to-indigo-600',
    pastel: 'bg-[#e6f8fc] text-slate-900',
    tags: ['RAG', 'Agents', 'APIs', 'Vectors'],
    hours: '14 hrs',
    rating: '4.9',
  },
  genai: {
    banner: 'from-fuchsia-600 via-purple-600 to-indigo-600',
    pastel: 'bg-[#f8ebff] text-slate-900',
    tags: ['GenAI', 'LangChain', 'LoRA', 'LLMOps'],
    hours: '42 hrs',
    rating: '4.9',
  },
  'agentic-ai': {
    banner: 'from-indigo-600 via-violet-600 to-emerald-500',
    pastel: 'bg-[#edf0ff] text-slate-900',
    tags: ['LangGraph', 'CRAG', 'MCP', 'Deep Agents'],
    hours: '48 hrs',
    rating: '4.9',
  },
  mcp: {
    banner: 'from-sky-500 via-blue-600 to-violet-600',
    pastel: 'bg-[#e8f4ff] text-slate-900',
    tags: ['MCP', 'FastMCP', 'JSON-RPC', 'OAuth'],
    hours: '12 hrs',
    rating: '4.9',
  },
  'llm-finetune': {
    banner: 'from-orange-500 via-amber-500 to-rose-600',
    pastel: 'bg-[#fff2e6] text-slate-900',
    tags: ['LoRA', 'QLoRA', 'BERT', 'ViT'],
    hours: '27 hrs',
    rating: '4.9',
  },
};

export const HomePage: React.FC = () => {
  const { progress } = useAcademy();
  const [filter, setFilter] = useState<'all' | ModuleSlug>('all');

  const weekData = useMemo(() => {
    const labels = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
    const now = new Date();
    const todayIdx = (now.getDay() + 6) % 7; // Mon=0..Sun=6
    const log = progress.dailyLog || {};

    return labels.map((day, idx) => {
      const d = new Date(now);
      d.setDate(now.getDate() - (todayIdx - idx));
      const iso = d.toISOString().slice(0, 10);
      const val = log[iso] || 0;
      return {
        day,
        lessons: val,
        isToday: idx === todayIdx,
      };
    });
  }, [progress.dailyLog]);

  const moduleStats = useMemo(
    () =>
      MODULES.map((m) => {
        const total = m.sections.reduce((a, s) => a + s.subtopics.length, 0);
        const done = m.sections.reduce(
          (a, s) =>
            a +
            s.subtopics.filter((st) => progress.completedLessons.includes(`${m.slug}/${st.slug}`))
              .length,
          0
        );
        const pct = Math.round((done / Math.max(total, 1)) * 100);
        const firstPath = m.sections[0]?.subtopics[0]
          ? `/${m.slug}/${m.sections[0].subtopics[0].slug}/`
          : `/${m.slug}/`;
        return { mod: m, total, done, pct, firstPath };
      }),
    [progress.completedLessons]
  );

  const visibleModules = moduleStats.filter((ms) => filter === 'all' || ms.mod.slug === filter);
  const totalActivityThisWeek = weekData.reduce((a, b) => a + b.lessons, 0);

  return (
    <div className="space-y-10 pb-12">
      {/* PUZZLE-Inspired Midnight Bento Hero Strip */}
      <section className="bg-[#0d1020] text-white border-b border-[#212541]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12 space-y-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl space-y-3.5">
              <div className="inline-flex items-center gap-2 rounded-full bg-white/10 border border-white/15 px-3.5 py-1 text-xs font-semibold text-violet-200">
                <Sparkles className="h-3.5 w-3.5 text-amber-300" />
                {TOTAL_SECTIONS} Syllabus Sections · {TOTAL_LESSONS} Interactive Lessons · 100% Free
              </div>
              <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-[1.08]">
                Understand{' '}
                <span className="bg-gradient-to-r from-brand-300 via-violet-300 to-emerald-300 bg-clip-text text-transparent">
                  AI.
                </span>{' '}
                Build the Future.
              </h1>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-xl">
                Learn. Practise. Build. Master. Plain-English guides, KaTeX formulas, interactive charts, and a split-pane Python IDE right inside your browser.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <Link to="/start-here/what-is-ai-ml-llm/" className="btn-primary px-5 py-3">
                Start from Zero
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/glossary/"
                className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/5 hover:bg-white/10 px-5 py-3 text-sm font-semibold text-white transition"
              >
                AI Glossary
              </Link>
            </div>
          </div>

          {/* 3 Pastel Active Course Cards + Weekly Activity Chart (PUZZLE Image 7!) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-3 gap-4">
              {moduleStats.slice(0, 3).map(({ mod, total, done, pct }) => {
                const Icon = MODULE_ICONS[mod.icon] || BookOpen;
                const style = MODULE_BANNERS[mod.slug];
                return (
                  <Link
                    key={mod.slug}
                    to={`/${mod.slug}/`}
                    className={`${style.pastel} group rounded-2xl p-5 flex flex-col justify-between gap-4 transition hover:-translate-y-0.5 hover:shadow-xl`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="space-y-1">
                        <h2 className="font-extrabold text-base text-slate-900 leading-snug">
                          {mod.shortTitle}
                        </h2>
                        <ul className="text-xs text-slate-600 space-y-0.5">
                          <li>• {mod.sections.length} syllabus sections</li>
                          <li>• {total - done} lessons left</li>
                        </ul>
                      </div>
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-slate-900 text-white">
                        <Icon className="h-4 w-4" />
                      </div>
                    </div>
                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between text-xs font-extrabold text-slate-900">
                        <span className="text-slate-500 font-medium">Progress</span>
                        <span>{pct}%</span>
                      </div>
                      <div className="h-2 w-full rounded-full bg-slate-900/15 overflow-hidden">
                        <div
                          className="h-full rounded-full bg-slate-900 transition-all duration-300"
                          style={{ width: `${Math.max(pct, done > 0 ? 4 : 0)}%` }}
                        />
                      </div>
                    </div>
                  </Link>
                );
              })}
            </div>

            {/* Activity This Week Mini Chart */}
            <div className="lg:col-span-4 rounded-2xl bg-[#151930] border border-[#252a4c] p-5 flex flex-col justify-between">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-bold text-white">Activity this week</span>
                <span className="badge bg-brand-500/20 text-brand-200 border border-brand-400/30">
                  {totalActivityThisWeek} done
                </span>
              </div>
              <div className="h-28 w-full">
                <ResponsiveContainer>
                  <BarChart data={weekData}>
                    <XAxis
                      dataKey="day"
                      axisLine={false}
                      tickLine={false}
                      tick={{ fill: '#94a3b8', fontSize: 10 }}
                    />
                    <Tooltip
                      cursor={{ fill: 'rgba(255,255,255,0.06)' }}
                      contentStyle={{
                        backgroundColor: '#0b0d1a',
                        border: '1px solid #2b3158',
                        borderRadius: '10px',
                        color: '#fff',
                        fontSize: '12px',
                      }}
                    />
                    <Bar dataKey="lessons" radius={[6, 6, 0, 0]} name="Lessons">
                      {weekData.map((entry, idx) => (
                        <Cell
                          key={idx}
                          fill={
                            entry.isToday
                              ? '#8b73ff'
                              : entry.lessons > 0
                              ? '#4f46e5'
                              : '#262b4f'
                          }
                        />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Aspira-Inspired Course Catalog Grid */}
        <section className="space-y-5">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h2 className="text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white">
                Explore All Courses
              </h2>
              <p className="text-sm text-slate-500 dark:text-slate-400">
                All {MODULES.length} modules covering {TOTAL_SECTIONS} sections and {TOTAL_LESSONS} interactive lessons.
              </p>
            </div>
            <Link
              to="/syllabus/"
              className="btn-secondary text-xs shrink-0 w-fit"
            >
              View All {TOTAL_SECTIONS} Sections <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          {/* Filter Pills */}
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
            <button
              type="button"
              onClick={() => setFilter('all')}
              className={`pill-tab ${
                filter === 'all'
                  ? 'bg-brand-600 text-white shadow-sm'
                  : 'bg-white dark:bg-[#161930] text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-[#272c4d]'
              }`}
            >
              All ({MODULES.length})
            </button>
            {MODULES.map((m) => (
              <button
                key={m.slug}
                type="button"
                onClick={() => setFilter(m.slug)}
                className={`pill-tab ${
                  filter === m.slug
                    ? 'bg-brand-600 text-white shadow-sm'
                    : 'bg-white dark:bg-[#161930] text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-[#272c4d]'
                }`}
              >
                {m.shortTitle}
              </button>
            ))}
          </div>

          {/* Aspira-Style Rich Course Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {visibleModules.map(({ mod, total, done, pct }) => {
              const Icon = MODULE_ICONS[mod.icon] || BookOpen;
              const style = MODULE_BANNERS[mod.slug];
              return (
                <div
                  key={mod.slug}
                  className="card-hover overflow-hidden flex flex-col justify-between"
                >
                  {/* Illustrated Gradient Banner */}
                  <div className={`relative h-36 bg-gradient-to-br ${style.banner} p-4 flex flex-col justify-between overflow-hidden`}>
                    <div className="absolute -right-6 -bottom-6 opacity-20">
                      <Icon className="h-36 w-36 text-white" />
                    </div>
                    <div className="relative flex items-center justify-between">
                      <span className="badge bg-black/30 backdrop-blur-md text-white border border-white/15">
                        Module {mod.number}
                      </span>
                      <span className="badge bg-black/30 backdrop-blur-md text-white border border-white/15">
                        <Star className="h-3 w-3 fill-amber-300 text-amber-300" /> {style.rating}
                      </span>
                    </div>
                    <div className="relative flex items-center gap-2 text-white">
                      <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/20 backdrop-blur-md">
                        <Icon className="h-5 w-5" />
                      </div>
                      <span className="text-xs font-semibold text-white/90">
                        {mod.sections.length} Sections · {total} Lessons
                      </span>
                    </div>
                  </div>

                  {/* Body */}
                  <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                    <div className="space-y-2.5">
                      <div className="flex items-center justify-between text-xs">
                        <span className="badge bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border border-emerald-500/20">
                          {mod.difficultyRange}
                        </span>
                        <span className="inline-flex items-center gap-1 text-slate-500 dark:text-slate-400">
                          <Clock className="h-3.5 w-3.5" /> {style.hours}
                        </span>
                      </div>

                      <h3 className="text-lg font-bold text-slate-900 dark:text-white leading-snug">
                        {mod.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 line-clamp-2 leading-relaxed">
                        {mod.description}
                      </p>

                      {/* Progress Bar */}
                      <div className="space-y-1 pt-1">
                        <div className="flex items-center justify-between text-xs">
                          <span className="text-slate-500 dark:text-slate-400">
                            Progress ({done}/{total})
                          </span>
                          <span className="font-bold text-slate-900 dark:text-white">{pct}%</span>
                        </div>
                        <div className="h-2 w-full rounded-full bg-slate-200 dark:bg-[#232744] overflow-hidden">
                          <div
                            className={`h-full rounded-full bg-gradient-to-r ${style.banner} transition-all duration-300`}
                            style={{ width: `${Math.max(pct, done > 0 ? 4 : 0)}%` }}
                          />
                        </div>
                      </div>

                      {/* Tag Chips */}
                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {style.tags.map((t) => (
                          <span
                            key={t}
                            className="rounded-md bg-slate-100 dark:bg-[#1c203d] px-2 py-0.5 text-[11px] font-medium text-slate-600 dark:text-slate-300"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>

                    <Link
                      to={`/${mod.slug}/`}
                      className={done > 0 ? 'btn-primary w-full' : 'btn-secondary w-full hover:bg-brand-600 hover:text-white dark:hover:bg-brand-600 dark:hover:text-white hover:border-brand-600'}
                    >
                      {done > 0 ? 'Continue Learning' : 'Start Module'}
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* 28-Point Highlights Strip */}
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { icon: Terminal, title: 'Split-Pane Python IDE', desc: 'Read theory on the left and run real Python via Pyodide in the sticky right IDE pane.', color: 'text-emerald-500 bg-emerald-500/10' },
            { icon: Calculator, title: 'KaTeX Math Formulas', desc: 'Every formula explains every symbol, worked numbers, code, and common mistakes.', color: 'text-brand-500 bg-brand-500/10' },
            { icon: FolderGit2, title: `${PROJECTS.length} Capstone Projects`, desc: 'Build SQLite APIs, housing ML, Network Security MLOps, IMDB RNN & LSTM apps.', color: 'text-amber-500 bg-amber-500/10' },
            { icon: CheckCircle2, title: 'Homework & Quizzes', desc: '3 difficulty tiers with hidden solutions, 5 MCQs, and 3 interview Q&As per lesson.', color: 'text-violet-500 bg-violet-500/10' },
          ].map((f) => {
            const Icon = f.icon;
            return (
              <div key={f.title} className="card p-5 space-y-2.5">
                <div className={`rounded-xl p-2.5 w-fit ${f.color}`}>
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="font-bold text-sm text-slate-900 dark:text-white">{f.title}</h3>
                <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">{f.desc}</p>
              </div>
            );
          })}
        </section>

        {/* Learning Paths Strip */}
        <section className="space-y-4">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white">
                Guided Learning Paths
              </h2>
              <p className="text-sm text-slate-500 dark:text-slate-400">
                Curated roadmaps tailored for beginners, engineers, and interview prep.
              </p>
            </div>
            <Link to="/learning-paths/" className="text-sm font-semibold text-brand-600 dark:text-brand-400 hover:underline inline-flex items-center gap-1">
              All paths <Compass className="h-4 w-4" />
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {LEARNING_PATHS.map((lp) => (
              <Link key={lp.id} to={lp.recommendedStart} className="card-hover p-5 flex flex-col justify-between gap-4">
                <div className="space-y-2">
                  <span className="badge bg-brand-50 text-brand-700 dark:bg-brand-950/60 dark:text-brand-300">
                    {lp.duration}
                  </span>
                  <h3 className="font-bold text-slate-900 dark:text-white text-sm leading-snug">
                    {lp.title}
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-2">
                    {lp.audience}
                  </p>
                </div>
                <span className="text-xs font-semibold text-brand-600 dark:text-brand-400 inline-flex items-center gap-1">
                  Start track <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};
