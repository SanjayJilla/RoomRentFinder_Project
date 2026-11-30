import { Link } from "react-router-dom";
import { FileText } from "lucide-react";
import "./Legal.css";

function Terms() {
  return (
    <div className="legal-container">
      <div className="legal-card">
        <div className="legal-header">
          <FileText size={32} className="legal-icon" />
          <h1>Terms of Service</h1>
          <p className="legal-updated">Last updated: November 2026</p>
        </div>

        <div className="legal-content">
          <section>
            <h2>1. Platform Purpose</h2>
            <p>
              RoomRentFinder is a zero-brokerage connection directory connecting tenants with property owners directly. RoomRentFinder does not act as a real estate agent, landlord, or financial intermediary.
            </p>
          </section>

          <section>
            <h2>2. User Responsibilities</h2>
            <p>By using RoomRentFinder, you agree that:</p>
            <ul>
              <li><strong>Property Owners:</strong> Must list accurate pricing, truthful photos, and genuine property details that belong to them. Fraudulent listings will be permanently removed.</li>
              <li><strong>Renters:</strong> Must submit genuine rental enquiries and refrain from harassment, spam, or abusive messages.</li>
            </ul>
          </section>

          <section>
            <h2>3. Listing Verification &amp; Disclaimer</h2>
            <p>
              While RoomRentFinder employs email verification and admin moderation to maintain listing quality, users are strongly advised to inspect properties in person before signing leases or transferring any rental deposit funds.
            </p>
          </section>

          <section>
            <h2>4. Termination &amp; Suspension</h2>
            <p>
              We reserve the right to suspend or terminate accounts that violate community safety standards, post deceptive listings, or abuse platform infrastructure.
            </p>
          </section>
        </div>

        <div className="legal-footer">
          <Link to="/" className="legal-back-link">← Back to RoomRentFinder</Link>
        </div>
      </div>
    </div>
  );
}

export default Terms;
