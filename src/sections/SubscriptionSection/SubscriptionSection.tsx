
import './SubscriptionSection.css';
import { FaCheck, FaEnvelope, FaArrowRight, FaLock } from 'react-icons/fa';

export default function SubscriptionSection() {
  return (
    <section className="subscription-container">
      <div className="subscription-header">
        <h2 className="title">Stay Ahead in Your Job Search</h2>
        <p className="subtitle">Get the latest job openings and career advice delivered to your inbox</p>
      </div>

      <div className="subscription-content">
        <div className="subscription-benefits">
          <div className="benefit-item">
            <FaCheck className="benefit-icon" />
            <span>Daily job alerts</span>
          </div>
          <div className="benefit-item">
            <FaCheck className="benefit-icon" />
            <span>Exclusive opportunities</span>
          </div>
          <div className="benefit-item">
            <FaCheck className="benefit-icon" />
            <span>Career growth tips</span>
          </div>
        </div>

        <form className="subscription-form">
          <input
            type="email"
            placeholder="Enter your email address"
            className="email-input"
            required
          />
          <button type="submit" className="submit-button">
            <FaEnvelope /> Subscribe <FaArrowRight />
          </button>
        </form>

        <p className="privacy-note">
          <FaLock size={12} /> We respect your privacy. Unsubscribe at any time.
        </p>
      </div>
    </section>
  );
}