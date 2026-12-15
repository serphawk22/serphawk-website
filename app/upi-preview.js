'use client';

import { useState } from 'react';

const tabs = {
  Bills: {
    heading: 'Supported billers',
    note: 'Fetch bill details and pay directly in one place.',
    items: [
      { title: 'LIC Insurance Premium', subtitle: 'Policy lookup & instant bill fetch', badge: 'LIC' },
      { title: 'North Bihar Electricity', subtitle: 'NBPDCL consumer bill payment', badge: 'NBPDCL' },
      { title: 'South Bihar Electricity', subtitle: 'SBPDCL consumer bill payment', badge: 'SBPDCL' },
    ],
  },
  Reminders: {
    heading: 'Bill payment reminders',
    note: 'Keep track of upcoming due dates before they lapse.',
    items: [
      { title: 'NBPDCL Monthly Bill', subtitle: 'Due in 3 days · Reminder active', badge: 'Upcoming' },
      { title: 'LIC Policy Premium', subtitle: 'Quarterly due alert scheduled', badge: 'Scheduled' },
      { title: 'SBPDCL Electricity Bill', subtitle: 'Bill fetched · Ready to pay', badge: 'Fetched' },
    ],
  },
  Wallet: {
    heading: 'SERP Wallet & receipts',
    note: 'Protected by your six-digit SERP UPI PIN.',
    items: [
      { title: 'SERP Wallet', subtitle: 'Quick checkout for recurring bills', badge: 'Active' },
      { title: 'Six-Digit SERP UPI PIN', subtitle: 'PIN-verified payment authorization', badge: '6-Digit PIN' },
      { title: 'Payment History & Receipts', subtitle: 'Downloadable records for every bill', badge: 'Receipts' },
    ],
  },
};

export default function UpiPreview() {
  const [active, setActive] = useState('Bills');
  const current = tabs[active];

  return (
    <figure className="upi-preview">
      <div className="upi-preview-top">
        <span className="upi-preview-mark" aria-hidden="true">₹</span>
        <span>SERP UPI</span>
        <span className="upi-preview-pill">6-Digit PIN Secured</span>
      </div>
      <div className="upi-preview-body">
        <div className="upi-preview-tabs" role="group" aria-label="Preview SERP UPI features">
          {Object.keys(tabs).map(tab => (
            <button
              key={tab}
              type="button"
              aria-pressed={active === tab}
              onClick={() => setActive(tab)}
            >
              {tab}
            </button>
          ))}
        </div>
        <div className="upi-preview-content" aria-live="polite">
          <p className="upi-preview-title">{current.heading}</p>
          <p className="upi-preview-note">{current.note}</p>
          <div className="upi-preview-list">
            {current.items.map(item => (
              <div className="upi-preview-row" key={item.title}>
                <div>
                  <strong>{item.title}</strong>
                  <span>{item.subtitle}</span>
                </div>
                <span className="upi-preview-tag">{item.badge}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
      <figcaption>Interactive SERP UPI experience preview</figcaption>
    </figure>
  );
}
