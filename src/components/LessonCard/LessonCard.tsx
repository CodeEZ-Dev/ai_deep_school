import React from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, Clock, Sparkles, ArrowRight } from 'lucide-react';
import type { FlatLessonRef } from '../../data/syllabus';
import { MODULE_ACCENT_STYLES } from '../../data/syllabus';
import { useAcademy } from '../../hooks/useProgress';

const DIFF_COLORS = {
  Beginner: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300',
  Intermediate: 'bg-amber-50 text-amber-700 dark:bg-amber-950/60 dark:text-amber-300',
  Advanced: 'bg-rose-50 text-rose-700 dark:bg-rose-950/60 dark:text-rose-300',
};

export const LessonCard: React.FC<{ lesson: FlatLessonRef; showSection?: boolean }> = ({
  lesson,
  showSection = false,
}) => {
  const { isLessonComplete } = useAcademy();
  const completed = isLessonComplete(lesson.key);
  const accent = MODULE_ACCENT_STYLES[lesson.module.slug];

  return (
    <Link
      to={lesson.path}
      className="group card-hover flex flex-col justify-between p-4 sm:p-5 h-full"
    >
      <div className="space-y-2.5">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center flex-wrap gap-1.5">
            {showSection && (
              <span className={`badge ${accent.badge}`}>
                {lesson.section.title}
              </span>
            )}
            <span className={`badge ${DIFF_COLORS[lesson.subtopic.difficulty]}`}>
              {lesson.subtopic.difficulty}
            </span>
            {lesson.subtopic.isExpandedCurriculum && (
              <span className="badge bg-indigo-50 text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300">
                <Sparkles className="h-3 w-3" />
                Expanded
              </span>
            )}
          </div>
          {completed && (
            <CheckCircle2 className="h-5 w-5 text-emerald-500 shrink-0" aria-label="Completed" />
          )}
        </div>

        <h3 className="font-bold text-slate-900 dark:text-white group-hover:text-brand-600 dark:group-hover:text-brand-400 transition">
          {lesson.subtopic.title}
        </h3>
        <p className="text-sm text-slate-600 dark:text-slate-400 line-clamp-2 leading-relaxed">
          {lesson.subtopic.shortDesc}
        </p>
      </div>

      <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
        <span className="inline-flex items-center gap-1">
          <Clock className="h-3.5 w-3.5" />
          {lesson.subtopic.readTimeMinutes} min read
        </span>
        <span className="inline-flex items-center gap-1 font-semibold text-brand-600 dark:text-brand-400 group-hover:translate-x-0.5 transition">
          {completed ? 'Review' : 'Start lesson'}
          <ArrowRight className="h-3.5 w-3.5" />
        </span>
      </div>
    </Link>
  );
};
