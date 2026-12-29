import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, Sparkles, Search, BookMarked, ArrowRight } from 'lucide-react';
import { MODULES, MODULE_ACCENT_STYLES, TOTAL_LESSONS, TOTAL_SECTIONS } from '../../data/syllabus';
import { useAcademy } from '../../hooks/useProgress';
import { ProgressBar } from '../../components/ProgressBar/ProgressBar';

export const SyllabusPage: React.FC = () => {
  const { isLessonComplete, progress } = useAcademy();
  const [filterMod, setFilterMod] = useState<string>('all');
  const [q, setQ] = useState('');

  const query = q.trim().toLowerCase();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-7">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="space-y-2 max-w-2xl">
          <div className="badge bg-brand-50 text-brand-700 dark:bg-brand-950/60 dark:text-brand-300 border border-brand-200 dark:border-brand-800">
            <BookMarked className="h-3.5 w-3.5" /> Complete Curriculum Catalog
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            All {TOTAL_SECTIONS} Syllabus Sections
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            {TOTAL_LESSONS} navigable lessons in exact syllabus order — collapsed sections (#12, #22, #23) expanded and labeled.
          </p>
        </div>

        <div className="relative w-full md:w-80">
          <Search className="h-4 w-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Filter syllabus topics..."
            className="w-full rounded-xl border border-slate-200 dark:border-[#272c4d] bg-white dark:bg-[#131528] pl-9 pr-3 py-2.5 text-sm text-slate-900 dark:text-slate-100"
          />
        </div>
      </div>

      {/* Aspira Pill Filter Row */}
      <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
        <button
          type="button"
          onClick={() => setFilterMod('all')}
          className={`pill-tab ${
            filterMod === 'all'
              ? 'bg-brand-600 text-white shadow-sm'
              : 'bg-white dark:bg-[#161930] border border-slate-200 dark:border-[#272c4d] text-slate-600 dark:text-slate-300'
          }`}
        >
          All Modules ({MODULES.length})
        </button>
        {MODULES.map((m) => (
          <button
            key={m.slug}
            type="button"
            onClick={() => setFilterMod(m.slug)}
            className={`pill-tab ${
              filterMod === m.slug
                ? 'bg-brand-600 text-white shadow-sm'
                : 'bg-white dark:bg-[#161930] border border-slate-200 dark:border-[#272c4d] text-slate-600 dark:text-slate-300'
            }`}
          >
            M{m.number}: {m.shortTitle}
          </button>
        ))}
      </div>

      <div className="space-y-10">
        {MODULES.filter((m) => filterMod === 'all' || m.slug === filterMod).map((mod) => {
          const accent = MODULE_ACCENT_STYLES[mod.slug];
          const modTotal = mod.sections.reduce((a, s) => a + s.subtopics.length, 0);
          const modDone = mod.sections.reduce(
            (a, s) =>
              a + s.subtopics.filter((st) => progress.completedLessons.includes(`${mod.slug}/${st.slug}`)).length,
            0
          );

          const filteredSections = mod.sections
            .map((sec) => ({
              ...sec,
              subtopics: sec.subtopics.filter(
                (st) =>
                  !query ||
                  st.title.toLowerCase().includes(query) ||
                  sec.title.toLowerCase().includes(query) ||
                  st.shortDesc.toLowerCase().includes(query) ||
                  st.keywords.some((k) => k.toLowerCase().includes(query))
              ),
            }))
            .filter((sec) => sec.subtopics.length > 0);

          if (filteredSections.length === 0) return null;

          return (
            <section key={mod.slug} className="space-y-4">
              <div className="card p-5 sm:p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="space-y-1.5">
                  <div className="flex items-center gap-2">
                    <span className={`badge ${accent.badge}`}>Module {mod.number}</span>
                    <Link
                      to={`/${mod.slug}/`}
                      className="text-xs font-semibold text-brand-500 hover:underline inline-flex items-center gap-1"
                    >
                      Course overview <ArrowRight className="h-3 w-3" />
                    </Link>
                  </div>
                  <h2 className="text-2xl font-bold text-slate-900 dark:text-white">{mod.title}</h2>
                  <p className="text-sm text-slate-600 dark:text-slate-400">{mod.description}</p>
                </div>
                <div className="w-full md:w-60 shrink-0">
                  <ProgressBar
                    value={modDone}
                    max={modTotal}
                    label={`${modDone}/${modTotal} completed`}
                    colorClass={accent.dot}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {filteredSections.map((sec) => (
                  <div key={sec.slug} className="card p-5 space-y-3">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <Link
                          to={`/${mod.slug}/${sec.slug}/`}
                          className="text-base font-bold text-slate-900 dark:text-white hover:text-brand-500 transition"
                        >
                          {sec.number}. {sec.title}
                        </Link>
                        <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 line-clamp-2">
                          {sec.description}
                        </p>
                      </div>
                      {sec.isExpandedSection && (
                        <span className="badge bg-indigo-50 text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300 shrink-0 text-[10px]">
                          <Sparkles className="h-3 w-3" /> Expanded
                        </span>
                      )}
                    </div>

                    <ul className="divide-y divide-slate-100 dark:divide-[#202440]">
                      {sec.subtopics.map((st) => {
                        const done = isLessonComplete(`${mod.slug}/${st.slug}`);
                        return (
                          <li key={st.slug}>
                            <Link
                              to={`/${mod.slug}/${st.slug}/`}
                              className="flex items-center justify-between gap-2 py-2 text-xs sm:text-sm text-slate-700 dark:text-slate-300 hover:text-brand-500 transition"
                            >
                              <span className="truncate">{st.title}</span>
                              <span className="flex items-center gap-1.5 shrink-0 text-[11px] font-mono text-slate-400">
                                <span>{st.readTimeMinutes}m</span>
                                {done && <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500" />}
                              </span>
                            </Link>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                ))}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
};
