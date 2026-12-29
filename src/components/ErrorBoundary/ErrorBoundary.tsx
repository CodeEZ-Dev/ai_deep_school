import React from 'react';
import { AlertTriangle, RotateCcw, Home } from 'lucide-react';

interface State {
  hasError: boolean;
  message: string;
}

export class ErrorBoundary extends React.Component<{ children: React.ReactNode }, State> {
  state: State = { hasError: false, message: '' };

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, message: error?.message || 'Unexpected rendering error.' };
  }

  componentDidCatch(error: Error) {
    console.error('AI Deep School ErrorBoundary caught:', error);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="max-w-xl mx-auto px-6 py-20 text-center space-y-5">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-rose-500/15 text-rose-500">
            <AlertTriangle className="h-7 w-7" />
          </div>
          <div className="space-y-2">
            <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white">
              Something went wrong displaying this page
            </h1>
            <p className="text-sm text-slate-600 dark:text-slate-400">
              Your saved learning progress is safe in your browser. Try reloading or going back home.
            </p>
            {this.state.message && (
              <pre className="mt-3 rounded-xl bg-slate-900 text-rose-300 text-xs p-3 overflow-x-auto text-left">
                {this.state.message}
              </pre>
            )}
          </div>
          <div className="flex items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="btn-primary"
            >
              <RotateCcw className="h-4 w-4" /> Reload Page
            </button>
            <a href={import.meta.env.BASE_URL} className="btn-secondary">
              <Home className="h-4 w-4" /> Home
            </a>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}
