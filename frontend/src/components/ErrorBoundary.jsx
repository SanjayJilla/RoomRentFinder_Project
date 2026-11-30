import { Component } from "react";
import { AlertTriangle, RefreshCw, Home } from "lucide-react";
import * as Sentry from "@sentry/react";
import "./ErrorBoundary.css";

class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    // Send full crash diagnostics to Sentry
    Sentry.captureException(error, { extra: errorInfo });

    // Also log to console in local development
    console.error("[RoomRentFinder Sentry Error Tracker]", {
      error: error?.toString(),
      componentStack: errorInfo?.componentStack,
      timestamp: new Date().toISOString(),
      url: window.location.href,
    });
  }

  handleReload = () => {
    window.location.reload();
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="error-boundary-container">
          <div className="error-boundary-card">
            <div className="error-boundary-icon">
              <AlertTriangle size={32} />
            </div>
            <h2>Something went wrong</h2>
            <p>
              An unexpected error occurred. Our system recorded the issue and we
              are looking into it.
            </p>
            <div className="error-boundary-actions">
              <button
                type="button"
                onClick={this.handleReload}
                className="error-boundary-btn error-boundary-primary"
              >
                <RefreshCw size={15} /> Reload Page
              </button>
              <a href="/" className="error-boundary-btn error-boundary-secondary">
                <Home size={15} /> Back to Safety
              </a>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
