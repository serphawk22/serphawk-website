import { business } from '../lib/content';

export default function HeroShowcase() {
  return (
    <div className="hero-ecosystem" aria-label="SERP Hawk flagship products overview">
      <div className="hero-ecosystem-header">
        <span className="hero-eco-dot" aria-hidden="true" />
        <span>SERP Hawk Product Suite</span>
        <span className="hero-eco-count">2 Flagship Platforms</span>
      </div>

      <div className="hero-eco-grid">
        <a
          className="hero-eco-card hero-eco-card-crm"
          href={business.crm + '/'}
          target="_blank"
          rel="noopener noreferrer"
        >
          <div className="hero-eco-card-top">
            <span className="hero-eco-icon hero-eco-icon-crm" aria-hidden="true">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                <rect x="3" y="4" width="7" height="16" rx="1.8" stroke="currentColor" strokeWidth="1.9" />
                <rect x="14" y="4" width="7" height="9" rx="1.8" stroke="currentColor" strokeWidth="1.9" />
                <path d="M14 17.5h7" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" />
              </svg>
            </span>
            <span className="hero-eco-pill">Business & CRM</span>
          </div>
          <h2>SERP Hawk CRM</h2>
          <p>Centralized leads, sales pipeline, inbox, proposals, and invoicing for growing teams.</p>
          <div className="hero-eco-tags">
            <span>Pipeline</span>
            <span>Inbox</span>
            <span>Billing</span>
          </div>
          <span className="hero-eco-link">Explore CRM <span aria-hidden="true">→</span></span>
        </a>

        <a
          className="hero-eco-card hero-eco-card-upi"
          href={business.upi + '/'}
          target="_blank"
          rel="noopener noreferrer"
        >
          <div className="hero-eco-card-top">
            <span className="hero-eco-icon hero-eco-icon-upi" aria-hidden="true">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                <path d="M7 5h10M7 9.5h10M13.5 5c0 4.5-3 6.5-6.5 6.5l7.5 7.5" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
            <span className="hero-eco-pill hero-eco-pill-upi">Digital Payments</span>
          </div>
          <h2>SERP UPI</h2>
          <p>Convenient LIC insurance premiums and Bihar electricity bill payments with reminders.</p>
          <div className="hero-eco-tags">
            <span>LIC</span>
            <span>NBPDCL & SBPDCL</span>
            <span>SERP Wallet</span>
          </div>
          <span className="hero-eco-link">Explore SERP UPI <span aria-hidden="true">→</span></span>
        </a>
      </div>

      <div className="hero-ecosystem-footer">
        <span>Business Software</span>
        <span aria-hidden="true">·</span>
        <span>Digital Bill Payments</span>
        <span aria-hidden="true">·</span>
        <span>Custom Development</span>
      </div>
    </div>
  );
}
