import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ChevronRight,
  ChevronLeft,
  CheckCircle2,
  Circle,
  Clock,
  Target,
  Lightbulb,
  BookOpen,
  Briefcase,
  Scale,
  AlertTriangle,
  Sparkles,
  Rocket,
  ListChecks,
  HelpCircle,
  ChevronDown,
  ChevronUp,
  Code2,
  Columns,
  Maximize2,
  Bookmark,
  NotebookPen,
} from 'lucide-react';
import {
  ALL_LESSONS,
  getLessonRef,
  getPrevNextLessons,
  getRelatedLessons,
  getSectionBySlug,
  MODULE_ACCENT_STYLES,
} from '../../data/syllabus';
import { getLessonContent } from '../../data/lessons/registry';
import { useAcademy } from '../../hooks/useProgress';
import { FormulaBlock } from '../../components/FormulaBlock/FormulaBlock';
import { CodeEditor } from '../../components/CodeEditor/CodeEditor';
import { VisualDiagram } from '../../components/VisualDiagram/VisualDiagram';
import { Quiz } from '../../components/Quiz/Quiz';
import { Homework } from '../../components/Homework/Homework';
import { StudyCompanion } from '../../components/StudyCompanion/StudyCompanion';
import { ReadingProgressBar } from '../../components/ProgressBar/ProgressBar';
import { SectionOverviewPage } from '../Module/ModuleOverviewPage';

const Expandable: React.FC<{
  title: string;
  subtitle?: string;
  defaultOpen?: boolean;
  icon?: React.ReactNode;
  children: React.ReactNode;
}> = ({ title, subtitle, defaultOpen = true, icon, children }) => {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <section className="card overflow-hidden">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="w-full flex items-center justify-between gap-3 px-5 py-4 text-left hover:bg-slate-50/70 dark:hover:bg-[#191d36] transition"
      >
        <div className="flex items-center gap-3 min-w-0">
          {icon && <span className="shrink-0 text-brand-500">{icon}</span>}
          <div className="min-w-0">
            <h2 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white truncate">
              {title}
            </h2>
            {subtitle && (
              <p className="text-[11px] sm:text-xs text-slate-500 dark:text-slate-400 truncate">
                {subtitle}
              </p>
            )}
          </div>
        </div>
        {open ? (
          <ChevronUp className="h-4 w-4 text-slate-400 shrink-0" />
        ) : (
          <ChevronDown className="h-4 w-4 text-slate-400 shrink-0" />
        )}
      </button>
      {open && (
        <div className="px-5 pb-5 pt-2 border-t border-slate-100 dark:border-[#212541]">
          {children}
        </div>
      )}
    </section>
  );
};

