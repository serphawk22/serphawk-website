import Link from 'next/link';
import { business, offerings, purchaseSteps, upiPricingCard } from '../../lib/content';

export const metadata = { title: 'Pricing Details', alternates: { canonical: '/pricing' } };

export default function Pricing() {
  return <div className="shell inner-page">
    <p className="eyebrow">PRICING DETAILS</p><h1>Tell us what you need.</h1>
    <p className="intro">We quote each CRM subscription or development project based on the features, team size, and work you need. Your written quote gives the price in INR, applicable taxes, and billing terms before you pay.</p>
    <div className="feature-grid feature-grid-4 page-section">{offerings.map((offering, index) => <article className="pricing-card" key={offering.title}>
      <p className="eyebrow">{offering.label}</p><h2>{offering.title}</h2><strong>Request a quote</strong>
      <p>{index === 0 ? 'Subscription billing and renewal frequency are set in your quote.' : 'Billed once or by project milestone, as agreed in your quote.'}</p>
      <ul>{offering.items.map(item => <li key={item}>{item}</li>)}</ul>
      <Link className="button button-line" href={`/contact?topic=${encodeURIComponent(offering.topic)}`}>Get a quote</Link>
    </article>)}
    <article className="pricing-card">
      <p className="eyebrow">{upiPricingCard.label}</p><h2>{upiPricingCard.title}</h2><strong>{upiPricingCard.subheading}</strong>
      <p>{upiPricingCard.description}</p>
      <ul>{upiPricingCard.items.map(item => <li key={item}>{item}</li>)}</ul>
      <Link className="button button-line" href="/contact">Get a quote</Link>
    </article></div>
    <section className="page-section"><h2>Purchase, payment and access</h2><ol className="steps">{purchaseSteps.map(([title, description]) => <li key={title}><h3>{title}</h3><p>{description}</p></li>)}</ol></section>
    <div className="info-panel"><h2>Questions about a quote or payment?</h2><p>Email <a href={`mailto:${business.email}`}>{business.email}</a> or call <a href={`tel:${business.tel}`}>{business.phone}</a>. For failed or duplicate payments, include your invoice, order, or payment reference. If you see a debit and the payment status is unclear, contact us before paying again.</p><Link className="text-link" href="/cancellation-refund-policy">Read the Cancellation & Refund Policy</Link></div>
  </div>;
}
