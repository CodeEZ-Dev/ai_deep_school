import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Compass } from 'lucide-react';
import { LEARNING_PATHS } from '../../data/learningPaths';
import { ALL_LESSONS, getModuleBySlug, MODULE_ACCENT_STYLES } from '../../data/syllabus';
import { useAcademy } from '../../hooks/useProgress';
import { ProgressBar } from '../../components/ProgressBar/ProgressBar';

export const LearningPathsPage: React.FC = () => {
  const { progress, setSelectedPath } = useAcademy();

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <div className="space-y-2 max-w-3xl">
        <div className="badge bg-brand-50 text-brand-700 dark:bg-brand-950/60 dark:text-brand-300 border border-brand-200 dark:border-brand-800">
          <Compass className="h-3.5 w-3.5" /> Structured Tracks
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white">
          Learning Paths
        </h1>
        <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
          Choose from 6 curated roadmaps covering all 10 modules — from zero-coding Python foundations to RAG, GenAI, Agentic AI with LangGraph, and MCP. Your active path and progress save locally.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {LEARNING_PATHS.map((path) => {
          const isSelected = progress.selectedPath === path.id;
          const modSet = new Set(path.modules);
          const pathLessons = ALL_LESSONS.filter((l) => modSet.has(l.module.slug));
          const completedInPath = pathLessons.filter((l) =>
            progress.completedLessons.includes(l.key)
          ).length;
          const pct = pathLessons.length
            ? Math.round((completedInPath / pathLessons.length) * 100)
            : 0;

          return (
            <div
              key={path.id}
              className={`card-hover p-6 flex flex-col justify-between gap-6 ${
                isSelected
                  ? 'ring-2 ring-brand-500 border-brand-400/70 dark:border-brand-500/70 bg-gradient-to-br from-brand-50/50 via-white to-violet-50/30 dark:from-[#1d1847] dark:via-[#14172e] dark:to-[#111324]'
                  : ''
              }`}
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="badge bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
                      {path.duration}
                    </span>
                    <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                      {path.modules.length} modules · {pathLessons.length} lessons
                    </span>
                  </div>
                  {isSelected && (
                    <span className="badge bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">
                      <CheckCircle2 className="h-3.5 w-3.5" /> Active Path
                    </span>
                  )}
                </div>

                <div>
                  <h2 className="text-xl font-bold text-slate-900 dark:text-white">{path.title}</h2>
                  <p className="text-xs font-semibold text-brand-600 dark:text-brand-400 mt-1">
                    Ideal for: {path.audience}
                  </p>
                </div>

                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  {path.description}
                </p>

                <div className="flex flex-wrap gap-1.5">
                  {path.modules.map((ms) => {
                    const mod = getModuleBySlug(ms);
                    if (!mod) return null;
                    return (
                      <Link
                        key={ms}
                        to={`/${ms}/`}
                        className={`badge ${MODULE_ACCENT_STYLES[ms].badge} hover:opacity-85 transition`}
                      >
                        M{mod.number}: {mod.shortTitle}
                      </Link>
                    );
                  })}
                </div>

                <div className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                    <span>Track Progress</span>
                    <span className="font-semibold text-slate-700 dark:text-slate-200">
                      {completedInPath}/{pathLessons.length} ({pct}%)
                    </span>
                  </div>
                  <ProgressBar value={pct} colorClass={isSelected ? 'bg-emerald-500' : 'bg-brand-500'} />
                </div>

                <ul className="space-y-1.5 pt-1">
                  {path.outcomes.map((o) => (
                    <li key={o} className="flex items-start gap-2 text-sm text-slate-700 dark:text-slate-300">
                      <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0 mt-0.5" />
                      <span>{o}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-slate-100 dark:border-slate-800">
                <Link
                  to={path.recommendedStart}
                  onClick={() => setSelectedPath(path.id)}
                  className="btn-primary"
                >
                  {completedInPath > 0 ? 'Continue Track' : 'Start Track'} <ArrowRight className="h-4 w-4" />
                </Link>
                {!isSelected && (
                  <button
                    type="button"
                    onClick={() => setSelectedPath(path.id)}
                    className="btn-secondary"
                  >
                    Set as Active
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
