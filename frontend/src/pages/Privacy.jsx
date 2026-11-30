import { Link } from "react-router-dom";
import { Shield } from "lucide-react";
import "./Legal.css";

function Privacy() {
  return (
    <div className="legal-container">
      <div className="legal-card">
        <div className="legal-header">
          <Shield size={32} className="legal-icon" />
          <h1>Privacy Policy</h1>
          <p className="legal-updated">Last updated: November 2026</p>
        </div>

        <div className="legal-content">
          <section>
            <h2>1. Information We Collect</h2>
            <p>
              When you register on RoomRentFinder as a student/renter or property owner, we collect:
            </p>
            <ul>
              <li><strong>Contact Information:</strong> Name, verified email address, and 10-digit phone number.</li>
              <li><strong>Property Data (Owners):</strong> Room titles, descriptions, rental amounts, amenities, and uploaded property images.</li>
              <li><strong>Enquiries:</strong> Messages exchanged between renters and property owners regarding listings.</li>
            </ul>
          </section>

          <section>
            <h2>2. How We Use Your Information</h2>
            <p>We use your information exclusively to:</p>
            <ul>
              <li>Facilitate direct room rental connections without broker intervention.</li>
              <li>Authenticate your account and send security OTP verification codes.</li>
              <li>Notify owners of new tenant enquiries and notify tenants of status updates.</li>
            </ul>
          </section>

          <section>
            <h2>3. Information Sharing &amp; Security</h2>
            <p>
              We do not sell, rent, or trade your personal data with third parties. Your phone number is only shared with an owner when you explicitly submit an enquiry for their room. Passwords are cryptographically hashed using industry-standard argon2 algorithms before storage.
            </p>
          </section>

          <section>
            <h2>4. Your Rights</h2>
            <p>
              You have the right to access, update, or request the deletion of your account and associated listings at any time by contacting support at <strong>support@roomrentfinder.me</strong>.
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

export default Privacy;
