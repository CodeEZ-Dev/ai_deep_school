import React from 'react';
import { Link } from 'react-router-dom';
import { TOTAL_LESSONS, TOTAL_SECTIONS } from '../../data/syllabus';

export const Footer: React.FC = () => (
  <footer className="mt-16 border-t border-slate-200/80 dark:border-slate-800 bg-white dark:bg-slate-950">
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
        <div className="md:col-span-4 space-y-3">
          <Link
            to="/"
            className="inline-flex items-center rounded-xl dark:bg-white px-2.5 py-1.5 transition hover:opacity-95"
            aria-label="AI Deep School — Home"
          >
            <img
              src={`${import.meta.env.BASE_URL}images/ai-deep-school-logo.webp`}
              alt="AI Deep School — Understand AI. Build the Future."
              width={132}
              height={44}
              loading="lazy"
              decoding="async"
              className="h-11 w-auto object-contain select-none"
            />
          </Link>
          <p className="text-sm text-slate-600 dark:text-slate-400 max-w-md leading-relaxed">
            Learn. Practise. Build. Master. A free, static, interactive learning platform covering {TOTAL_SECTIONS} syllabus sections and {TOTAL_LESSONS} lessons — from zero programming experience to Transformers, RAG, Agentic AI, MCP, and production MLOps.
          </p>
        </div>

        <div className="md:col-span-5 space-y-2 text-sm">
          <div className="font-bold text-slate-900 dark:text-white">Core Tracks</div>
          <ul className="grid grid-cols-2 gap-x-6 gap-y-1.5 text-slate-600 dark:text-slate-400">
            <li><Link to="/start-here/" className="hover:text-brand-600">Start Here (Zero to AI)</Link></li>
            <li><Link to="/python/" className="hover:text-brand-600">Python Programming</Link></li>
            <li><Link to="/statistics/" className="hover:text-brand-600">Statistics &amp; Math</Link></li>
            <li><Link to="/machine-learning/" className="hover:text-brand-600">Machine Learning</Link></li>
            <li><Link to="/mlops/" className="hover:text-brand-600">MLOps</Link></li>
            <li><Link to="/nlp/" className="hover:text-brand-600">NLP</Link></li>
            <li><Link to="/deep-learning/" className="hover:text-brand-600">Deep Learning</Link></li>
            <li><Link to="/rag/" className="hover:text-brand-600">RAG, Agents &amp; APIs</Link></li>
            <li><Link to="/genai/" className="hover:text-brand-600">GenAI &amp; LLMOps</Link></li>
            <li><Link to="/agentic-ai/" className="hover:text-brand-600">Agentic AI &amp; LangGraph</Link></li>
            <li><Link to="/mcp/" className="hover:text-brand-600">MCP</Link></li>
            <li><Link to="/llm-finetune/" className="hover:text-brand-600">LLM Fine-Tune</Link></li>
          </ul>
        </div>

        <div className="md:col-span-3 space-y-2 text-sm">
          <div className="font-bold text-slate-900 dark:text-white">Practice &amp; Career</div>
          <ul className="space-y-1.5 text-slate-600 dark:text-slate-400">
            <li><Link to="/learning-paths/" className="hover:text-brand-600">Learning Paths</Link></li>
            <li><Link to="/news/" className="hover:text-brand-600">AI &amp; Tech News Hub</Link></li>
            <li><Link to="/glossary/" className="hover:text-brand-600">AI Glossary</Link></li>
            <li><Link to="/syllabus/" className="hover:text-brand-600">Complete Syllabus</Link></li>
            <li><Link to="/practice/" className="hover:text-brand-600">Practice &amp; Assignments</Link></li>
            <li><Link to="/projects/" className="hover:text-brand-600">Real-World Projects</Link></li>
            <li><Link to="/interviews/" className="hover:text-brand-600">Interview Prep</Link></li>
            <li><Link to="/dashboard/" className="hover:text-brand-600">My Progress</Link></li>
          </ul>
        </div>
      </div>

      <div className="mt-8 pt-6 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-center text-xs text-slate-500">
        <span>&copy; {new Date().getFullYear()} AI Deep School. All rights reserved.</span>
      </div>
    </div>
  </footer>
);
