import React, { useMemo } from 'react';
import katex from 'katex';
import { Calculator, AlertCircle, Terminal } from 'lucide-react';
import type { FormulaItem } from '../../types/curriculum';

export const MathInline: React.FC<{ latex: string }> = ({ latex }) => {
  const html = useMemo(() => {
    try {
      return katex.renderToString(latex, { throwOnError: false, displayMode: false });
    } catch {
      return latex;
    }
  }, [latex]);
  return <span dangerouslySetInnerHTML={{ __html: html }} />;
};

export const MathDisplay: React.FC<{ latex: string }> = ({ latex }) => {
  const html = useMemo(() => {
    try {
      return katex.renderToString(latex, { throwOnError: false, displayMode: true });
    } catch {
      return latex;
    }
  }, [latex]);
  return <div className="overflow-x-auto py-2" dangerouslySetInnerHTML={{ __html: html }} />;
};

export const FormulaBlock: React.FC<{ formula: FormulaItem }> = ({ formula }) => {
  return (
    <div className="rounded-2xl border border-indigo-200/80 dark:border-indigo-900/70 bg-gradient-to-br from-indigo-50/60 via-white to-slate-50 dark:from-indigo-950/30 dark:via-slate-900 dark:to-slate-900 p-5 sm:p-6 space-y-5">
      <div className="flex items-start gap-3">
        <div className="rounded-xl bg-indigo-100 dark:bg-indigo-900/60 p-2 text-indigo-700 dark:text-indigo-300">
          <Calculator className="h-5 w-5" />
        </div>
        <div>
          <h4 className="text-base font-bold text-slate-900 dark:text-white">{formula.title}</h4>
          <p className="text-sm text-slate-600 dark:text-slate-300 mt-0.5">{formula.purpose}</p>
        </div>
      </div>

      {/* Rendered Formula */}
      <div className="rounded-xl bg-white dark:bg-slate-950 border border-indigo-100 dark:border-indigo-900/60 px-4 py-4 text-center text-lg sm:text-xl text-slate-900 dark:text-slate-100 shadow-sm">
        <MathDisplay latex={formula.latex} />
      </div>

      {/* Symbol definitions */}
      <div>
        <h5 className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">
          Symbol Definitions
        </h5>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {formula.variables.map((v, i) => (
            <div
              key={i}
              className="flex items-start gap-2.5 rounded-xl bg-white/80 dark:bg-slate-950/60 border border-slate-200/70 dark:border-slate-800 px-3 py-2 text-sm"
            >
              <span className="font-semibold text-indigo-700 dark:text-indigo-300 shrink-0">
                <MathInline latex={v.symbol} />
              </span>
              <span className="text-slate-600 dark:text-slate-300">{v.meaning}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Numerical Example */}
      <div className="rounded-xl bg-emerald-50/70 dark:bg-emerald-950/25 border border-emerald-200/70 dark:border-emerald-900/60 p-4 text-sm">
        <span className="font-semibold text-emerald-800 dark:text-emerald-300 block mb-1">
          Numerical Worked Example
        </span>
        <p className="text-slate-700 dark:text-slate-200 leading-relaxed whitespace-pre-line">
          {formula.workedExample}
        </p>
      </div>

      {/* Python implementation */}
      <div className="rounded-xl bg-slate-900 text-slate-100 overflow-hidden border border-slate-800">
        <div className="flex items-center gap-2 px-4 py-2 bg-slate-800/80 text-xs text-slate-300">
          <Terminal className="h-3.5 w-3.5 text-cyan-400" />
          <span>Python Implementation</span>
        </div>
        <pre className="p-4 text-xs sm:text-sm overflow-x-auto leading-relaxed">
          <code>{formula.pythonSnippet}</code>
        </pre>
        <div className="px-4 py-2.5 bg-slate-950/80 border-t border-slate-800 text-xs">
          <span className="text-emerald-400 font-semibold">Expected Result: </span>
          <span className="font-mono text-slate-200">{formula.expectedResult}</span>
        </div>
      </div>

      {/* Common calculation mistakes */}
      {formula.commonMistakes.length > 0 && (
        <div className="rounded-xl bg-amber-50/70 dark:bg-amber-950/25 border border-amber-200/70 dark:border-amber-900/60 p-4">
          <div className="flex items-center gap-2 text-amber-800 dark:text-amber-300 text-xs font-semibold uppercase tracking-wider mb-1.5">
            <AlertCircle className="h-3.5 w-3.5" />
            Common Calculation Mistakes
          </div>
          <ul className="list-disc pl-5 space-y-1 text-sm text-slate-700 dark:text-slate-300">
            {formula.commonMistakes.map((m, idx) => (
              <li key={idx}>{m}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};
