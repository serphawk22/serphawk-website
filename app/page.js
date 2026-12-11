import Link from 'next/link';
import { business, faqs, offerings, purchaseSteps } from '../lib/content';
import WorkspacePreview from './workspace-preview';

export const metadata = { alternates: { canonical: '/' } };

export default function Home() {
  return <>
    <section className="hero">
      <div className="shell hero-grid">
        <div className="hero-copy">
          <p className="eyebrow"><span />CRM & SOFTWARE DEVELOPMENT</p>
          <h1>Better tools for<br className="wide-only" /> doing <em>business.</em></h1>
          <p>Manage leads, conversations, proposals, and invoices in SERP Hawk CRM. Get custom software and websites built for the way your team works.</p>
          <div className="actions"><Link className="button button-primary" href="/contact?topic=CRM%20subscription">Get a quote</Link><Link className="button button-line" href="#products">Explore the CRM</Link></div>
        </div>
        <WorkspacePreview />
      </div>
    </section>
    <section className="section shell" id="products">
      <div className="split-heading"><div><p className="eyebrow">SERP Hawk CRM</p><h2>From first enquiry<br />to signed deal.</h2></div><p>Give your team one place to see what’s happening with a lead, what was promised, and what needs to happen next. Available modules depend on your workspace configuration.</p></div>
      <div className="feature-grid">
        <article><span className="feature-icon icon-pipeline" aria-hidden="true"/><h3>Leads & follow-ups</h3><p>Track opportunities, assign owners, and schedule follow-ups so everyone knows the next step.</p></article>
        <article><span className="feature-icon icon-inbox" aria-hidden="true"/><h3>Inbox & outreach</h3><p>Bring email conversations into the CRM, draft replies, and find the correspondence linked to a lead or client.</p></article>
        <article><span className="feature-icon icon-invoice" aria-hidden="true"/><h3>Proposals & invoicing</h3><p>Prepare proposals, manage quotes and invoices, and keep client records connected as deals become projects.</p></article>
      </div>
    </section>
    <section className="section service-section" id="services"><div className="shell">
      <div className="split-heading"><div><p className="eyebrow">DEVELOPMENT SERVICES</p><h2>Software built around<br />your work.</h2></div><p>For teams that need a business application or website tailored to their customers, we agree on the work and delivery milestones before the project starts.</p></div>
      <div className="service-grid">{offerings.slice(1).map((offering) => <article key={offering.title}><p className="eyebrow">{offering.label}</p><h3>{offering.title}</h3><p>{offering.description}</p><ul>{offering.items.map(item => <li key={item}>{item}</li>)}</ul><Link className="text-link" href={`/contact?topic=${encodeURIComponent(offering.topic)}`}>Discuss your project</Link></article>)}</div>
    </div></section>
    <section className="section shell" id="pricing">
      <div className="pricing-band"><div><p className="eyebrow">PRICING</p><h2>A quote for your team.</h2><p>Tell us what you need and we’ll provide your price in INR, what’s included, applicable taxes, and when you’ll be billed.</p></div><div className="actions"><Link className="button button-primary" href="/pricing">View pricing details</Link><Link className="button button-light" href="/contact">Contact sales</Link></div></div>
    </section>
    <section className="section shell process-section"><div><p className="eyebrow">HOW IT WORKS</p><h2>From quote to access.</h2></div><ol className="steps">{purchaseSteps.map(([title, description]) => <li key={title}><h3>{title}</h3><p>{description}</p></li>)}</ol></section>
    <section className="section shell faq-section"><div><p className="eyebrow">FAQS</p><h2>Common questions.</h2></div><div>{faqs.map(([question, answer]) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}</div></section>
    <section className="section shell"><div className="contact-band"><div><h2>Talk to SERP Hawk.</h2><p><a href={`mailto:${business.email}`}>{business.email}</a> <span aria-hidden="true">·</span> <a href={`tel:${business.tel}`}>{business.phone}</a></p><p>{business.address}</p></div><Link className="button button-primary" href="/contact">Contact us</Link></div></section>
  </>;
}
