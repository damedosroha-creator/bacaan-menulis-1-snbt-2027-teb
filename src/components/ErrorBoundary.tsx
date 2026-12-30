import { Component, ErrorInfo, ReactNode } from 'react';
import { clearStoredProgress } from '../utils/storage';

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo): void {
    console.error('App runtime error:', error, info);
  }

  private handleReload = () => {
    clearStoredProgress();
    window.location.reload();
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-dvh items-center justify-center bg-[#070d19] p-6 text-slate-100">
          <div className="w-full max-w-md rounded-2xl border border-slate-700/80 bg-[#0d1627] p-6 text-center shadow-2xl">
            <h1 className="font-display text-xl font-bold text-white">
              Terjadi Gangguan Sementara
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-slate-300">
              Aplikasi mengalami kesalahan saat memuat tampilan. Tekan tombol di bawah untuk
              memuat ulang dengan bersih.
            </p>
            <button
              type="button"
              onClick={this.handleReload}
              className="mt-6 inline-flex items-center justify-center rounded-xl bg-sky-500 px-5 py-2.5 text-sm font-bold text-slate-950 transition-colors hover:bg-sky-400"
            >
              Muat Ulang Aplikasi
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
