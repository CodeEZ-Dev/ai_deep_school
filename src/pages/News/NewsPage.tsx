import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Newspaper,
  ExternalLink,
  Search,
  Sparkles,
  ArrowRight,
  Clock,
  ShieldCheck,
  BookOpen,
} from 'lucide-react';
import {
  CURATED_BRIEFS,
  NEWS_CATEGORIES,
  OFFICIAL_SOURCES,
  type LiveNewsFeed,
  type NewsCategory,
} from '../../data/techNews';

function formatDate(iso: string): string {
  const ts = Date.parse(iso);
  if (Number.isNaN(ts)) return '';
  return new Date(ts).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

export const NewsPage: React.FC = () => {
  const [category, setCategory] = useState<NewsCategory>('All');
  const [query, setQuery] = useState('');
  const [liveFeed, setLiveFeed] = useState<LiveNewsFeed | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    fetch(`${import.meta.env.BASE_URL}news.json`)
      .then((res) => (res.ok ? (res.json() as Promise<LiveNewsFeed>) : null))
      .then((data) => {
        if (active && data && Array.isArray(data.items)) {
          setLiveFeed(data);
        }
      })
      .catch(() => {
        // Gracefully stay on curated student briefs + official directory
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const q = query.trim().toLowerCase();

  const filteredBriefs = useMemo(
    () =>
      CURATED_BRIEFS.filter(
        (b) =>
          (category === 'All' || b.category === category) &&
          (!q ||
            b.title.toLowerCase().includes(q) ||
            b.summary.toLowerCase().includes(q) ||
            b.source.toLowerCase().includes(q) ||
            b.category.toLowerCase().includes(q))
      ),
    [category, q]
  );

  const filteredLive = useMemo(
    () =>
      (liveFeed?.items || []).filter(
        (item) =>
          (category === 'All' || item.category === category) &&
          (!q ||
            item.title.toLowerCase().includes(q) ||
            item.summary.toLowerCase().includes(q) ||
            item.source.toLowerCase().includes(q) ||
            item.category.toLowerCase().includes(q))
      ),
    [liveFeed, category, q]
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="space-y-2 max-w-2xl">
          <div className="badge bg-brand-50 text-brand-700 dark:bg-brand-950/60 dark:text-brand-300 border border-brand-200 dark:border-brand-800">
            <Newspaper className="h-3.5 w-3.5" /> All Technical News in One Place
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            AI &amp; Tech News Hub
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
            High-signal, zero-clickbait updates from official engineering blogs — paired with plain-English student takeaways and direct links to matching lessons.
          </p>
        </div>

        <div className="relative w-full md:w-80">
          <Search className="h-4 w-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search news, models, MCP, Python..."
            className="w-full rounded-xl border border-slate-200 dark:border-[#272c4d] bg-white dark:bg-[#131528] pl-9 pr-3 py-2.5 text-sm text-slate-900 dark:text-slate-100"
          />
        </div>
      </div>

      {/* Category Filter Pills */}
      <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
        {NEWS_CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setCategory(cat)}
            className={`pill-tab shrink-0 ${
              category === cat
                ? 'bg-brand-600 text-white shadow-sm'
                : 'bg-white dark:bg-[#161930] border border-slate-200 dark:border-[#272c4d] text-slate-600 dark:text-slate-300 hover:border-brand-400/60'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Section 1: Curated Student Briefs */}
      <section className="space-y-4">
        <div className="flex items-center justify-between gap-2">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Sparkles className="h-4.5 w-4.5 text-amber-400" />
            Featured Student Briefs
          </h2>
          <span className="text-xs text-slate-500 dark:text-slate-400">
            Plain-English takeaways linked to lessons
          </span>
        </div>

        {filteredBriefs.length === 0 ? (
          <div className="card p-6 text-sm text-slate-500 dark:text-slate-400">
            No curated briefs match your filter. Try selecting <strong>All</strong> categories.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredBriefs.map((brief) => (
              <article key={brief.id} className="card-hover p-5 flex flex-col justify-between gap-4">
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="badge bg-brand-50 text-brand-700 dark:bg-brand-950/60 dark:text-brand-300 text-[10px]">
                      {brief.category}
                    </span>
                    <span className="badge bg-emerald-50 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-300 text-[10px]">
                      {brief.level}
                    </span>
                  </div>
                  <h3 className="font-bold text-base text-slate-900 dark:text-white leading-snug">
                    {brief.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                    {brief.summary}
                  </p>
                  <div className="rounded-xl bg-slate-50 dark:bg-[#171a31] border border-slate-100 dark:border-[#242845] p-3 text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
                    <strong className="text-brand-600 dark:text-brand-400">Why it matters: </strong>
                    {brief.whyItMatters}
                  </div>
                </div>

                <div className="flex items-center justify-between gap-2 pt-3 border-t border-slate-100 dark:border-[#202440]">
                  <Link
                    to={brief.lessonPath}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-600 dark:text-brand-400 hover:underline"
                  >
                    <BookOpen className="h-3.5 w-3.5" />
                    {brief.lessonLabel}
                  </Link>
                  <a
                    href={brief.sourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[11px] font-medium text-slate-500 hover:text-slate-800 dark:hover:text-slate-200"
                  >
                    {brief.source} <ExternalLink className="h-3 w-3" />
                  </a>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      {/* Section 2: Auto-Updated Official Engineering Feed */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">
              Latest from Official Engineering Blogs
            </h2>
            <span className="badge bg-emerald-50 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-300 text-[10px]">
              <ShieldCheck className="h-3 w-3" /> Auto-updated weekly
            </span>
          </div>
          {liveFeed?.lastUpdated && (
            <span className="inline-flex items-center gap-1 text-xs text-slate-500 dark:text-slate-400">
              <Clock className="h-3.5 w-3.5" /> Last updated {formatDate(liveFeed.lastUpdated)}
            </span>
          )}
        </div>

        {loading ? (
          <div className="card p-6 text-sm text-slate-500">Loading latest official feed...</div>
        ) : filteredLive.length === 0 ? (
          <div className="card p-6 space-y-2 text-sm text-slate-600 dark:text-slate-400">
            <p className="font-semibold text-slate-900 dark:text-white">
              Live feed is ready to sync automatically via GitHub Actions.
            </p>
            <p className="text-xs leading-relaxed">
              Once the weekly <strong>Update AI &amp; Tech News Feed</strong> workflow runs on GitHub, the latest posts from Hugging Face, PyTorch, Python Insider, Google Research, LangChain, and Simon Willison appear right here — with zero API keys or spam. You can also browse every official source directly below.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredLive.map((item) => (
              <div key={item.id} className="card-hover p-4 sm:p-5 flex flex-col justify-between gap-3">
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2 text-[11px]">
                    <span className="badge bg-slate-100 dark:bg-[#1e2240] text-slate-700 dark:text-slate-300 text-[10px]">
                      {item.source}
                    </span>
                    <span className="text-slate-500">{formatDate(item.publishedAt)}</span>
                  </div>
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-bold text-sm sm:text-base text-slate-900 dark:text-white hover:text-brand-500 transition flex items-start justify-between gap-2"
                  >
                    <span>{item.title}</span>
                    <ExternalLink className="h-3.5 w-3.5 shrink-0 mt-1 text-slate-400" />
                  </a>
                  {item.summary && (
                    <p className="text-xs text-slate-600 dark:text-slate-400 line-clamp-2 leading-relaxed">
                      {item.summary}
                    </p>
                  )}
                </div>

                <div className="flex items-center justify-between pt-2 border-t border-slate-100 dark:border-[#202440] text-xs">
                  <span className="text-[11px] font-medium text-slate-500">{item.category}</span>
                  <Link
                    to={item.lessonPath}
                    className="inline-flex items-center gap-1 font-semibold text-brand-600 dark:text-brand-400 hover:underline"
                  >
                    {item.lessonLabel} <ArrowRight className="h-3 w-3" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Section 3: Trusted Official Sources Directory */}
      <section className="card p-5 sm:p-6 space-y-4">
        <div>
          <h2 className="text-base font-bold text-slate-900 dark:text-white">
            Trusted Official Sources Directory
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Bookmark these low-hype engineering blogs instead of chasing random social media threads.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {OFFICIAL_SOURCES.map((src) => (
            <a
              key={src.name}
              href={src.url}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-xl border border-slate-200 dark:border-[#242845] bg-slate-50/70 dark:bg-[#161930] p-3.5 hover:border-brand-400 transition space-y-1"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-bold text-xs text-slate-900 dark:text-white truncate">{src.name}</span>
                <ExternalLink className="h-3 w-3 text-slate-400 shrink-0" />
              </div>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-snug">{src.focus}</p>
            </a>
          ))}
        </div>
      </section>
    </div>
  );
};
