// Client-side Python execution powered by Pyodide (WebAssembly CPython).
// Loaded lazily from the official jsDelivr CDN only when the student clicks "Run Code".

interface PyodideInstance {
  runPythonAsync: (code: string) => Promise<unknown>;
  setStdout: (options: { batched: (text: string) => void }) => void;
  setStderr: (options: { batched: (text: string) => void }) => void;
  loadPackagesFromImports: (code: string) => Promise<void>;
}

declare global {
  interface Window {
    loadPyodide?: (config: { indexURL: string }) => Promise<PyodideInstance>;
  }
}

const PYODIDE_INDEX_URL = 'https://cdn.jsdelivr.net/pyodide/v0.26.4/full/';
let pyodidePromise: Promise<PyodideInstance> | null = null;

function injectScript(src: string): Promise<void> {
  return new Promise((resolve, reject) => {
    const existing = document.querySelector(`script[src="${src}"]`);
    if (existing) {
      if (window.loadPyodide) return resolve();
      existing.addEventListener('load', () => resolve(), { once: true });
      existing.addEventListener('error', () => reject(new Error('Failed to load Pyodide runtime script.')), {
        once: true,
      });
      return;
    }
    const script = document.createElement('script');
    script.src = src;
    script.async = true;
    script.onload = () => resolve();
    script.onerror = () => reject(new Error('Could not reach the Pyodide CDN. Check your internet connection or run this script locally in VS Code.'));
    document.head.appendChild(script);
  });
}

export async function getPyodide(onStatus?: (msg: string) => void): Promise<PyodideInstance> {
  if (!pyodidePromise) {
    pyodidePromise = (async () => {
      onStatus?.('Loading Python runtime (Pyodide WebAssembly)...');
      await injectScript(`${PYODIDE_INDEX_URL}pyodide.js`);
      if (!window.loadPyodide) {
        throw new Error('Pyodide loader did not initialize properly.');
      }
      onStatus?.('Initializing CPython environment...');
      const instance = await window.loadPyodide({ indexURL: PYODIDE_INDEX_URL });
      return instance;
    })().catch((err) => {
      pyodidePromise = null;
      throw err;
    });
  }
  return pyodidePromise;
}

export interface PythonRunResult {
  stdout: string;
  stderr: string;
  error: string | null;
  durationMs: number;
}

export async function runPythonCode(
  code: string,
  onStatus?: (msg: string) => void
): Promise<PythonRunResult> {
  const start = performance.now();
  const stdoutLines: string[] = [];
  const stderrLines: string[] = [];

  try {
    const pyodide = await getPyodide(onStatus);
    pyodide.setStdout({ batched: (line) => stdoutLines.push(line) });
    pyodide.setStderr({ batched: (line) => stderrLines.push(line) });

    onStatus?.('Checking imports & executing code...');
    try {
      await pyodide.loadPackagesFromImports(code);
    } catch {
      // Let execution surface the exact Python ImportError honestly if unsupported in browser.
    }

    await pyodide.runPythonAsync(code);
    return {
      stdout: stdoutLines.join('\n'),
      stderr: stderrLines.join('\n'),
      error: null,
      durationMs: Math.round(performance.now() - start),
    };
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err);
    return {
      stdout: stdoutLines.join('\n'),
      stderr: stderrLines.join('\n'),
      error: message,
      durationMs: Math.round(performance.now() - start),
    };
  }
}

export function downloadPythonScript(filename: string, code: string): void {
  const safeName = filename.endsWith('.py') ? filename : `${filename}.py`;
  const blob = new Blob([code], { type: 'text/x-python;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = safeName;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
