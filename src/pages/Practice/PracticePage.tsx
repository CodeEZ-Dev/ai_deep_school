import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ClipboardCheck, CheckCircle2, ArrowRight, Code2 } from 'lucide-react';
import { ALL_LESSONS, MODULE_ACCENT_STYLES } from '../../data/syllabus';
import { useAcademy } from '../../hooks/useProgress';

export const PracticePage: React.FC = () => {
  const { progress } = useAcademy();
  const [tab, setTab] = useState<'python-fn' | 'python-ds' | 'all-hw'>('python-fn');

  const fnPractice = ALL_LESSONS.filter((l) => l.section.number === 6);
  const dsPractice = ALL_LESSONS.filter((l) => l.section.number === 7);
  const featuredHW = ALL_LESSONS.filter((l) =>
    [3, 4, 5, 20, 22, 23, 27, 30, 34, 38, 40, 41, 46, 51, 52, 57, 62].includes(l.section.number)
  ).slice(0, 30);

  const items = tab === 'python-fn' ? fnPractice : tab === 'python-ds' ? dsPractice : featuredHW;

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <div className="space-y-2 max-w-3xl">
        <div className="badge bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800">
          <ClipboardCheck className="h-3.5 w-3.5" /> Hands-On Lab
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white">
          Practice &amp; Assignments
        </h1>
        <p className="text-slate-600 dark:text-slate-400">
          Every subtopic has 3 exercises, Beginner/Intermediate/Advanced homework with hidden solutions, fill-in-the-blanks, and a 5-MCQ quiz. Jump directly into curated problem sets below.
        </p>
      </div>

      <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
        {[
          { id: 'python-fn' as const, label: `Function Practice (${fnPractice.length})` },
          { id: 'python-ds' as const, label: `Data Structure Practice (${dsPractice.length})` },
          { id: 'all-hw' as const, label: `Cross-Module Homework (${featuredHW.length})` },
        ].map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setTab(t.id)}
            className={`pill-tab ${
              tab === t.id
                ? 'bg-brand-600 text-white shadow-sm'
                : 'bg-white dark:bg-[#161930] border border-slate-200 dark:border-[#272c4d] text-slate-700 dark:text-slate-300'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {items.map((item) => {
          const done = progress.completedLessons.includes(item.key);
          const quiz = progress.quizScores[item.key];
          const hwDoneCount = ['Beginner', 'Intermediate', 'Advanced'].filter((lvl) =>
            progress.completedHomework.includes(`${item.key}:${lvl}`)
          ).length;
          return (
            <Link key={item.key} to={item.path} className="group card-hover p-5 flex flex-col justify-between gap-4">
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className={`badge ${MODULE_ACCENT_STYLES[item.module.slug].badge}`}>
                    {item.module.shortTitle}
                  </span>
                  {done && <CheckCircle2 className="h-4 w-4 text-emerald-500" />}
                </div>
                <h2 className="font-bold text-slate-900 dark:text-white group-hover:text-brand-600 transition flex items-center gap-2">
                  <Code2 className="h-4 w-4 text-brand-500 shrink-0" />
                  <span className="truncate">{item.subtopic.title}</span>
                </h2>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 line-clamp-2">
                  {item.subtopic.shortDesc}
                </p>
              </div>
              <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs text-slate-500">
                <span>
                  HW: {hwDoneCount}/3 {quiz ? `· Quiz ${quiz.score}/${quiz.total}` : ''}
                </span>
                <span className="text-brand-600 font-semibold inline-flex items-center gap-1">
                  Open <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
};
