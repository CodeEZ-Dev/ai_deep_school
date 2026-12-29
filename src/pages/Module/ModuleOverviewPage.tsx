import React, { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ChevronRight,
  ChevronDown,
  ChevronUp,
  CheckCircle2,
  Circle,
  Sparkles,
  ArrowRight,
  Code2,
  BookOpen,
  ClipboardCheck,
  Briefcase,
  FolderGit2,
  Calculator,
  Clock,
} from 'lucide-react';
import { ALL_LESSONS, getModuleBySlug, getSectionBySlug, MODULE_ACCENT_STYLES } from '../../data/syllabus';
import { useAcademy } from '../../hooks/useProgress';
import { LessonCard } from '../../components/LessonCard/LessonCard';
import { ProgressRing } from '../../components/ProgressRing/ProgressRing';
import { ProgressBar } from '../../components/ProgressBar/ProgressBar';
import type { ModuleSlug } from '../../types/curriculum';

export const ModuleOverviewPage: React.FC<{ moduleSlug: ModuleSlug }> = ({ moduleSlug }) => {
  const mod = getModuleBySlug(moduleSlug);
  const { progress, isLessonComplete } = useAcademy();
  const [activeTab, setActiveTab] = useState<'modules' | 'overview' | 'resources'>('modules');
  const [openSections, setOpenSections] = useState<Record<number, boolean>>(() => {
    const firstNum = mod?.sections[0]?.number ?? 0;
    const secondNum = mod?.sections[1]?.number ?? -1;
    return { [firstNum]: true, [secondNum]: true };
  });

  if (!mod) return null;

  const accent = MODULE_ACCENT_STYLES[mod.slug];
  const modLessons = ALL_LESSONS.filter((l) => l.module.slug === mod.slug);
  const doneCount = modLessons.filter((l) => progress.completedLessons.includes(l.key)).length;
  const pct = Math.round((doneCount / Math.max(modLessons.length, 1)) * 100);
  const nextLesson = modLessons.find((l) => !progress.completedLessons.includes(l.key)) || modLessons[0];
  const totalMinutes = modLessons.reduce((s, l) => s + l.subtopic.readTimeMinutes, 0);

  const toggleSection = (num: number) => {
    setOpenSections((prev) => ({ ...prev, [num]: !prev[num] }));
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-1.5 text-xs text-slate-500">
        <Link to="/" className="hover:text-brand-500">Home</Link>
        <ChevronRight className="h-3.5 w-3.5" />
        <span className="font-semibold text-slate-900 dark:text-white">{mod.title}</span>
      </nav>

      {/* Image 5 Inspired 2-Column Course Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Main Column (8 cols) */}
        <div className="lg:col-span-8 space-y-6">
          {/* Course Banner Card */}
          <div className="card p-6 sm:p-7 space-y-5">
            <div className="flex flex-col sm:flex-row gap-5">
              <div className={`h-24 w-24 sm:h-28 sm:w-28 shrink-0 rounded-2xl bg-gradient-to-br ${accent.gradient} flex items-center justify-center text-white shadow-lg`}>
                <Code2 className="h-11 w-11" />
              </div>
              <div className="space-y-2.5 flex-1 min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <span className={`badge ${accent.badge}`}>Module {mod.number}</span>
                  <span className="badge bg-slate-100 dark:bg-[#1e2240] text-slate-600 dark:text-slate-300">
                    {mod.difficultyRange}
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs text-slate-500">
                    <Clock className="h-3.5 w-3.5" /> ~{Math.round(totalMinutes / 60)} hrs
                  </span>
                </div>
                <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
                  {mod.title}
                </h1>
                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  {mod.description}
                </p>
              </div>
            </div>

            <ProgressBar
              value={doneCount}
              max={modLessons.length}
              label={`${doneCount} of ${modLessons.length} lessons completed across ${mod.sections.length} sections`}
              colorClass={accent.dot}
            />

            {/* Tab Bar (Modules | Overview | Resources) */}
            <div className="flex items-center gap-6 border-b border-slate-200 dark:border-[#242845] pt-1">
              {[
                { id: 'modules' as const, label: 'Modules' },
                { id: 'overview' as const, label: 'Overview' },
                { id: 'resources' as const, label: 'Resources' },
              ].map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setActiveTab(t.id)}
                  className={`pb-3 text-sm font-semibold border-b-2 transition ${
                    activeTab === t.id
                      ? 'border-brand-500 text-brand-600 dark:text-brand-300'
                      : 'border-transparent text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>
          </div>

          {/* Tab Content: Accordion Modules (Image 5!) */}
          {activeTab === 'modules' && (
            <div className="space-y-3">
              {mod.sections.map((sec) => {
                const sectionLessons = modLessons.filter((l) => l.section.number === sec.number);
                const secDone = sectionLessons.filter((l) => isLessonComplete(l.key)).length;
                const isOpen = !!openSections[sec.number];
                const allDone = secDone === sectionLessons.length && sectionLessons.length > 0;
                return (
                  <div key={sec.slug} className="card overflow-hidden">
                    <button
                      type="button"
                      onClick={() => toggleSection(sec.number)}
                      className="w-full flex items-center justify-between gap-3 px-5 py-4 text-left hover:bg-slate-50/70 dark:hover:bg-[#191c36] transition"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        {isOpen ? (
                          <ChevronUp className="h-4 w-4 text-slate-400 shrink-0" />
                        ) : (
                          <ChevronDown className="h-4 w-4 text-slate-400 shrink-0" />
                        )}
                        <div className="min-w-0">
                          <div className="flex items-center gap-2 flex-wrap">
                            <span className="font-bold text-sm sm:text-base text-slate-900 dark:text-white truncate">
                              Section {sec.number}: {sec.title}
                            </span>
                            {sec.isExpandedSection && (
                              <span className="badge bg-indigo-50 text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300 text-[10px]">
                                <Sparkles className="h-3 w-3" /> Expanded
                              </span>
                            )}
                          </div>
                          <p className="text-xs text-slate-500 dark:text-slate-400 truncate mt-0.5">
                            {sec.description}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <span className="text-xs font-mono text-slate-500 dark:text-slate-400">
                          {secDone} / {sectionLessons.length}
                        </span>
                        {allDone && <CheckCircle2 className="h-4 w-4 text-emerald-500" />}
                      </div>
                    </button>

                    {isOpen && (
                      <div className="border-t border-slate-100 dark:border-[#212541] divide-y divide-slate-100 dark:divide-[#1f233d]">
                        {sectionLessons.map((lesson) => {
                          const done = isLessonComplete(lesson.key);
                          return (
                            <Link
                              key={lesson.key}
                              to={lesson.path}
                              className="flex items-center justify-between gap-3 px-5 py-3 hover:bg-slate-50 dark:hover:bg-[#1a1e38] transition group"
                            >
                              <div className="flex items-center gap-3 min-w-0">
                                {done ? (
                                  <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0" />
                                ) : (
                                  <Circle className="h-4 w-4 text-slate-300 dark:text-slate-600 shrink-0 group-hover:text-brand-400" />
                                )}
                                {lesson.subtopic.language === 'Python' ? (
                                  <Code2 className="h-4 w-4 text-blue-400 shrink-0" />
                                ) : lesson.subtopic.language === 'Math' ? (
                                  <Calculator className="h-4 w-4 text-violet-400 shrink-0" />
                                ) : (
                                  <BookOpen className="h-4 w-4 text-slate-400 shrink-0" />
                                )}
                                <span className="text-sm font-medium text-slate-800 dark:text-slate-200 group-hover:text-brand-500 truncate">
                                  {lesson.subtopic.title}
                                </span>
                              </div>
                              <div className="flex items-center gap-2 shrink-0">
                                <span className="hidden sm:inline badge bg-slate-100 dark:bg-[#1e2240] text-slate-500 dark:text-slate-400 text-[10px]">
                                  {lesson.subtopic.difficulty}
                                </span>
                                <span className="text-xs font-mono text-slate-400 w-9 text-right">
                                  {lesson.subtopic.readTimeMinutes}m
                                </span>
                              </div>
                            </Link>
                          );
                        })}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}

          {activeTab === 'overview' && (
            <div className="card p-6 space-y-4 text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">What you’ll master</h2>
              <p>{mod.description}</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                {mod.sections.slice(0, 8).map((s) => (
                  <div key={s.slug} className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0 mt-0.5" />
                    <span>
                      <strong>{s.title}:</strong> {s.subtopics.length} interactive lessons
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'resources' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                { title: 'Practice & Assignments', desc: 'Hands-on exercises with hints & hidden keys.', to: '/practice/', icon: ClipboardCheck },
                { title: 'End-to-End Projects', desc: 'Apply this module to real portfolio builds.', to: '/projects/', icon: FolderGit2 },
                { title: 'Interview Preparation', desc: 'Key questions & crisp model answers.', to: '/interviews/', icon: Briefcase },
                { title: 'Complete Syllabus', desc: 'Search across all 64 curriculum sections.', to: '/syllabus/', icon: BookOpen },
              ].map((r) => {
                const Icon = r.icon;
                return (
                  <Link key={r.title} to={r.to} className="card-hover p-5 flex items-start gap-3">
                    <div className="rounded-xl bg-brand-500/10 text-brand-500 p-2.5">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="font-bold text-sm text-slate-900 dark:text-white">{r.title}</h3>
                      <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{r.desc}</p>
                    </div>
                  </Link>
                );
              })}
            </div>
          )}
        </div>

        {/* Right Sticky Summary Column (4 cols — Image 5!) */}
        <div className="lg:col-span-4 space-y-5 lg:sticky lg:top-20">
          {/* Circular Course Progress Ring */}
          <div className="card p-6 flex flex-col items-center text-center gap-4">
            <h2 className="text-base font-bold text-slate-900 dark:text-white self-start">
              Course Progress
            </h2>
            <ProgressRing
              percent={pct}
              size={140}
              strokeWidth={12}
              sublabel="Complete"
              colorClass="stroke-brand-500"
            />
            <div className="text-xs text-slate-500 dark:text-slate-400">
              {doneCount} / {modLessons.length} lessons finished
            </div>
          </div>

          {/* Continue Learning Card */}
          {nextLesson && (
            <div className="card p-5 space-y-3">
              <div className="text-xs font-bold uppercase tracking-wider text-slate-400">
                Continue Learning
              </div>
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <div className="font-bold text-sm text-slate-900 dark:text-white truncate">
                    {nextLesson.subtopic.title}
                  </div>
                  <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 truncate">
                    {nextLesson.section.title}
                  </div>
                </div>
                <Link to={nextLesson.path} className="btn-primary text-xs px-3.5 py-2 shrink-0">
                  {doneCount > 0 ? 'Continue' : 'Start'}
                </Link>
              </div>
            </div>
          )}

          {/* Course Resources Panel */}
          <div className="card p-5 space-y-2">
            <h2 className="text-sm font-bold text-slate-900 dark:text-white mb-2">
              Course Resources
            </h2>
            {[
              { label: 'Practice Lab & Homework', to: '/practice/', icon: ClipboardCheck },
              { label: 'Capstone Projects', to: '/projects/', icon: FolderGit2 },
              { label: 'Interview Question Bank', to: '/interviews/', icon: Briefcase },
              { label: 'All Syllabus Sections', to: '/syllabus/', icon: BookOpen },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.label}
                  to={item.to}
                  className="flex items-center justify-between gap-2 rounded-xl px-3 py-2.5 text-xs font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-[#1a1e38] transition"
                >
                  <span className="flex items-center gap-2.5">
                    <Icon className="h-4 w-4 text-brand-400" />
                    {item.label}
                  </span>
                  <ArrowRight className="h-3.5 w-3.5 text-slate-400" />
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export const SectionOverviewPage: React.FC = () => {
  const { moduleSlug = '', slug = '' } = useParams();
  const mod = getModuleBySlug(moduleSlug);
  const sec = getSectionBySlug(moduleSlug, slug);
  if (!mod || !sec) return null;

  const sectionLessons = ALL_LESSONS.filter(
    (l) => l.module.slug === mod.slug && l.section.number === sec.number
  );

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <nav className="flex items-center flex-wrap gap-1.5 text-xs text-slate-500">
        <Link to="/" className="hover:text-brand-500">Home</Link>
        <ChevronRight className="h-3.5 w-3.5" />
        <Link to={`/${mod.slug}/`} className="hover:text-brand-500">{mod.shortTitle}</Link>
        <ChevronRight className="h-3.5 w-3.5" />
        <span className="font-semibold text-slate-900 dark:text-white">{sec.title}</span>
      </nav>

      <div className="card p-6 sm:p-8 space-y-3">
        <span className={`badge ${MODULE_ACCENT_STYLES[mod.slug].badge}`}>
          Module {mod.number} · Section {sec.number}
        </span>
        <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white">{sec.title}</h1>
        <p className="text-slate-600 dark:text-slate-400 max-w-2xl">{sec.description}</p>
        {sec.expandedNote && (
          <div className="rounded-xl bg-indigo-50 dark:bg-indigo-950/30 border border-indigo-200 dark:border-indigo-900 px-4 py-2.5 text-xs text-indigo-800 dark:text-indigo-300 inline-flex items-center gap-2">
            <Sparkles className="h-4 w-4 shrink-0" />
            {sec.expandedNote}
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {sectionLessons.map((lesson) => (
          <LessonCard key={lesson.key} lesson={lesson} />
        ))}
      </div>
    </div>
  );
};
