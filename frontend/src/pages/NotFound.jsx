import { Link } from "react-router-dom";
import { Home, ArrowLeft } from "lucide-react";
import "./NotFound.css";

function NotFound() {
  return (
    <div className="not-found-container">
      <div className="not-found-card">
        <span className="not-found-code">404</span>
        <h1>Page Not Found</h1>
        <p>
          The page you are looking for doesn't exist, has been removed, or was
          temporarily relocated.
        </p>
        <div className="not-found-actions">
          <Link to="/" className="not-found-btn not-found-btn-primary">
            <Home size={16} /> Back to Home
          </Link>
          <button
            type="button"
            onClick={() => window.history.back()}
            className="not-found-btn not-found-btn-secondary"
          >
            <ArrowLeft size={16} /> Previous Page
          </button>
        </div>
      </div>
    </div>
  );
}

export default NotFound;
