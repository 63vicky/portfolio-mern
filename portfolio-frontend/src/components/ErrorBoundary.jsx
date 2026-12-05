import { Component } from 'react';
import { Link } from 'react-router-dom';

class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error('Error caught by ErrorBoundary:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center px-4 py-16 bg-surface-ground text-ink-primary">
          <div className="max-w-lg w-full rounded-2xl border border-line-strong bg-surface-elevated p-8 sm:p-10 shadow-editorial-lg space-y-6">
            <div className="space-y-2">
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
                System Exception
              </span>
              <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-ink-primary">
                Something went wrong
              </h1>
              <p className="text-sm text-ink-secondary leading-relaxed">
                An unexpected rendering error occurred. You can reload the page or return home.
              </p>
            </div>

            {this.state.error && (
              <div className="rounded-lg border border-red-500/25 bg-red-500/5 p-4 overflow-auto max-h-36">
                <p className="font-mono text-xs text-red-500 dark:text-red-400 break-words">
                  {this.state.error.toString()}
                </p>
              </div>
            )}

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => window.location.reload()}
                className="inline-flex items-center justify-center rounded-lg bg-accent px-5 py-2.5 text-sm font-semibold text-zinc-950 hover:bg-accent-hover transition-colors"
              >
                Reload Page
              </button>
              <Link
                to="/"
                onClick={() => this.setState({ hasError: false, error: null })}
                className="inline-flex items-center justify-center rounded-lg border border-line-strong px-5 py-2.5 text-sm font-medium text-ink-primary hover:border-accent hover:text-accent transition-colors"
              >
                Return Home
              </Link>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