export const LessonPage: React.FC = () => {
  const { moduleSlug = '', slug = '' } = useParams();
  const {
    progress,
    isLessonComplete,
    toggleLessonComplete,
    isBookmarked,
    toggleBookmark,
    saveLessonNote,
    recordVisit,
  } = useAcademy();
  const [openExercises, setOpenExercises] = useState<Record<number, boolean>>({});
  const [openInterviews, setOpenInterviews] = useState<Record<number, boolean>>({});
  const [rightPanelTab, setRightPanelTab] = useState<'ide' | 'companion'>('ide');
  const [splitMode, setSplitMode] = useState(true);

  const ref = getLessonRef(moduleSlug, slug);

  useEffect(() => {
    if (ref) recordVisit(ref.key);
  }, [ref, recordVisit]);

  if (!ref) {
    const sec = getSectionBySlug(moduleSlug, slug);
    if (sec) return <SectionOverviewPage />;
    return (
      <div className="max-w-3xl mx-auto px-4 py-20 text-center space-y-4">
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Lesson Not Found</h1>
        <p className="text-slate-600 dark:text-slate-400">
          We couldn’t find <code>/{moduleSlug}/{slug}/</code>.
        </p>
        <Link to="/syllabus/" className="btn-primary">
          Browse Complete Syllabus
        </Link>
      </div>
    );
  }

  const lesson = getLessonContent(ref);
  const hasCode = lesson.hasCodeExample !== false && !!lesson.codeExample.code.trim();
  const completed = isLessonComplete(ref.key);
  const saved = isBookmarked(ref.key);
  const noteText = progress.lessonNotes?.[ref.key] || '';
  const { prev, next } = getPrevNextLessons(ref.key);
  const related = getRelatedLessons(ref, 4);
  const accent = MODULE_ACCENT_STYLES[ref.module.slug];
  const siblings = ALL_LESSONS.filter(
    (l) => l.module.slug === ref.module.slug && l.section.number === ref.section.number
  );

  // If this lesson has no coding example, keep the right pane cleanly on Study Companion!
  const effectiveRightTab = hasCode ? rightPanelTab : 'companion';

  return (
    <>
      <ReadingProgressBar />

      {/* PySchool.ai-Inspired Horizontal Lesson Stepper Bar */}
      <div className="sticky top-[76px] z-20 border-b border-slate-200/80 dark:border-[#212541] bg-white/95 dark:bg-[#0e101f]/95 backdrop-blur-lg">
        <div className="flex items-center justify-between gap-2 px-4 py-2">
          <div className="flex items-center gap-2 min-w-0 flex-1">
            <Link
              to={`/${ref.module.slug}/${ref.section.slug}/`}
              className="hidden sm:inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-brand-600 to-violet-500 px-3 py-1.5 text-xs font-semibold text-white shrink-0"
            >
              {ref.section.title}
            </Link>

            {prev && (
              <Link
                to={prev.path}
                className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-slate-200 dark:border-[#2a2f52] bg-slate-50 dark:bg-[#161930] text-slate-600 dark:text-slate-300 hover:border-brand-400 transition"
                title={`Previous: ${prev.subtopic.title}`}
              >
                <ChevronLeft className="h-4 w-4" />
              </Link>
            )}

            {/* Sibling Lesson Pill Strip */}
            <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar min-w-0">
              {siblings.map((sib, idx) => {
                const isActive = sib.key === ref.key;
                const sibDone = isLessonComplete(sib.key);
                return (
                  <Link
                    key={sib.key}
                    to={sib.path}
                    className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-medium shrink-0 border transition ${
                      isActive
                        ? 'border-brand-500 bg-brand-50 text-brand-700 dark:bg-brand-950/60 dark:text-brand-200 font-semibold'
                        : 'border-slate-200 dark:border-[#262a4a] bg-white dark:bg-[#15182e] text-slate-600 dark:text-slate-400 hover:border-brand-400/60'
                    }`}
                  >
                    <span className="font-mono text-[10px] opacity-60">{idx + 1}.</span>
                    <span className="max-w-[140px] truncate">{sib.subtopic.title}</span>
                    {sibDone && <CheckCircle2 className="h-3 w-3 text-emerald-500 shrink-0" />}
                  </Link>
                );
              })}
            </div>

            {next && (
              <Link
                to={next.path}
                className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-slate-200 dark:border-[#2a2f52] bg-slate-50 dark:bg-[#161930] text-slate-600 dark:text-slate-300 hover:border-brand-400 transition"
                title={`Next: ${next.subtopic.title}`}
              >
                <ChevronRight className="h-4 w-4" />
              </Link>
            )}
          </div>

          {/* Split-IDE View Toggle (Desktop) */}
          <div className="hidden xl:flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={() => setSplitMode((v) => !v)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 dark:border-[#2a2f52] bg-slate-50 dark:bg-[#161930] px-2.5 py-1 text-xs font-medium text-slate-700 dark:text-slate-200 hover:border-brand-400 transition"
              title="Toggle Split IDE layout"
            >
              {splitMode ? <Maximize2 className="h-3.5 w-3.5" /> : <Columns className="h-3.5 w-3.5" />}
              {splitMode ? 'Focus Read' : 'Split IDE'}
            </button>
          </div>
        </div>
      </div>

      {/* Main Split-Pane Workspace (Boot.dev + PyMentor + PySchool Fusion!) */}
      <div
        className={`mx-auto px-4 sm:px-6 py-6 ${
          splitMode
            ? 'max-w-[1680px] grid grid-cols-1 xl:grid-cols-12 gap-6 items-start'
            : 'max-w-4xl space-y-6'
        }`}
      >
        {/* LEFT PANE: Structured 28-Point Lesson Reading Surface */}
        <article className={`${splitMode ? 'xl:col-span-7' : ''} space-y-5 min-w-0`}>
          {/* Breadcrumb + Completion Header */}
          <header className="card p-5 sm:p-6 space-y-4">
            <nav
              className="flex items-center flex-wrap gap-1.5 text-[11px] text-slate-500"
              aria-label="Breadcrumb"
            >
              <Link to="/" className="hover:text-brand-500">Home</Link>
              <ChevronRight className="h-3 w-3" />
              <Link to={`/${ref.module.slug}/`} className="hover:text-brand-500">
                {ref.module.shortTitle}
              </Link>
              <ChevronRight className="h-3 w-3" />
              <Link to={`/${ref.module.slug}/${ref.section.slug}/`} className="hover:text-brand-500">
                {ref.section.title}
              </Link>
            </nav>

            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-2">
                <span className={`badge ${accent.badge}`}>Module {ref.module.number}</span>
                <span className="badge bg-slate-100 dark:bg-[#1e2240] text-slate-700 dark:text-slate-300">
                  {lesson.difficulty}
                </span>
                <span className="inline-flex items-center gap-1 text-xs text-slate-500">
                  <Clock className="h-3.5 w-3.5" /> {lesson.readTimeMinutes} min
                </span>
                {ref.subtopic.isExpandedCurriculum && (
                  <span className="badge bg-indigo-50 text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300">
                    <Sparkles className="h-3 w-3" /> Expanded
                  </span>
                )}
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => toggleBookmark(ref.key)}
                  className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-semibold transition ${
                    saved
                      ? 'bg-amber-500/20 text-amber-700 dark:text-amber-300 border border-amber-400/50'
                      : 'border border-slate-200 dark:border-[#2a2f52] bg-white dark:bg-[#181b33] text-slate-600 dark:text-slate-300 hover:border-amber-400'
                  }`}
                  title={saved ? 'Remove from revision bookmarks' : 'Save for revision'}
                >
                  <Bookmark className={`h-3.5 w-3.5 ${saved ? 'fill-current' : ''}`} />
                  {saved ? 'Saved' : 'Save'}
                </button>

                <button
                  type="button"
                  onClick={() => toggleLessonComplete(ref.key)}
                  className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-1.5 text-xs font-semibold transition ${
                    completed
                      ? 'bg-emerald-600 text-white hover:bg-emerald-500'
                      : 'border border-slate-200 dark:border-[#2a2f52] bg-white dark:bg-[#181b33] text-slate-700 dark:text-slate-200 hover:border-emerald-400'
                  }`}
                >
                  {completed ? <CheckCircle2 className="h-3.5 w-3.5" /> : <Circle className="h-3.5 w-3.5" />}
                  {completed ? 'Completed' : 'Mark Completed'}
                </button>
              </div>
            </div>

            <div className="space-y-1.5">
              <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
                {lesson.title}
              </h1>
              <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed">
                {lesson.subtitle}
              </p>
            </div>

            {/* Clean PyMentor-Style Immediate Definition & Why Bullets */}
            <div className="pt-4 border-t border-slate-100 dark:border-[#212541] space-y-4 lesson-prose text-sm sm:text-[15px]">
              <p className="leading-relaxed text-slate-800 dark:text-slate-200">
                <strong className="text-slate-950 dark:text-white font-bold">
                  What is {lesson.title}?{' '}
                </strong>
                {lesson.introduction}
              </p>

              <p className="leading-relaxed text-slate-700 dark:text-slate-300">
                <strong className="text-slate-900 dark:text-white font-semibold">
                  In simple words:{' '}
                </strong>
                {lesson.simpleExplanation}
              </p>

              <div>
                <h2 className="text-sm font-bold text-slate-900 dark:text-white mb-2">
                  Why {lesson.title}?
                </h2>
                {lesson.whyBullets && lesson.whyBullets.length > 0 ? (
                  <ul className="space-y-1.5 text-sm">
                    {lesson.whyBullets.map((item, idx) => {
                      const colonIdx = item.indexOf(':');
                      return (
                        <li key={idx}>
                          {colonIdx > 0 ? (
                            <>
                              <strong className="text-slate-900 dark:text-white">
                                {item.slice(0, colonIdx)}:
                              </strong>
                              {item.slice(colonIdx + 1)}
                            </>
                          ) : (
                            item
                          )}
                        </li>
                      );
                    })}
                  </ul>
                ) : (
                  <p className="text-sm">{lesson.whyImportant}</p>
                )}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-1">
                <div className="rounded-xl border border-amber-200/70 dark:border-amber-900/50 p-3.5 bg-amber-50/50 dark:bg-amber-950/20">
                  <div className="text-[11px] font-bold uppercase tracking-wider text-amber-800 dark:text-amber-300 mb-1 flex items-center gap-1.5">
                    <Lightbulb className="h-3.5 w-3.5" /> Real-World Analogy
                  </div>
                  <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                    {lesson.analogy}
                  </p>
                </div>
                <div className="rounded-xl border border-slate-200 dark:border-[#262a4a] p-3.5 bg-slate-50/60 dark:bg-[#161930]">
                  <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5">
                    Where It’s Used
                  </div>
                  <ul className="space-y-1 text-xs sm:text-sm text-slate-700 dark:text-slate-300">
                    {lesson.realWorldApplications.slice(0, 3).map((app, i) => (
                      <li key={i}>{app}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            <div className="rounded-xl bg-brand-50/60 dark:bg-[#191c3a] border border-brand-200/60 dark:border-[#2c315a] p-4 space-y-2">
              <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-brand-700 dark:text-brand-300">
                <Target className="h-3.5 w-3.5" /> Learning Objectives
              </div>
              <ul className="space-y-1 text-xs sm:text-sm text-slate-700 dark:text-slate-200">
                {lesson.objectives.map((obj, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 text-brand-500 shrink-0 mt-0.5" />
                    <span>{obj}</span>
                  </li>
                ))}
              </ul>
            </div>
          </header>

          {/* Step-by-Step */}
          <Expandable
            title="Step-by-Step Breakdown"
            subtitle="Trace how it works from input to output"
            icon={<ListChecks className="h-4 w-4" />}
          >
            <ol className="space-y-2.5 pt-2">
              {lesson.conceptualSteps.map((st, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-3 rounded-xl border border-slate-200 dark:border-[#242845] bg-slate-50/60 dark:bg-[#161930] p-3.5"
                >
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-brand-600 text-white text-xs font-bold">
                    {idx + 1}
                  </span>
                  <div>
                    <h3 className="font-bold text-xs sm:text-sm text-slate-900 dark:text-white">
                      {st.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mt-0.5 leading-relaxed">
                      {st.detail}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </Expandable>

          {/* Visual Diagram */}
          <VisualDiagram
            kind={lesson.diagram.kind}
            title={lesson.diagram.title}
            caption={lesson.diagram.caption}
          />

          {/* Formulas & Worked Examples */}
          <Expandable
            title="Mathematical Intuition, Formulas & Worked Examples"
            subtitle="KaTeX equations with symbol definitions and worked numbers"
            icon={<Sparkles className="h-4 w-4" />}
          >
            <div className="space-y-5 pt-2">
              <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                {lesson.mathIntuition}
              </p>
              {lesson.formulas.map((f, i) => (
                <FormulaBlock key={i} formula={f} />
              ))}
              <div className="space-y-3">
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  Worked Examples
                </h3>
                {lesson.workedExamples.map((ex, i) => (
                  <div
                    key={i}
                    className="rounded-xl border border-slate-200 dark:border-[#242845] bg-slate-50/70 dark:bg-[#161930] p-4 space-y-2"
                  >
                    <h4 className="font-bold text-slate-900 dark:text-white text-sm">{ex.title}</h4>
                    <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300">{ex.problem}</p>
                    <ol className="list-decimal pl-5 space-y-1 text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                      {ex.steps.map((s, si) => (
                        <li key={si}>{s}</li>
                      ))}
                    </ol>
                    <div className="rounded-lg bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-900 px-3 py-2 text-xs sm:text-sm font-semibold text-emerald-800 dark:text-emerald-300">
                      Result: {ex.result}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Expandable>

          {/* When NOT in Split Mode and lesson has code, render CodeEditor inline */}
          {!splitMode && hasCode && (
            <Expandable
              title="Interactive Python Playground"
              subtitle="Edit and run in browser with Pyodide"
              icon={<Code2 className="h-4 w-4" />}
            >
              <div className="pt-2">
                <CodeEditor key={ref.key} example={lesson.codeExample} />
              </div>
            </Expandable>
          )}

          {/* Pros / Cons / Comparisons */}
          <Expandable
            title="Strengths, Limitations & Comparisons"
            subtitle="When to use, when not to use, and trade-offs"
            defaultOpen={false}
            icon={<Scale className="h-4 w-4" />}
          >
            <div className="space-y-4 pt-2">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div className="rounded-xl border border-emerald-200 dark:border-emerald-900 bg-emerald-50/50 dark:bg-emerald-950/20 p-3.5 space-y-1.5">
                  <h3 className="font-bold text-xs text-emerald-800 dark:text-emerald-300">Advantages</h3>
                  <ul className="list-disc pl-4 space-y-1 text-xs sm:text-sm text-slate-700 dark:text-slate-300">
                    {lesson.advantages.map((a, i) => <li key={i}>{a}</li>)}
                  </ul>
                </div>
                <div className="rounded-xl border border-rose-200 dark:border-rose-900 bg-rose-50/50 dark:bg-rose-950/20 p-3.5 space-y-1.5">
                  <h3 className="font-bold text-xs text-rose-800 dark:text-rose-300">Limitations</h3>
                  <ul className="list-disc pl-4 space-y-1 text-xs sm:text-sm text-slate-700 dark:text-slate-300">
                    {lesson.disadvantages.map((d, i) => <li key={i}>{d}</li>)}
                  </ul>
                </div>
                <div className="rounded-xl border border-brand-200 dark:border-brand-900 bg-brand-50/50 dark:bg-brand-950/20 p-3.5 space-y-1.5">
                  <h3 className="font-bold text-xs text-brand-800 dark:text-brand-300">When to Use</h3>
                  <ul className="list-disc pl-4 space-y-1 text-xs sm:text-sm text-slate-700 dark:text-slate-300">
                    {lesson.whenToUse.map((w, i) => <li key={i}>{w}</li>)}
                  </ul>
                </div>
                <div className="rounded-xl border border-amber-200 dark:border-amber-900 bg-amber-50/50 dark:bg-amber-950/20 p-3.5 space-y-1.5">
                  <h3 className="font-bold text-xs text-amber-800 dark:text-amber-300">When NOT to Use</h3>
                  <ul className="list-disc pl-4 space-y-1 text-xs sm:text-sm text-slate-700 dark:text-slate-300">
                    {lesson.whenNotToUse.map((w, i) => <li key={i}>{w}</li>)}
                  </ul>
                </div>
              </div>
              {lesson.comparisons.length > 0 && (
                <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-[#242845]">
                  <table className="w-full text-xs text-left">
                    <thead className="bg-slate-100 dark:bg-[#1a1e38] uppercase text-slate-500">
                      <tr>
                        <th className="px-3 py-2.5">Comparison</th>
                        <th className="px-3 py-2.5">This Topic</th>
                        <th className="px-3 py-2.5">Related</th>
                        <th className="px-3 py-2.5">Prefer</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200 dark:divide-[#242845]">
                      {lesson.comparisons.map((c, i) => (
                        <tr key={i}>
                          <td className="px-3 py-2.5 font-semibold text-slate-900 dark:text-white">{c.concept}</td>
                          <td className="px-3 py-2.5 text-slate-600 dark:text-slate-300">{c.thisTopic}</td>
                          <td className="px-3 py-2.5 text-slate-600 dark:text-slate-300">{c.relatedTopic}</td>
                          <td className="px-3 py-2.5 text-slate-600 dark:text-slate-300">{c.whenToPrefer}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </Expandable>

          {/* Mistakes & Best Practices */}
          <Expandable
            title="My Personal Notes"
            subtitle={noteText ? 'Saved locally in your browser' : 'Jot down key takeaways or questions'}
            defaultOpen={false}
            icon={<NotebookPen className="h-4 w-4" />}
          >
            <div className="pt-2 space-y-2">
              <textarea
                value={noteText}
                onChange={(e) => saveLessonNote(ref.key, e.target.value)}
                rows={4}
                placeholder={`Write your own notes for ${lesson.title}... (auto-saved)`}
                className="w-full rounded-xl border border-slate-200 dark:border-[#2a2f52] bg-slate-50 dark:bg-[#0d0f1e] p-3 text-sm text-slate-800 dark:text-slate-200 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-brand-500/40"
              />
            </div>
          </Expandable>

          <Expandable
            title="Common Mistakes & Best Practices"
            subtitle="Avoid classic pitfalls early"
            defaultOpen={false}
            icon={<AlertTriangle className="h-4 w-4" />}
          >
            <div className="space-y-3 pt-2">
              {lesson.commonMistakes.map((cm, i) => (
                <div
                  key={i}
                  className="rounded-xl border border-amber-200/70 dark:border-amber-900/60 bg-amber-50/50 dark:bg-amber-950/20 p-3.5 text-xs sm:text-sm"
                >
                  <div className="font-semibold text-rose-700 dark:text-rose-300">
                    Mistake: {cm.mistake}
                  </div>
                  <div className="text-slate-700 dark:text-slate-300 mt-1">
                    <strong className="text-emerald-600 dark:text-emerald-400">Fix: </strong>
                    {cm.fix}
                  </div>
                </div>
              ))}
              <ul className="space-y-1.5 text-xs sm:text-sm text-slate-700 dark:text-slate-300 pt-1">
                {lesson.bestPractices.map((bp, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0 mt-0.5" />
                    <span>{bp}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Expandable>

          {/* 3 Practice Exercises */}
          <Expandable
            title="Hands-On Exercises (3 Challenges)"
            subtitle="Test yourself before revealing solutions"
            icon={<Target className="h-4 w-4" />}
          >
            <div className="space-y-3 pt-2">
              {lesson.exercises.map((ex, i) => (
                <div
                  key={i}
                  className="rounded-xl border border-slate-200 dark:border-[#242845] p-4 space-y-2"
                >
                  <h3 className="font-bold text-sm text-slate-900 dark:text-white">
                    Exercise {i + 1}: {ex.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300">{ex.prompt}</p>
                  <p className="text-xs text-amber-800 dark:text-amber-300 bg-amber-50 dark:bg-amber-950/30 rounded-lg px-3 py-1.5">
                    <strong>Hint:</strong> {ex.hint}
                  </p>
                  <button
                    type="button"
                    onClick={() => setOpenExercises((p) => ({ ...p, [i]: !p[i] }))}
                    className="text-xs font-semibold text-brand-500 hover:underline"
                  >
                    {openExercises[i] ? 'Hide Solution' : 'Reveal Solution'}
                  </button>
                  {openExercises[i] && (
                    <div className="space-y-2">
                      {ex.solutionCode && (
                        <pre className="rounded-lg bg-[#0d0f1d] text-emerald-300 p-3 text-xs overflow-x-auto">
                          <code>{ex.solutionCode}</code>
                        </pre>
                      )}
                      <p className="text-xs text-slate-600 dark:text-slate-300">
                        {ex.solutionExplanation}
                      </p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </Expandable>

          {/* Homework */}
          <Expandable
            title="Homework Assignments (3 Tiers)"
            subtitle="Beginner, Intermediate & Advanced with hidden answer keys"
            icon={<BookOpen className="h-4 w-4" />}
          >
            <div className="pt-2">
              <Homework key={ref.key} lessonKey={ref.key} tiers={lesson.homework} />
            </div>
          </Expandable>

          {/* Mini-Project */}
          {lesson.miniProject && (
            <section className="rounded-2xl border border-brand-400/30 bg-gradient-to-br from-[#1d1847] via-[#151832] to-[#0f1326] text-white p-5 sm:p-6 space-y-3">
              <div className="badge bg-white/10 text-violet-200 border border-white/15">
                <Rocket className="h-3.5 w-3.5" /> Mini-Project
              </div>
              <h2 className="text-lg font-bold">{lesson.miniProject.title}</h2>
              <p className="text-xs sm:text-sm text-slate-300">{lesson.miniProject.goal}</p>
              <ol className="list-decimal pl-5 space-y-1 text-xs sm:text-sm text-slate-200">
                {lesson.miniProject.steps.map((s, i) => <li key={i}>{s}</li>)}
              </ol>
              <div className="text-xs font-semibold text-emerald-300">
                Deliverable: {lesson.miniProject.deliverable}
              </div>
            </section>
          )}

          {/* Quiz */}
          <Expandable
            title="Quiz & Assessment"
            subtitle="5 MCQs + Fill-in-the-Blanks (scores saved locally)"
            icon={<HelpCircle className="h-4 w-4" />}
          >
            <div className="pt-2">
              <Quiz key={ref.key} lessonKey={ref.key} mcqs={lesson.mcqs} fillInBlanks={lesson.fillInBlanks} />
            </div>
          </Expandable>

          {/* Interviews */}
          <Expandable
            title="Interview Preparation (3 Key Questions)"
            subtitle="Crisp model answers & tips"
            icon={<Briefcase className="h-4 w-4" />}
          >
            <div className="space-y-2.5 pt-2">
              {lesson.interviewQuestions.map((iq, i) => (
                <div
                  key={i}
                  className="rounded-xl border border-slate-200 dark:border-[#242845] overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => setOpenInterviews((p) => ({ ...p, [i]: !p[i] }))}
                    className="w-full flex items-center justify-between gap-2 px-4 py-3 text-left text-xs sm:text-sm font-semibold text-slate-900 dark:text-white bg-slate-50/70 dark:bg-[#171a33]"
                  >
                    <span>
                      Q{i + 1}. {iq.question}
                    </span>
                    {openInterviews[i] ? (
                      <ChevronUp className="h-4 w-4 shrink-0" />
                    ) : (
                      <ChevronDown className="h-4 w-4 shrink-0" />
                    )}
                  </button>
                  {openInterviews[i] && (
                    <div className="p-4 text-xs sm:text-sm text-slate-700 dark:text-slate-300 space-y-2">
                      <p className="leading-relaxed">{iq.answer}</p>
                      <p className="text-xs text-brand-700 dark:text-brand-300 bg-brand-50 dark:bg-[#1d1c3d] rounded-lg px-3 py-2">
                        <strong>Tip:</strong> {iq.tip}
                      </p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </Expandable>

          {/* Summary & Completion Footer */}
          <section className="rounded-2xl p-6 space-y-4 bg-gradient-to-br from-[#161936] via-[#12152b] to-[#0d1020] border border-[#282e57] text-white">
            <h2 className="text-base font-bold">Summary &amp; Key Takeaways</h2>
            <ul className="space-y-2 text-xs sm:text-sm text-slate-200">
              {lesson.summary.map((s, i) => (
                <li key={i} className="flex items-start gap-2">
                  <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>{s}</span>
                </li>
              ))}
            </ul>
            <div className="pt-3 flex flex-wrap items-center justify-between gap-3 border-t border-white/10">
              <button
                type="button"
                onClick={() => toggleLessonComplete(ref.key)}
                className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs sm:text-sm font-semibold transition ${
                  completed
                    ? 'bg-emerald-500 text-white hover:bg-emerald-600'
                    : 'bg-white text-slate-900 hover:bg-slate-100'
                }`}
              >
                {completed ? <CheckCircle2 className="h-4 w-4" /> : <Circle className="h-4 w-4" />}
                {completed ? 'Completed ✓' : 'Mark as Completed'}
              </button>
              {next && (
                <Link to={next.path} className="btn-primary text-xs sm:text-sm py-2">
                  Next: {next.subtopic.title}
                  <ChevronRight className="h-4 w-4" />
                </Link>
              )}
            </div>
          </section>

          {/* Related topics */}
          {related.length > 0 && (
            <section className="space-y-2.5">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                Related Topics
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {related.map((r) => (
                  <Link
                    key={r.key}
                    to={r.path}
                    className="card-hover p-3.5 flex items-center justify-between gap-2"
                  >
                    <div className="min-w-0">
                      <div className="text-sm font-semibold text-slate-900 dark:text-white truncate">
                        {r.subtopic.title}
                      </div>
                      <div className="text-[11px] text-slate-500 truncate">
                        {r.section.title}
                      </div>
                    </div>
                    <ChevronRight className="h-4 w-4 text-slate-400 shrink-0" />
                  </Link>
                ))}
              </div>
            </section>
          )}
        </article>

        {/* RIGHT STICKY PANE: Boot.dev Python IDE (only when coding is relevant!) + PyMentor Study Companion */}
        {splitMode && (
          <aside className="xl:col-span-5 xl:sticky xl:top-[7.25rem] xl:h-[calc(100vh-8.5rem)] flex flex-col gap-3 min-w-0">
            {/* Switcher Tabs (only show IDE tab when this lesson actually has code!) */}
            {hasCode && (
              <div className="flex items-center gap-1.5 rounded-xl bg-slate-200/70 dark:bg-[#14172b] p-1 border border-slate-200 dark:border-[#242845]">
                <button
                  type="button"
                  onClick={() => setRightPanelTab('ide')}
                  className={`flex-1 inline-flex items-center justify-center gap-2 rounded-lg py-2 text-xs font-bold transition ${
                    effectiveRightTab === 'ide'
                      ? 'bg-white dark:bg-[#23274a] text-slate-900 dark:text-white shadow-sm'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  <Code2 className="h-3.5 w-3.5 text-emerald-500" />
                  Python IDE &amp; Console
                </button>
                <button
                  type="button"
                  onClick={() => setRightPanelTab('companion')}
                  className={`flex-1 inline-flex items-center justify-center gap-2 rounded-lg py-2 text-xs font-bold transition ${
                    effectiveRightTab === 'companion'
                      ? 'bg-white dark:bg-[#23274a] text-slate-900 dark:text-white shadow-sm'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  <Sparkles className="h-3.5 w-3.5 text-brand-400" />
                  Study Companion
                </button>
              </div>
            )}

            {/* Active Pane */}
            <div className="flex-1 min-h-0 overflow-y-auto pr-0.5">
              {effectiveRightTab === 'ide' && hasCode ? (
                <CodeEditor key={ref.key} example={lesson.codeExample} />
              ) : (
                <div className="h-full min-h-[520px]">
                  <StudyCompanion key={ref.key} lesson={lesson} />
                </div>
              )}
            </div>
          </aside>
        )}
      </div>
    </>
  );
};
