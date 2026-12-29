import React, { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, X, ArrowRight, Calculator, Code2, Cpu, BookOpen } from 'lucide-react';
import { ALL_LESSONS, MODULES, MODULE_ACCENT_STYLES } from '../../data/syllabus';
import type { ModuleSlug } from '../../types/curriculum';

interface SearchModalProps {
  open: boolean;
  onClose: () => void;
}

export const SearchModal: React.FC<SearchModalProps> = ({ open, onClose }) => {
  const [query, setQuery] = useState('');
  const [moduleFilter, setModuleFilter] = useState<ModuleSlug | 'all'>('all');
  const [activeIdx, setActiveIdx] = useState(0);
  const navigate = useNavigate();

  useEffect(() => {
    if (!open) return;
    setActiveIdx(0);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return ALL_LESSONS.filter((item) => {
      if (moduleFilter !== 'all' && item.module.slug !== moduleFilter) return false;
      if (!q) return true;
      const haystack = [
        item.subtopic.title,
        item.subtopic.shortDesc,
        item.section.title,
        item.module.title,
        item.subtopic.language || '',
        ...item.subtopic.keywords,
        ...(item.subtopic.formulaNames || []),
        ...(item.subtopic.algorithms || []),
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    }).slice(0, 24);
  }, [query, moduleFilter]);

  useEffect(() => {
    setActiveIdx(0);
  }, [query, moduleFilter]);

  if (!open) return null;

  const goTo = (path: string) => {
    navigate(path);
    onClose();
    setQuery('');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-slate-950/60 backdrop-blur-sm pt-16 sm:pt-24 px-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Global topic search"
    >
      <div
        className="w-full max-w-2xl rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Search Input */}
        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-slate-200 dark:border-slate-800">
          <Search className="h-5 w-5 text-slate-400 shrink-0" />
          <input
            autoFocus
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'ArrowDown') {
                e.preventDefault();
                setActiveIdx((i) => Math.min(i + 1, results.length - 1));
              } else if (e.key === 'ArrowUp') {
                e.preventDefault();
                setActiveIdx((i) => Math.max(i - 1, 0));
              } else if (e.key === 'Enter' && results[activeIdx]) {
                goTo(results[activeIdx].path);
              }
            }}
            placeholder="Search topics, formulas (sigmoid, bayes), algorithms (XGBoost, PCA), Python..."
            className="w-full bg-transparent text-sm sm:text-base text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:ring-0"
          />
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-700 dark:hover:text-slate-200"
            aria-label="Close search"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Module filter pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto px-4 py-2.5 border-b border-slate-100 dark:border-slate-800/80 bg-slate-50/70 dark:bg-slate-950/40">
          <button
            type="button"
            onClick={() => setModuleFilter('all')}
            className={`rounded-full px-3 py-1 text-xs font-medium shrink-0 transition ${
              moduleFilter === 'all'
                ? 'bg-brand-600 text-white'
                : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700'
            }`}
          >
            All ({ALL_LESSONS.length})
          </button>
          {MODULES.map((m) => (
            <button
              key={m.slug}
              type="button"
              onClick={() => setModuleFilter(m.slug)}
              className={`rounded-full px-3 py-1 text-xs font-medium shrink-0 transition ${
                moduleFilter === m.slug
                  ? 'bg-brand-600 text-white'
                  : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700'
              }`}
            >
              {m.shortTitle}
            </button>
          ))}
        </div>

        {/* Results list */}
        <div className="max-h-96 overflow-y-auto divide-y divide-slate-100 dark:divide-slate-800/70">
          {results.length === 0 ? (
            <div className="p-8 text-center text-sm text-slate-500">
              No lessons matched “{query}”. Try keywords like <em>variables</em>, <em>entropy</em>,{' '}
              <em>docker</em>, or <em>transformer</em>.
            </div>
          ) : (
            results.map((item, idx) => {
              const accent = MODULE_ACCENT_STYLES[item.module.slug];
              return (
                <button
                  key={item.key}
                  type="button"
                  onMouseEnter={() => setActiveIdx(idx)}
                  onClick={() => goTo(item.path)}
                  className={`w-full flex items-center justify-between gap-3 px-4 py-3 text-left transition ${
                    idx === activeIdx
                      ? 'bg-brand-50/80 dark:bg-brand-950/40'
                      : 'hover:bg-slate-50 dark:hover:bg-slate-800/50'
                  }`}
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="font-semibold text-sm text-slate-900 dark:text-white truncate">
                        {item.subtopic.title}
                      </span>
                      <span className={`badge ${accent.badge} text-[11px]`}>
                        {item.module.shortTitle}
                      </span>
                      {item.subtopic.formulaNames?.length ? (
                        <span className="badge bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 text-[11px]">
                          <Calculator className="h-3 w-3" /> Formula
                        </span>
                      ) : null}
                      {item.subtopic.algorithms?.length ? (
                        <span className="badge bg-violet-50 dark:bg-violet-950/60 text-violet-700 dark:text-violet-300 text-[11px]">
                          <Cpu className="h-3 w-3" /> Algorithm
                        </span>
                      ) : null}
                      {item.subtopic.language === 'Python' ? (
                        <span className="badge bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 text-[11px]">
                          <Code2 className="h-3 w-3" /> Python
                        </span>
                      ) : (
                        <span className="badge bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 text-[11px]">
                          <BookOpen className="h-3 w-3" /> {item.subtopic.language || 'Concept'}
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-slate-500 dark:text-slate-400 truncate mt-0.5">
                      {item.section.title} — {item.subtopic.shortDesc}
                    </p>
                  </div>
                  <ArrowRight className="h-4 w-4 text-slate-400 shrink-0" />
                </button>
              );
            })
          )}
        </div>

        {/* Footer hints */}
        <div className="px-4 py-2 bg-slate-50 dark:bg-slate-950/60 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-[11px] text-slate-500">
          <span>Use ↑ ↓ to navigate · Enter to open · Esc to close</span>
          <span>Showing {results.length} matches</span>
        </div>
      </div>
    </div>
  );
};
