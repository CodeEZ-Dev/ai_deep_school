import React, { useState } from 'react';
import { Lightbulb, Eye, EyeOff, CheckCircle2, Circle } from 'lucide-react';
import type { HomeworkTier } from '../../types/curriculum';
import { useAcademy } from '../../hooks/useProgress';

const TIER_STYLES = {
  Beginner: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800',
  Intermediate: 'bg-amber-50 text-amber-700 dark:bg-amber-950/60 dark:text-amber-300 border-amber-200 dark:border-amber-800',
  Advanced: 'bg-rose-50 text-rose-700 dark:bg-rose-950/60 dark:text-rose-300 border-rose-200 dark:border-rose-800',
};

export const Homework: React.FC<{ lessonKey: string; tiers: HomeworkTier[] }> = ({
  lessonKey,
  tiers,
}) => {
  const { progress, toggleHomeworkComplete } = useAcademy();
  const [activeTier, setActiveTier] = useState(0);
  const [openHints, setOpenHints] = useState<Record<string, boolean>>({});
  const [openSolutions, setOpenSolutions] = useState<Record<string, boolean>>({});

  const tier = tiers[activeTier];
  if (!tier) return null;

  const isDone = progress.completedHomework.includes(`${lessonKey}:${tier.level}`);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap gap-2">
          {tiers.map((t, idx) => {
            const tierDone = progress.completedHomework.includes(`${lessonKey}:${t.level}`);
            return (
              <button
                key={t.level}
                type="button"
                onClick={() => setActiveTier(idx)}
                className={`inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs sm:text-sm font-semibold transition ${
                  activeTier === idx
                    ? TIER_STYLES[t.level] + ' ring-2 ring-offset-1 ring-brand-500/30 dark:ring-offset-slate-900'
                    : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'
                }`}
              >
                {tierDone && <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />}
                {t.level}
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={() => toggleHomeworkComplete(lessonKey, tier.level)}
          className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-semibold transition ${
            isDone
              ? 'bg-emerald-600 text-white hover:bg-emerald-700'
              : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-700'
          }`}
        >
          {isDone ? <CheckCircle2 className="h-3.5 w-3.5" /> : <Circle className="h-3.5 w-3.5" />}
          {isDone ? `${tier.level} Done` : `Mark ${tier.level} Done`}
        </button>
      </div>

      <div className="space-y-3">
        {tier.tasks.map((task, idx) => {
          const id = `${tier.level}-${idx}`;
          return (
            <div
              key={id}
              className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 space-y-3"
            >
              <p className="text-sm text-slate-800 dark:text-slate-200 leading-relaxed">
                <strong className="text-brand-600 dark:text-brand-400 mr-2">Task {idx + 1}:</strong>
                {task.question}
              </p>

              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => setOpenHints((p) => ({ ...p, [id]: !p[id] }))}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-amber-200 dark:border-amber-800 bg-amber-50 dark:bg-amber-950/30 px-3 py-1.5 text-xs font-medium text-amber-800 dark:text-amber-300 hover:bg-amber-100 dark:hover:bg-amber-950/60 transition"
                >
                  <Lightbulb className="h-3.5 w-3.5" />
                  {openHints[id] ? 'Hide Hint' : 'Show Hint'}
                </button>
                <button
                  type="button"
                  onClick={() => setOpenSolutions((p) => ({ ...p, [id]: !p[id] }))}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-brand-200 dark:border-brand-800 bg-brand-50 dark:bg-brand-950/30 px-3 py-1.5 text-xs font-medium text-brand-700 dark:text-brand-300 hover:bg-brand-100 dark:hover:bg-brand-950/60 transition"
                >
                  {openSolutions[id] ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
                  {openSolutions[id] ? 'Hide Answer Key' : 'Request Answer Key'}
                </button>
              </div>

              {openHints[id] && (
                <div className="rounded-lg bg-amber-50/70 dark:bg-amber-950/20 border border-amber-200/70 dark:border-amber-900/60 p-3 text-xs sm:text-sm text-amber-900 dark:text-amber-200">
                  <strong>Hint:</strong> {task.hint}
                </div>
              )}

              {openSolutions[id] && (
                <div className="rounded-lg bg-emerald-50/70 dark:bg-emerald-950/20 border border-emerald-200/70 dark:border-emerald-900/60 p-3 text-xs sm:text-sm text-emerald-950 dark:text-emerald-200 whitespace-pre-line">
                  <strong className="block mb-1">Solution / Answer Key:</strong>
                  {task.answer}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
