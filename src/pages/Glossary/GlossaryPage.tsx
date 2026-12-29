import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { BookOpenCheck, Search, ArrowRight, Lightbulb } from 'lucide-react';
import { GLOSSARY_ENTRIES, type GlossaryEntry } from '../../data/glossary';

const CATEGORIES: ('All' | GlossaryEntry['category'])[] = [
  'All',
  'Foundations',
  'Python',
  'Math & Stats',
  'ML',
  'Deep Learning',
  'GenAI & RAG',
  'Agents & MCP',
];

export const GlossaryPage: React.FC = () => {
  const [query, setQuery] = useState('');
  const [cat, setCat] = useState<'All' | GlossaryEntry['category']>('All');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return GLOSSARY_ENTRIES.filter((entry) => {
      if (cat !== 'All' && entry.category !== cat) return false;
      if (!q) return true;
      return (
        entry.term.toLowerCase().includes(q) ||
        entry.definition.toLowerCase().includes(q) ||
        entry.analogy.toLowerCase().includes(q) ||
        entry.category.toLowerCase().includes(q)
      );
    }).sort((a, b) => a.term.localeCompare(b.term));
  }, [query, cat]);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-7">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="space-y-2 max-w-2xl">
          <div className="badge bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800">
            <BookOpenCheck className="h-3.5 w-3.5" /> Plain-English AI Dictionary
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            AI &amp; ML Glossary
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            {GLOSSARY_ENTRIES.length} essential terms explained in one simple sentence plus an everyday analogy — zero jargon walls.
          </p>
        </div>

        <div className="relative w-full md:w-80">
          <Search className="h-4 w-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search term (e.g. token, gradient)..."
            className="w-full rounded-xl border border-slate-200 dark:border-[#272c4d] bg-white dark:bg-[#131528] pl-9 pr-3 py-2.5 text-sm text-slate-900 dark:text-slate-100"
          />
        </div>
      </div>

      <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
        {CATEGORIES.map((c) => (
          <button
            key={c}
            type="button"
            onClick={() => setCat(c)}
            className={`pill-tab shrink-0 ${
              cat === c
                ? 'bg-brand-600 text-white shadow-sm'
                : 'bg-white dark:bg-[#161930] border border-slate-200 dark:border-[#272c4d] text-slate-600 dark:text-slate-300'
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <div className="card p-10 text-center text-sm text-slate-500">
          No glossary terms match &ldquo;{query}&rdquo;. Try searching &ldquo;vector&rdquo;, &ldquo;loss&rdquo;, or &ldquo;API&rdquo;.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((item) => (
            <div key={item.term} className="card p-5 flex flex-col justify-between gap-4">
              <div className="space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <h2 className="font-bold text-slate-900 dark:text-white text-base leading-snug">
                    {item.term}
                  </h2>
                  <span className="badge bg-slate-100 dark:bg-[#1d213b] text-slate-600 dark:text-slate-300 text-[10px] shrink-0">
                    {item.category}
                  </span>
                </div>
                <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                  {item.definition}
                </p>
                <div className="rounded-xl bg-amber-50/70 dark:bg-amber-950/25 border border-amber-200/70 dark:border-amber-900/50 p-2.5 flex items-start gap-2 text-xs text-amber-900 dark:text-amber-200">
                  <Lightbulb className="h-3.5 w-3.5 shrink-0 mt-0.5 text-amber-500" />
                  <span>{item.analogy}</span>
                </div>
              </div>
              <Link
                to={item.lessonPath}
                className="inline-flex items-center gap-1 text-xs font-semibold text-brand-600 dark:text-brand-400 hover:underline w-fit"
              >
                Open full lesson <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
