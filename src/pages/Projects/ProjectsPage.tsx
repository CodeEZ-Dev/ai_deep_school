import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Clock, FolderGit2, CheckCircle2, Rocket } from 'lucide-react';
import { PROJECTS } from '../../data/projects';
import { MODULE_ACCENT_STYLES, MODULES } from '../../data/syllabus';

export const ProjectsPage: React.FC = () => {
  const [filter, setFilter] = useState('all');
  const list = PROJECTS.filter((p) => filter === 'all' || p.difficulty === filter || p.moduleSlug === filter);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-7">
      <div className="space-y-2 max-w-3xl">
        <div className="badge bg-amber-50 text-amber-700 dark:bg-amber-950/60 dark:text-amber-300 border border-amber-200 dark:border-amber-800">
          <FolderGit2 className="h-3.5 w-3.5" /> Portfolio Capstones
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white">
          End-to-End Projects
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-400">
          Ship portfolio-worthy projects spanning SQLite REST APIs, ML pipelines, Network Security MLOps, NLP sentiment analysis, IMDB RNNs, and LSTM text generators.
        </p>
      </div>

      <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
        {['all', 'Beginner', 'Intermediate', 'Advanced'].map((level) => (
          <button
            key={level}
            type="button"
            onClick={() => setFilter(level)}
            className={`pill-tab ${
              filter === level
                ? 'bg-brand-600 text-white shadow-sm'
                : 'bg-white dark:bg-[#161930] border border-slate-200 dark:border-[#272c4d] text-slate-600 dark:text-slate-300'
            }`}
          >
            {level === 'all' ? 'All Levels' : level}
          </button>
        ))}
        {MODULES.map((m) => (
          <button
            key={m.slug}
            type="button"
            onClick={() => setFilter(m.slug)}
            className={`pill-tab ${
              filter === m.slug
                ? 'bg-brand-600 text-white shadow-sm'
                : 'bg-white dark:bg-[#161930] border border-slate-200 dark:border-[#272c4d] text-slate-600 dark:text-slate-300'
            }`}
          >
            {m.shortTitle}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {list.map((proj) => {
          const accent = MODULE_ACCENT_STYLES[proj.moduleSlug];
          return (
            <div key={proj.id} className="card-hover overflow-hidden flex flex-col justify-between">
              <div className={`h-24 bg-gradient-to-r ${accent.gradient} p-5 flex items-end justify-between relative overflow-hidden`}>
                <Rocket className="h-24 w-24 text-white/15 absolute -right-4 -bottom-4" />
                <span className="badge bg-black/30 backdrop-blur-md text-white border border-white/15 capitalize relative">
                  {proj.moduleSlug.replace('-', ' ')}
                </span>
                <span className="badge bg-black/30 backdrop-blur-md text-white border border-white/15 relative">
                  <Clock className="h-3 w-3" /> {proj.duration}
                </span>
              </div>
              <div className="p-6 flex-1 flex flex-col justify-between gap-5">
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <h2 className="text-lg font-bold text-slate-900 dark:text-white">{proj.title}</h2>
                    <span className="badge bg-slate-100 dark:bg-[#1e2240] text-slate-600 dark:text-slate-300 shrink-0">
                      {proj.difficulty}
                    </span>
                  </div>
                  <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">{proj.summary}</p>
                  <div className="flex flex-wrap gap-1.5">
                    {proj.stack.map((tech) => (
                      <span key={tech} className="rounded-md bg-slate-100 dark:bg-[#1e2240] px-2 py-0.5 text-[11px] font-mono text-slate-700 dark:text-slate-300">
                        {tech}
                      </span>
                    ))}
                  </div>
                  <ul className="space-y-1.5 pt-1">
                    {proj.architectureSteps.map((step) => (
                      <li key={step} className="flex items-start gap-2 text-xs sm:text-sm text-slate-700 dark:text-slate-300">
                        <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0 mt-0.5" />
                        <span>{step}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <Link to={proj.relatedLessonPath} className="btn-primary w-fit">
                  Open Walkthrough <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
