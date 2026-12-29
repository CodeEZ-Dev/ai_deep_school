import React, { useEffect, useMemo, useState } from 'react';
import {
  Play,
  RotateCcw,
  Copy,
  Check,
  Download,
  Terminal,
  AlertTriangle,
  Info,
  Loader2,
  Edit3,
  Eye,
} from 'lucide-react';
import type { CodeExample } from '../../types/curriculum';
import { downloadPythonScript, runPythonCode } from '../../utils/pyodideRunner';

// Lightweight, safe Python syntax highlighter (no eval, pure React spans)
const KEYWORDS = new Set([
  'def', 'class', 'return', 'import', 'from', 'as', 'if', 'elif', 'else', 'for', 'while',
  'in', 'not', 'and', 'or', 'is', 'None', 'True', 'False', 'try', 'except', 'finally',
  'raise', 'with', 'yield', 'lambda', 'pass', 'break', 'continue', 'global', 'nonlocal',
  'assert', 'del', 'async', 'await',
]);

function escapeHtml(text: string): string {
  return text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function highlightPythonLine(line: string): string {
  const escaped = escapeHtml(line);
  const tokens: string[] = [];
  const regex = /(#.*$|"""[\s\S]*?"""|'''[\s\S]*?'''|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|\b\d+(?:\.\d+)?\b|\b[A-Za-z_][A-Za-z0-9_]*\b)/g;

  let last = 0;
  let match: RegExpExecArray | null;
  while ((match = regex.exec(escaped)) !== null) {
    tokens.push(escaped.slice(last, match.index));
    const tok = match[0];
    if (tok.startsWith('#')) {
      tokens.push(`<span class="tok-cmt">${tok}</span>`);
    } else if (tok.startsWith('"') || tok.startsWith("'")) {
      tokens.push(`<span class="tok-str">${tok}</span>`);
    } else if (/^\d/.test(tok)) {
      tokens.push(`<span class="tok-num">${tok}</span>`);
    } else if (KEYWORDS.has(tok)) {
      tokens.push(`<span class="tok-kw">${tok}</span>`);
    } else if (escaped[match.index + tok.length] === '(') {
      tokens.push(`<span class="tok-fn">${tok}</span>`);
    } else if (/^[A-Z][A-Za-z0-9_]*$/.test(tok)) {
      tokens.push(`<span class="tok-cls">${tok}</span>`);
    } else {
      tokens.push(tok);
    }
    last = match.index + tok.length;
  }
  tokens.push(escaped.slice(last));
  return tokens.join('');
}

export const CodeEditor: React.FC<{ example: CodeExample }> = ({ example }) => {
  const [code, setCode] = useState(example.code);
  const [isEditing, setIsEditing] = useState(false);
  const [copied, setCopied] = useState(false);
  const [running, setRunning] = useState(false);
  const [statusMsg, setStatusMsg] = useState('');
  const [actualOutput, setActualOutput] = useState<string | null>(null);
  const [runtimeError, setRuntimeError] = useState<string | null>(null);
  const [durationMs, setDurationMs] = useState<number | null>(null);
  const [checkStatus, setCheckStatus] = useState<{ passed: number; failed: string | null } | null>(null);
  const [showLineGuide, setShowLineGuide] = useState(true);

  // Sync editor state whenever navigating to a different lesson topic
  useEffect(() => {
    setCode(example.code);
    setActualOutput(null);
    setRuntimeError(null);
    setCheckStatus(null);
    setDurationMs(null);
    setStatusMsg('');
    setIsEditing(false);
  }, [example.code]);

  const canRunInBrowser = example.runnableInBrowser !== false && !example.requiresExternalPackages;

  const highlightedLines = useMemo(
    () => code.split('\n').map((l) => highlightPythonLine(l)),
    [code]
  );

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Fallback ignored
    }
  };

  const handleReset = () => {
    setCode(example.code);
    setActualOutput(null);
    setRuntimeError(null);
    setCheckStatus(null);
    setDurationMs(null);
    setStatusMsg('');
  };

  const handleRun = async () => {
    setRunning(true);
    setRuntimeError(null);
    setActualOutput(null);
    setCheckStatus(null);
    setStatusMsg('Starting Pyodide...');
    const res = await runPythonCode(code, setStatusMsg);
    let nextChecks: { passed: number; failed: string | null } | null = null;
    if (!res.error && example.tests?.trim()) {
      const testLines = example.tests
        .split('\n')
        .map((l) => l.trim())
        .filter((l) => l.startsWith('assert '));
      const harness = `${code}\n\n# --- Auto-check assertions ---\n${example.tests}`;
      const testRes = await runPythonCode(harness, () => setStatusMsg('Running auto-checks...'));
      if (testRes.error) {
        const lastLine = testRes.error.trim().split('\n').pop() || testRes.error;
        nextChecks = { passed: 0, failed: lastLine };
      } else {
        nextChecks = { passed: Math.max(testLines.length, 1), failed: null };
      }
    }
    setRunning(false);
    setStatusMsg('');
    setDurationMs(res.durationMs);
    setCheckStatus(nextChecks);
    if (res.error) {
      setRuntimeError(res.error);
      if (res.stdout) setActualOutput(res.stdout);
    } else {
      const combined = [res.stdout, res.stderr ? `[stderr]\n${res.stderr}` : '']
        .filter(Boolean)
        .join('\n');
      setActualOutput(combined || '(Executed cleanly with no stdout output.)');
    }
  };

  return (
    <div className="space-y-4">
      <div className="rounded-2xl overflow-hidden border border-slate-800 bg-slate-950 shadow-soft">
        {/* Toolbar */}
        <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-3 bg-slate-900 border-b border-slate-800">
          <div className="flex items-center gap-2 min-w-0">
            <Terminal className="h-4 w-4 text-cyan-400 shrink-0" />
            <span className="text-sm font-semibold text-slate-100 truncate">
              {example.title}
            </span>
            {example.filename && (
              <span className="hidden sm:inline text-xs font-mono px-2 py-0.5 rounded bg-slate-800 text-slate-400">
                {example.filename}
              </span>
            )}
          </div>

          <div className="flex items-center flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setIsEditing((v) => !v)}
              className="inline-flex items-center gap-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 px-2.5 py-1.5 text-xs font-medium text-slate-200 transition"
              title="Toggle editable code mode"
            >
              {isEditing ? <Eye className="h-3.5 w-3.5" /> : <Edit3 className="h-3.5 w-3.5" />}
              {isEditing ? 'Highlight' : 'Edit'}
            </button>
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 px-2.5 py-1.5 text-xs font-medium text-slate-200 transition"
            >
              {copied ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
              {copied ? 'Copied' : 'Copy'}
            </button>
            <button
              type="button"
              onClick={() => downloadPythonScript(example.filename || 'lesson_example.py', code)}
              className="inline-flex items-center gap-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 px-2.5 py-1.5 text-xs font-medium text-slate-200 transition"
              title="Download script to run locally in VS Code"
            >
              <Download className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">.py</span>
            </button>
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 px-2.5 py-1.5 text-xs font-medium text-slate-200 transition"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Reset
            </button>
            {canRunInBrowser && (
              <button
                type="button"
                onClick={handleRun}
                disabled={running}
                className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 disabled:opacity-60 px-3 py-1.5 text-xs font-semibold text-white transition"
              >
                {running ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Play className="h-3.5 w-3.5" />}
                {running ? 'Running...' : 'Run Code'}
              </button>
            )}
          </div>
        </div>

        {/* External package notice */}
        {example.requiresExternalPackages && (
          <div className="flex items-start gap-2.5 px-4 py-3 bg-amber-950/60 border-b border-amber-800/60 text-amber-200 text-xs leading-relaxed">
            <Info className="h-4 w-4 shrink-0 mt-0.5 text-amber-400" />
            <div>
              <strong className="font-semibold">Local VS Code Execution Required: </strong>
              {example.externalPackagesNote ||
                'This example uses packages or services not supported inside the browser sandbox. Download or copy the script and run it in your local VS Code / Conda environment.'}
            </div>
          </div>
        )}

        {/* Code surface */}
        {isEditing ? (
          <textarea
            value={code}
            onChange={(e) => setCode(e.target.value)}
            spellCheck={false}
            rows={Math.min(Math.max(code.split('\n').length + 1, 8), 28)}
            className="w-full bg-slate-950 text-slate-100 font-mono text-xs sm:text-sm p-4 leading-relaxed focus:outline-none focus:ring-0 resize-y"
            aria-label="Editable Python code"
          />
        ) : (
          <div className="overflow-x-auto p-4 font-mono text-xs sm:text-sm leading-relaxed text-slate-100">
            <table className="w-full border-collapse">
              <tbody>
                {highlightedLines.map((html, idx) => (
                  <tr key={idx}>
                    <td className="select-none pr-4 text-right text-slate-600 align-top w-8">
                      {idx + 1}
                    </td>
                    <td
                      className="whitespace-pre"
                      dangerouslySetInnerHTML={{ __html: html || ' ' }}
                    />
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Live Pyodide status / result */}
        {(statusMsg || actualOutput !== null || runtimeError !== null) && (
          <div className="border-t border-slate-800 bg-slate-900/90 p-4 space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold text-cyan-300 uppercase tracking-wider">
                {running ? statusMsg : 'Live Browser Output (Pyodide)'}
              </span>
              {durationMs !== null && !running && (
                <span className="text-slate-400 font-mono">{durationMs} ms</span>
              )}
            </div>
            {actualOutput !== null && (
              <pre className="rounded-lg bg-slate-950 border border-slate-800 p-3 text-xs sm:text-sm text-emerald-300 overflow-x-auto whitespace-pre-wrap">
                {actualOutput}
              </pre>
            )}
            {runtimeError !== null && (
              <div className="rounded-lg bg-rose-950/70 border border-rose-800 p-3 text-xs sm:text-sm text-rose-200 flex items-start gap-2">
                <AlertTriangle className="h-4 w-4 shrink-0 mt-0.5 text-rose-400" />
                <pre className="whitespace-pre-wrap overflow-x-auto font-mono">{runtimeError}</pre>
              </div>
            )}
            {checkStatus && !checkStatus.failed && (
              <div className="rounded-lg bg-emerald-950/70 border border-emerald-700 px-3 py-2 text-xs font-semibold text-emerald-300 flex items-center gap-2">
                <Check className="h-4 w-4 text-emerald-400 shrink-0" />
                <span>Auto-check passed: {checkStatus.passed}/{checkStatus.passed} checks passed!</span>
              </div>
            )}
            {checkStatus && checkStatus.failed && (
              <div className="rounded-lg bg-amber-950/70 border border-amber-700 px-3 py-2 text-xs text-amber-200 flex items-start gap-2">
                <AlertTriangle className="h-4 w-4 text-amber-400 shrink-0 mt-0.5" />
                <span><strong>Auto-check failed:</strong> {checkStatus.failed}</span>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Reference Expected Output + Explanation */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 p-4">
          <div className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">
            Reference Expected Output
          </div>
          <pre className="rounded-lg bg-slate-900 text-emerald-300 p-3 text-xs sm:text-sm overflow-x-auto whitespace-pre-wrap">
            {example.expectedOutput}
          </pre>
        </div>
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 p-4">
          <div className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">
            Output Explanation
          </div>
          <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
            {example.outputExplanation}
          </p>
        </div>
      </div>

      {/* Line-by-line explanation */}
      {example.lineByLine.length > 0 && (
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden">
          <button
            type="button"
            onClick={() => setShowLineGuide((v) => !v)}
            className="w-full flex items-center justify-between px-4 py-3 text-left text-sm font-semibold text-slate-900 dark:text-white hover:bg-slate-50 dark:hover:bg-slate-800/60 transition"
          >
            <span>Line-by-Line Code Walkthrough ({example.lineByLine.length} steps)</span>
            <span className="text-xs text-brand-600 dark:text-brand-400">
              {showLineGuide ? 'Hide' : 'Show'}
            </span>
          </button>
          {showLineGuide && (
            <div className="border-t border-slate-200 dark:border-slate-800 divide-y divide-slate-100 dark:divide-slate-800/70">
              {example.lineByLine.map((item, idx) => (
                <div key={idx} className="grid grid-cols-1 md:grid-cols-12 gap-2 px-4 py-2.5 text-sm">
                  <code className="md:col-span-5 font-mono text-xs bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-cyan-300 px-2.5 py-1 rounded self-start overflow-x-auto">
                    {item.line}
                  </code>
                  <p className="md:col-span-7 text-slate-600 dark:text-slate-300 leading-relaxed">
                    {item.explanation}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
