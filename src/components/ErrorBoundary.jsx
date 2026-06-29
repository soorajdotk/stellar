import React from 'react';
import GlassPanel from './GlassPanel';
import { AlertCircle, RefreshCw } from 'lucide-react';

/**
 * ErrorBoundary catches runtime errors, logging them and displaying a themed recovery UI
 * instead of letting the application crash completely.
 */
export default class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error('ErrorBoundary captured error info:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex-1 flex items-center justify-center p-6 min-h-[80vh]">
          <GlassPanel className="max-w-md w-full text-center space-y-6" glowColor="purple">
            <div className="flex justify-center">
              <div className="p-4 bg-rose-500/10 rounded-full border border-rose-500/20 text-rose-400">
                <AlertCircle className="w-12 h-12" />
              </div>
            </div>
            <div className="space-y-2">
              <h2 className="text-2xl font-display font-semibold text-slate-100">
                Navigational Disruption
              </h2>
              <p className="text-sm text-slate-400">
                StellarFlow lost connection with the network coordinates. An unexpected exception occurred.
              </p>
              {this.state.error && (
                <div className="p-3 bg-slate-950/40 rounded-lg border border-slate-900 text-xs font-mono text-rose-400 break-all text-left max-h-32 overflow-y-auto">
                  {this.state.error.toString()}
                </div>
              )}
            </div>
            <button
              onClick={() => {
                this.setState({ hasError: false, error: null });
                window.location.reload();
              }}
              className="w-full py-3 px-4 rounded-xl font-medium bg-slate-900 hover:bg-slate-800 text-slate-200 transition-all flex items-center justify-center space-x-2 border border-slate-800"
            >
              <RefreshCw className="w-4 h-4 animate-spin-slow" />
              <span>Recalibrate Bridge</span>
            </button>
          </GlassPanel>
        </div>
      );
    }

    return this.props.children;
  }
}
