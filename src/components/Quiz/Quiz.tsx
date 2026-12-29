import React, { useState } from 'react';
import { CheckCircle2, XCircle, RotateCcw, Award, Eye, EyeOff, Lightbulb } from 'lucide-react';
import type { FillBlankItem, MCQItem } from '../../types/curriculum';
import { useAcademy } from '../../hooks/useProgress';

interface QuizProps {
  lessonKey: string;
  mcqs: MCQItem[];
  fillInBlanks: FillBlankItem[];
}

export const Quiz: React.FC<QuizProps> = ({ lessonKey, mcqs, fillInBlanks }) => {
  const { recordQuizScore, progress } = useAcademy();
  const [selected, setSelected] = useState<Record<number, number>>({});
  const [submitted, setSubmitted] = useState(false);
  const [blankInputs, setBlankInputs] = useState<Record<number, string>>({});
  const [blankHints, setBlankHints] = useState<Record<number, boolean>>({});
  const [blankAnswers, setBlankAnswers] = useState<Record<number, boolean>>({});

  const answeredCount = Object.keys(selected).length;
  const score = mcqs.reduce((acc, q, i) => (selected[i] === q.correctIndex ? acc + 1 : acc), 0);
  const bestScore = progress.quizScores[lessonKey];

  const handleSubmit = () => {
    setSubmitted(true);
    recordQuizScore(lessonKey, score, mcqs.length);
  };

  const handleRetake = () => {
    setSelected({});
    setSubmitted(false);
  };

  return (
    <div className="space-y-6">
      {/* Header status */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h4 className="text-base font-bold text-slate-900 dark:text-white">
            Topic Completion Quiz ({mcqs.length} MCQs)
          </h4>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            Test your understanding before moving to the next lesson.
          </p>
        </div>
        {bestScore && (
          <div className="badge bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800 px-3 py-1">
            <Award className="h-3.5 w-3.5" />
            Best: {bestScore.score}/{bestScore.total} ({Math.round((bestScore.score / bestScore.total) * 100)}%)
          </div>
        )}
      </div>

      {/* MCQs */}
      <div className="space-y-4">
        {mcqs.map((q, qIdx) => {
          const userPick = selected[qIdx];
          const isCorrect = userPick === q.correctIndex;
          return (
            <div
              key={qIdx}
              className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 sm:p-5 space-y-3"
            >
              <p className="font-medium text-slate-900 dark:text-white text-sm sm:text-base">
                <span className="text-brand-600 dark:text-brand-400 font-bold mr-2">Q{qIdx + 1}.</span>
                {q.question}
              </p>
              <div className="grid grid-cols-1 gap-2">
                {q.options.map((opt, optIdx) => {
                  const chosen = userPick === optIdx;
                  const right = optIdx === q.correctIndex;
                  let style =
                    'border-slate-200 dark:border-slate-700 hover:border-brand-400 dark:hover:border-brand-500 bg-slate-50/70 dark:bg-slate-800/40 text-slate-700 dark:text-slate-200';
                  if (submitted) {
                    if (right) {
                      style =
                        'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/50 text-emerald-900 dark:text-emerald-200';
                    } else if (chosen && !right) {
                      style =
                        'border-rose-500 bg-rose-50 dark:bg-rose-950/50 text-rose-900 dark:text-rose-200';
                    } else {
                      style =
                        'border-slate-200 dark:border-slate-800 opacity-60 text-slate-600 dark:text-slate-400';
                    }
                  } else if (chosen) {
                    style =
                      'border-brand-600 bg-brand-50 dark:bg-brand-950/50 text-brand-900 dark:text-brand-200 ring-1 ring-brand-500';
                  }

                  return (
                    <button
                      key={optIdx}
                      type="button"
                      disabled={submitted}
                      onClick={() => setSelected((prev) => ({ ...prev, [qIdx]: optIdx }))}
                      className={`w-full text-left flex items-center justify-between gap-3 rounded-xl border px-3.5 py-2.5 text-sm transition ${style}`}
                    >
                      <span>
                        <strong className="mr-2 font-mono text-xs opacity-70">
                          {String.fromCharCode(65 + optIdx)}.
                        </strong>
                        {opt}
                      </span>
                      {submitted && right && <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />}
                      {submitted && chosen && !right && <XCircle className="h-4 w-4 text-rose-600 shrink-0" />}
                    </button>
                  );
                })}
              </div>

              {submitted && (
                <div
                  className={`rounded-lg p-3 text-xs sm:text-sm leading-relaxed ${
                    isCorrect
                      ? 'bg-emerald-50 dark:bg-emerald-950/30 text-emerald-900 dark:text-emerald-200'
                      : 'bg-amber-50 dark:bg-amber-950/30 text-amber-900 dark:text-amber-200'
                  }`}
                >
                  <strong>{isCorrect ? 'Correct! ' : 'Explanation: '}</strong>
                  {q.explanation}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Actions */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        {!submitted ? (
          <button
            type="button"
            onClick={handleSubmit}
            disabled={answeredCount < mcqs.length}
            className="btn-primary"
          >
            Submit Quiz ({answeredCount}/{mcqs.length} answered)
          </button>
        ) : (
          <div className="flex flex-wrap items-center gap-3">
            <div className="rounded-xl bg-slate-900 dark:bg-slate-800 text-white px-4 py-2 text-sm font-semibold">
              Score: {score} / {mcqs.length} ({Math.round((score / mcqs.length) * 100)}%)
            </div>
            <button type="button" onClick={handleRetake} className="btn-secondary">
              <RotateCcw className="h-4 w-4" />
              Retake Quiz
            </button>
          </div>
        )}
      </div>

      {/* Fill in the blanks */}
      {fillInBlanks.length > 0 && (
        <div className="pt-4 border-t border-slate-200 dark:border-slate-800 space-y-3">
          <h5 className="text-sm font-bold text-slate-900 dark:text-white">
            Fill in the Blanks
          </h5>
          <div className="space-y-3">
            {fillInBlanks.map((fb, idx) => {
              const val = (blankInputs[idx] || '').trim().toLowerCase();
              const isMatch = val.length > 0 && val === fb.answer.trim().toLowerCase();
              return (
                <div
                  key={idx}
                  className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900 p-4 space-y-2.5"
                >
                  <p className="text-sm text-slate-800 dark:text-slate-200">{fb.sentence}</p>
                  <div className="flex flex-wrap items-center gap-2">
                    <input
                      type="text"
                      value={blankInputs[idx] || ''}
                      onChange={(e) => setBlankInputs((prev) => ({ ...prev, [idx]: e.target.value }))}
                      placeholder="Type your answer..."
                      className="rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-3 py-1.5 text-sm text-slate-900 dark:text-slate-100 w-52 focus:ring-2 focus:ring-brand-500"
                    />
                    {isMatch && (
                      <span className="badge bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">
                        <CheckCircle2 className="h-3.5 w-3.5" /> Match!
                      </span>
                    )}
                    <button
                      type="button"
                      onClick={() => setBlankHints((p) => ({ ...p, [idx]: !p[idx] }))}
                      className="inline-flex items-center gap-1 text-xs font-medium text-amber-700 dark:text-amber-400 hover:underline"
                    >
                      <Lightbulb className="h-3.5 w-3.5" />
                      {blankHints[idx] ? 'Hide Hint' : 'Hint'}
                    </button>
                    <button
                      type="button"
                      onClick={() => setBlankAnswers((p) => ({ ...p, [idx]: !p[idx] }))}
                      className="inline-flex items-center gap-1 text-xs font-medium text-brand-600 dark:text-brand-400 hover:underline"
                    >
                      {blankAnswers[idx] ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
                      {blankAnswers[idx] ? 'Hide Answer' : 'Reveal Answer'}
                    </button>
                  </div>
                  {blankHints[idx] && (
                    <p className="text-xs text-amber-800 dark:text-amber-300 bg-amber-50 dark:bg-amber-950/30 rounded-lg px-3 py-2">
                      <strong>Hint:</strong> {fb.hint}
                    </p>
                  )}
                  {blankAnswers[idx] && (
                    <p className="text-xs text-emerald-800 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-950/30 rounded-lg px-3 py-2 font-mono">
                      Answer: {fb.answer}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
