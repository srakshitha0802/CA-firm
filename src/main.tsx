import {Component, type ErrorInfo, type ReactNode} from 'react';
import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';

interface ErrorBoundaryState {
  hasError: boolean;
}

class AppErrorBoundary extends Component<{children: ReactNode}, ErrorBoundaryState> {
  state: ErrorBoundaryState = {hasError: false};

  static getDerivedStateFromError(): ErrorBoundaryState {
    return {hasError: true};
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('Application render error:', error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#07172D] text-white flex items-center justify-center p-6">
          <div className="max-w-md text-center space-y-4">
            <h1 className="font-display text-2xl font-semibold text-[#D9A15B]">
              Jitender Khushi and Associates
            </h1>
            <p className="text-sm text-[#CBD5E1]">
              We encountered an unexpected display error. Please reload the page or contact our
              office at jitenderkhushiandassociates@gmail.com.
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="rounded-full bg-[#D9A15B] px-6 py-2.5 text-sm font-semibold text-[#07172D]"
            >
              Reload Page
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

createRoot(document.getElementById('root')!).render(
  <AppErrorBoundary>
    <App />
  </AppErrorBoundary>,
);
