import type { ModuleMeta, ModuleSlug, SubtopicMeta, SyllabusSection } from '../types/curriculum';
import { START_HERE_MODULE } from './syllabus/startHere';
import { PYTHON_MODULE } from './syllabus/python';
import { STATS_MODULE } from './syllabus/stats';
import { ML_MODULE } from './syllabus/ml';
import { MLOPS_MODULE } from './syllabus/mlops';
import { NLP_MODULE } from './syllabus/nlp';
import { DL_MODULE } from './syllabus/dl';
import { RAG_MODULE } from './syllabus/rag';
import { GENAI_MODULE } from './syllabus/genai';
import { AGENTIC_AI_MODULE } from './syllabus/agenticAi';
import { MCP_MODULE } from './syllabus/mcp';
import { LLM_FINETUNE_MODULE } from './syllabus/llmFinetune';

export const MODULES: ModuleMeta[] = [
  START_HERE_MODULE,
  PYTHON_MODULE,
  STATS_MODULE,
  ML_MODULE,
  MLOPS_MODULE,
  NLP_MODULE,
  DL_MODULE,
  RAG_MODULE,
  GENAI_MODULE,
  AGENTIC_AI_MODULE,
  MCP_MODULE,
  LLM_FINETUNE_MODULE,
];

export interface FlatLessonRef {
  key: string; // "<moduleSlug>/<subtopicSlug>"
  path: string; // "/<moduleSlug>/<subtopicSlug>/"
  module: ModuleMeta;
  section: SyllabusSection;
  subtopic: SubtopicMeta;
  globalIndex: number;
}

export const ALL_SECTIONS: SyllabusSection[] = MODULES.flatMap((m) => m.sections);

export const ALL_LESSONS: FlatLessonRef[] = (() => {
  const list: FlatLessonRef[] = [];
  let idx = 0;
  for (const mod of MODULES) {
    for (const section of mod.sections) {
      for (const subtopic of section.subtopics) {
        const key = `${mod.slug}/${subtopic.slug}`;
        list.push({
          key,
          path: `/${mod.slug}/${subtopic.slug}/`,
          module: mod,
          section,
          subtopic,
          globalIndex: idx++,
        });
      }
    }
  }
  return list;
})();

export const TOTAL_SECTIONS = ALL_SECTIONS.length; // 64
export const TOTAL_LESSONS = ALL_LESSONS.length;

export function getModuleBySlug(slug: string): ModuleMeta | undefined {
  return MODULES.find((m) => m.slug === slug);
}

export function getSectionBySlug(moduleSlug: string, sectionSlug: string): SyllabusSection | undefined {
  return getModuleBySlug(moduleSlug)?.sections.find((s) => s.slug === sectionSlug);
}

export function getLessonRef(moduleSlug: string, subtopicSlug: string): FlatLessonRef | undefined {
  const key = `${moduleSlug}/${subtopicSlug}`;
  return ALL_LESSONS.find((l) => l.key === key);
}

export function getPrevNextLessons(key: string): { prev: FlatLessonRef | null; next: FlatLessonRef | null } {
  const idx = ALL_LESSONS.findIndex((l) => l.key === key);
  if (idx === -1) return { prev: null, next: null };
  return {
    prev: idx > 0 ? ALL_LESSONS[idx - 1] : null,
    next: idx < ALL_LESSONS.length - 1 ? ALL_LESSONS[idx + 1] : null,
  };
}

export function getRelatedLessons(ref: FlatLessonRef, count = 4): FlatLessonRef[] {
  // Same section first, then same module sharing keywords
  const sameSection = ALL_LESSONS.filter(
    (l) => l.section.number === ref.section.number && l.key !== ref.key
  );
  if (sameSection.length >= count) return sameSection.slice(0, count);

  const kwSet = new Set(ref.subtopic.keywords.map((k) => k.toLowerCase()));
  const scored = ALL_LESSONS.filter(
    (l) => l.key !== ref.key && l.section.number !== ref.section.number
  )
    .map((l) => {
      const overlap = l.subtopic.keywords.filter((k) => kwSet.has(k.toLowerCase())).length;
      const modBonus = l.module.slug === ref.module.slug ? 1 : 0;
      return { ref: l, score: overlap * 3 + modBonus };
    })
    .filter((item) => item.score > 0)
    .sort((a, b) => b.score - a.score)
    .map((item) => item.ref);

  return [...sameSection, ...scored].slice(0, count);
}

export const MODULE_ACCENT_STYLES: Record<
  ModuleSlug,
  { badge: string; text: string; bg: string; border: string; dot: string; gradient: string }
