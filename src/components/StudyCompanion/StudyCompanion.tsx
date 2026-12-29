import React, { useState } from 'react';
import {
  Sparkles,
  BookOpen,
  Calculator,
  AlertTriangle,
  Target,
  Briefcase,
  Lightbulb,
  CheckCircle2,
  Send,
} from 'lucide-react';
import type { LessonContent } from '../../types/curriculum';
import { MathDisplay } from '../FormulaBlock/FormulaBlock';

type HelperTab = 'concept' | 'formulas' | 'mistakes' | 'challenge' | 'interview';

interface StudyCompanionProps {
  lesson: LessonContent;
}

const CHIPS: { id: HelperTab; label: string; icon: React.FC<{ className?: string }> }[] = [
  { id: 'concept', label: 'Concept', icon: BookOpen },
  { id: 'formulas', label: 'Formulas', icon: Calculator },
  { id: 'mistakes', label: 'Mistakes', icon: AlertTriangle },
  { id: 'challenge', label: 'Challenge', icon: Target },
  { id: 'interview', label: 'Interview', icon: Briefcase },
];

export const StudyCompanion: React.FC<StudyCompanionProps> = ({ lesson }) => {
  const [tab, setTab] = useState<HelperTab>('concept');
  const [note, setNote] = useState('');
  const [history, setHistory] = useState<{ q: string; a: string }[]>([]);

  const handleAsk = (e: React.FormEvent) => {
    e.preventDefault();
    const q = note.trim();
    if (!q) return;
    const ql = q.toLowerCase();
    let answer = `Quick guide for "${lesson.title}": ${lesson.simpleExplanation} Tip: try tweaking the values in the Python IDE tab and predict the output before clicking Run!`;
    if (ql.includes('formula') || ql.includes('math') || ql.includes('equation')) {
      answer = lesson.formulas.length
        ? `Key formula: ${lesson.formulas[0].title}. ${lesson.formulas[0].purpose} Example: ${lesson.formulas[0].workedExample}`
        : `${lesson.title} focuses on conceptual/engineering structure rather than heavy formulas. ${lesson.mathIntuition}`;
    } else if (ql.includes('mistake') || ql.includes('error') || ql.includes('bug')) {
      const m = lesson.commonMistakes[0];
      answer = m ? `Common pitfall: ${m.mistake}. Fix: ${m.fix}` : 'Always test boundary cases and read exact Python tracebacks line by line.';
    } else if (ql.includes('analogy') || ql.includes('simple') || ql.includes('explain')) {
      answer = `Simple analogy: ${lesson.analogy}`;
    } else if (ql.includes('interview') || ql.includes('job') || ql.includes('ask')) {
      const iq = lesson.interviewQuestions[0];
      answer = iq ? `Interview Q: ${iq.question} — Answer: ${iq.answer}` : lesson.summary[0];
    } else if (ql.includes('hint') || ql.includes('exercise') || ql.includes('practice')) {
      const ex = lesson.exercises[0];
      answer = ex ? `Try "${ex.title}": ${ex.prompt} (Hint: ${ex.hint})` : lesson.summary[0];
    }

    setHistory((prev) => [...prev.slice(-4), { q, a: answer }]);
    setNote('');
  };

  return (
    <div className="flex flex-col h-full rounded-2xl border border-slate-200 dark:border-[#242845] bg-white dark:bg-[#111324] overflow-hidden">
      {/* Header */}
      <div className="px-4 py-3.5 border-b border-slate-200 dark:border-[#242845] bg-gradient-to-r from-brand-50/80 via-white to-violet-50/60 dark:from-[#1b1740] dark:via-[#14172b] dark:to-[#111324]">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-br from-brand-600 to-violet-500 text-white shadow-sm">
              <Sparkles className="h-3.5 w-3.5" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-900 dark:text-white leading-tight">
                Study Companion
              </h3>
              <p className="text-[11px] text-slate-500 dark:text-slate-400">
                Instant lesson-scoped hints (offline)
              </p>
            </div>
          </div>
          <span className="badge bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300 text-[10px]">
            Ready
          </span>
        </div>

        {/* Quick Mode Chips (PyMentor inspired) */}
        <div className="flex flex-wrap gap-1.5 mt-3">
          {CHIPS.map((c) => {
            const Icon = c.icon;
            const active = tab === c.id;
            return (
              <button
                key={c.id}
                type="button"
                onClick={() => setTab(c.id)}
                className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-[11px] font-semibold transition ${
                  active
                    ? 'bg-brand-600 text-white shadow-sm'
                    : 'bg-slate-100 dark:bg-[#1e2240] text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-[#262b50]'
                }`}
              >
                <Icon className="h-3 w-3" />
                {c.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 text-sm">
        {tab === 'concept' && (
          <div className="space-y-3">
            <div className="rounded-xl bg-brand-50/70 dark:bg-[#191d3a] border border-brand-200/70 dark:border-[#2c315a] p-3.5 space-y-1.5">
              <div className="text-[11px] font-bold uppercase tracking-wider text-brand-700 dark:text-brand-300 flex items-center gap-1.5">
                <Lightbulb className="h-3.5 w-3.5" /> Plain English
              </div>
              <p className="text-slate-700 dark:text-slate-200 leading-relaxed text-xs sm:text-sm">
                {lesson.simpleExplanation}
              </p>
            </div>
            <div className="rounded-xl bg-amber-50/70 dark:bg-amber-950/20 border border-amber-200/70 dark:border-amber-900/50 p-3.5 space-y-1">
              <div className="text-[11px] font-bold uppercase tracking-wider text-amber-800 dark:text-amber-300">
                Real-World Analogy
              </div>
              <p className="text-slate-700 dark:text-slate-300 text-xs sm:text-sm leading-relaxed">
                {lesson.analogy}
              </p>
            </div>
            <div className="space-y-1.5">
              <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                Key Takeaways
              </div>
              {lesson.summary.map((s, i) => (
                <div key={i} className="flex items-start gap-2 text-xs text-slate-700 dark:text-slate-300">
                  <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500 shrink-0 mt-0.5" />
                  <span>{s}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {tab === 'formulas' && (
          <div className="space-y-3">
            {lesson.formulas.length === 0 ? (
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                {lesson.mathIntuition}
              </p>
            ) : (
              lesson.formulas.map((f, i) => (
                <div
                  key={i}
                  className="rounded-xl bg-slate-50 dark:bg-[#171a31] border border-slate-200 dark:border-[#282d52] p-3 space-y-2"
                >
                  <div className="font-bold text-xs text-slate-900 dark:text-white">{f.title}</div>
                  <div className="rounded-lg bg-white dark:bg-[#0d0f1e] p-2 border border-slate-100 dark:border-[#232744] text-sm">
                    <MathDisplay latex={f.latex} />
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-400">{f.workedExample}</p>
                </div>
              ))
            )}
          </div>
        )}

        {tab === 'mistakes' && (
          <div className="space-y-2.5">
            {lesson.commonMistakes.map((cm, i) => (
              <div
                key={i}
                className="rounded-xl bg-rose-50/60 dark:bg-rose-950/20 border border-rose-200/70 dark:border-rose-900/50 p-3 text-xs space-y-1.5"
              >
                <div className="font-bold text-rose-700 dark:text-rose-300">Avoid: {cm.mistake}</div>
                <div className="text-slate-700 dark:text-slate-300">
                  <strong className="text-emerald-600 dark:text-emerald-400">Fix: </strong>
                  {cm.fix}
                </div>
              </div>
            ))}
          </div>
        )}

        {tab === 'challenge' && (
          <div className="space-y-2.5">
            {lesson.exercises.map((ex, i) => (
              <div
                key={i}
                className="rounded-xl bg-slate-50 dark:bg-[#171a31] border border-slate-200 dark:border-[#282d52] p-3 text-xs space-y-1.5"
              >
                <div className="font-bold text-slate-900 dark:text-white">
                  #{i + 1} {ex.title}
                </div>
                <p className="text-slate-600 dark:text-slate-300 leading-relaxed">{ex.prompt}</p>
                <div className="rounded-lg bg-amber-50 dark:bg-amber-950/30 px-2.5 py-1.5 text-amber-800 dark:text-amber-300">
                  <strong>Hint:</strong> {ex.hint}
                </div>
              </div>
            ))}
          </div>
        )}

        {tab === 'interview' && (
          <div className="space-y-2.5">
            {lesson.interviewQuestions.map((iq, i) => (
              <div
                key={i}
                className="rounded-xl bg-violet-50/60 dark:bg-[#1a1836] border border-violet-200/70 dark:border-[#2d2959] p-3 text-xs space-y-1.5"
              >
                <div className="font-bold text-slate-900 dark:text-white">{iq.question}</div>
                <p className="text-slate-600 dark:text-slate-300 leading-relaxed">{iq.answer}</p>
              </div>
            ))}
          </div>
        )}

        {/* Interactive Local Q&A lookup */}
        {history.length > 0 && (
          <div className="space-y-2 pt-2 border-t border-slate-100 dark:border-[#242845]">
            {history.map((item, i) => (
              <div key={i} className="space-y-1.5">
                <div className="ml-6 rounded-xl bg-brand-600 text-white px-3 py-2 text-xs">{item.q}</div>
                <div className="mr-4 rounded-xl bg-slate-100 dark:bg-[#1c203d] text-slate-700 dark:text-slate-200 px-3 py-2 text-xs leading-relaxed">
                  {item.a}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Prompt bar */}
      <form
        onSubmit={handleAsk}
        className="p-3 border-t border-slate-200 dark:border-[#242845] bg-slate-50/70 dark:bg-[#0d0f1e] flex items-center gap-2"
      >
        <input
          type="text"
          value={note}
          onChange={(e) => setNote(e.target.value)}
          placeholder='Quick lesson lookup (e.g. "analogy", "formula", "hint")...'
          className="flex-1 rounded-xl border border-slate-200 dark:border-[#2a2f52] bg-white dark:bg-[#15182e] px-3 py-2 text-xs text-slate-900 dark:text-slate-100 placeholder:text-slate-400"
        />
        <button
          type="submit"
          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-brand-600 hover:bg-brand-500 text-white transition"
          aria-label="Lookup answer in lesson"
        >
          <Send className="h-3.5 w-3.5" />
        </button>
      </form>
    </div>
  );
};
