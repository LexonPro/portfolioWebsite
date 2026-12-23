import React from 'react';

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      if (this.props.fallback) {
        return this.props.fallback;
      }
      return (
        <div className="min-h-screen bg-bg-primary text-ink-primary flex items-center justify-center p-6">
          <div className="max-w-md w-full bg-bg-secondary border border-border rounded-card p-8">
            <p className="section-kicker mb-3">Error</p>
            <h1 className="text-xl font-medium text-ink-primary mb-2">Something went wrong</h1>
            <p className="text-sm text-ink-secondary mb-6 leading-relaxed">
              The interface encountered an unexpected error. Reload the page to restore normal state.
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="btn-primary"
            >
              Reload page
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

export default ErrorBoundary;