> = {
  'start-here': {
    badge: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300 border border-emerald-200/70 dark:border-emerald-800/70',
    text: 'text-emerald-600 dark:text-emerald-400',
    bg: 'bg-emerald-50 dark:bg-emerald-950/40',
    border: 'border-emerald-200 dark:border-emerald-800/60',
    dot: 'bg-emerald-500',
    gradient: 'from-emerald-500 via-teal-500 to-cyan-500',
  },
  python: {
    badge: 'bg-blue-50 text-blue-700 dark:bg-blue-950/60 dark:text-blue-300 border border-blue-200/70 dark:border-blue-800/70',
    text: 'text-blue-600 dark:text-blue-400',
    bg: 'bg-blue-50 dark:bg-blue-950/40',
    border: 'border-blue-200 dark:border-blue-800/60',
    dot: 'bg-blue-500',
    gradient: 'from-blue-600 to-cyan-500',
  },
  statistics: {
    badge: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300 border border-emerald-200/70 dark:border-emerald-800/70',
    text: 'text-emerald-600 dark:text-emerald-400',
    bg: 'bg-emerald-50 dark:bg-emerald-950/40',
    border: 'border-emerald-200 dark:border-emerald-800/60',
    dot: 'bg-emerald-500',
    gradient: 'from-emerald-600 to-teal-500',
  },
  'machine-learning': {
    badge: 'bg-violet-50 text-violet-700 dark:bg-violet-950/60 dark:text-violet-300 border border-violet-200/70 dark:border-violet-800/70',
    text: 'text-violet-600 dark:text-violet-400',
    bg: 'bg-violet-50 dark:bg-violet-950/40',
    border: 'border-violet-200 dark:border-violet-800/60',
    dot: 'bg-violet-500',
    gradient: 'from-violet-600 to-indigo-500',
  },
  mlops: {
    badge: 'bg-amber-50 text-amber-700 dark:bg-amber-950/60 dark:text-amber-300 border border-amber-200/70 dark:border-amber-800/70',
    text: 'text-amber-600 dark:text-amber-400',
    bg: 'bg-amber-50 dark:bg-amber-950/40',
    border: 'border-amber-200 dark:border-amber-800/60',
    dot: 'bg-amber-500',
    gradient: 'from-amber-500 to-orange-500',
  },
  nlp: {
    badge: 'bg-teal-50 text-teal-700 dark:bg-teal-950/60 dark:text-teal-300 border border-teal-200/70 dark:border-teal-800/70',
    text: 'text-teal-600 dark:text-teal-400',
    bg: 'bg-teal-50 dark:bg-teal-950/40',
    border: 'border-teal-200 dark:border-teal-800/60',
    dot: 'bg-teal-500',
    gradient: 'from-teal-600 to-emerald-500',
  },
  'deep-learning': {
    badge: 'bg-rose-50 text-rose-700 dark:bg-rose-950/60 dark:text-rose-300 border border-rose-200/70 dark:border-rose-800/70',
    text: 'text-rose-600 dark:text-rose-400',
    bg: 'bg-rose-50 dark:bg-rose-950/40',
    border: 'border-rose-200 dark:border-rose-800/60',
    dot: 'bg-rose-500',
    gradient: 'from-rose-600 to-pink-500',
  },
  rag: {
    badge: 'bg-cyan-50 text-cyan-700 dark:bg-cyan-950/60 dark:text-cyan-300 border border-cyan-200/70 dark:border-cyan-800/70',
    text: 'text-cyan-600 dark:text-cyan-400',
    bg: 'bg-cyan-50 dark:bg-cyan-950/40',
    border: 'border-cyan-200 dark:border-cyan-800/60',
    dot: 'bg-cyan-500',
    gradient: 'from-cyan-500 via-sky-500 to-indigo-600',
  },
  genai: {
    badge: 'bg-fuchsia-50 text-fuchsia-700 dark:bg-fuchsia-950/60 dark:text-fuchsia-300 border border-fuchsia-200/70 dark:border-fuchsia-800/70',
    text: 'text-fuchsia-600 dark:text-fuchsia-400',
    bg: 'bg-fuchsia-50 dark:bg-fuchsia-950/40',
    border: 'border-fuchsia-200 dark:border-fuchsia-800/60',
    dot: 'bg-fuchsia-500',
    gradient: 'from-fuchsia-600 via-purple-600 to-indigo-600',
  },
  'agentic-ai': {
    badge: 'bg-indigo-50 text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300 border border-indigo-200/70 dark:border-indigo-800/70',
    text: 'text-indigo-600 dark:text-indigo-400',
    bg: 'bg-indigo-50 dark:bg-indigo-950/40',
    border: 'border-indigo-200 dark:border-indigo-800/60',
    dot: 'bg-indigo-500',
    gradient: 'from-indigo-600 via-violet-600 to-emerald-500',
  },
  mcp: {
    badge: 'bg-sky-50 text-sky-700 dark:bg-sky-950/60 dark:text-sky-300 border border-sky-200/70 dark:border-sky-800/70',
    text: 'text-sky-600 dark:text-sky-400',
    bg: 'bg-sky-50 dark:bg-sky-950/40',
    border: 'border-sky-200 dark:border-sky-800/60',
    dot: 'bg-sky-500',
    gradient: 'from-sky-500 via-blue-600 to-violet-600',
  },
  'llm-finetune': {
    badge: 'bg-orange-50 text-orange-700 dark:bg-orange-950/60 dark:text-orange-300 border border-orange-200/70 dark:border-orange-800/70',
    text: 'text-orange-600 dark:text-orange-400',
    bg: 'bg-orange-50 dark:bg-orange-950/40',
    border: 'border-orange-200 dark:border-orange-800/60',
    dot: 'bg-orange-500',
    gradient: 'from-orange-500 via-amber-500 to-rose-600',
  },
};
