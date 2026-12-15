import Link from 'next/link';
import { business, faqs, flagshipProducts, offerings, purchaseSteps, upiBenefits } from '../lib/content';
import HeroShowcase from './hero-showcase';
import UpiPreview from './upi-preview';

export const metadata = { alternates: { canonical: '/' } };

export default function Home() {
  return <>
    <section className="hero">
      <div className="shell hero-grid">
        <div className="hero-copy">
          <p className="eyebrow"><span />TECHNOLOGY THAT POWERS BUSINESSES & DIGITAL PAYMENTS</p>
          <h1>Building smarter<br className="wide-only" /> business & <em>payment</em> experiences.</h1>
          <p>From intelligent business management with SERP Hawk CRM to convenient digital bill payments with SERP UPI, we build technology that simplifies everyday operations.</p>
          <div className="actions"><Link className="button button-primary" href="#products">Explore our products</Link><Link className="button button-line" href="/contact">Contact us</Link></div>
        </div>
        <HeroShowcase />
      </div>
    </section>
    <section className="section shell products-showcase" id="products">
      <div className="split-heading">
        <div><p className="eyebrow">OUR PRODUCTS</p><h2>Our Products – Built to Simplify Your World.</h2></div>
        <p>Smart technology solutions for modern businesses and everyday digital transactions — crafted under one roof with dedicated platforms for CRM and bill payments.</p>
      </div>
      <div className="products-grid">
        {flagshipProducts.map((product) => (
          <article className={`product-card product-card-${product.id}`} key={product.id}>
            <div className={`product-visual product-visual-${product.id}`} aria-hidden="true">
              {product.id === 'crm' ? (
                <div className="pv-shell">
                  <div className="pv-bar"><span className="pv-badge">s.</span><span>SERP Hawk CRM</span><span className="pv-chip">Workspace</span></div>
                  <div className="pv-cols">
                    <div className="pv-col"><span>Pipeline</span><strong>18 active</strong></div>
                    <div className="pv-col"><span>Inbox</span><strong>Unified</strong></div>
                    <div className="pv-col"><span>Invoices</span><strong>Connected</strong></div>
                  </div>
                </div>
              ) : (
                <div className="pv-shell pv-shell-upi">
                  <div className="pv-bar"><span className="pv-badge pv-badge-upi">₹</span><span>SERP UPI</span><span className="pv-chip">6-Digit PIN</span></div>
                  <div className="pv-cols">
                    <div className="pv-col"><span>LIC</span><strong>Premium</strong></div>
                    <div className="pv-col"><span>NBPDCL</span><strong>North Bihar</strong></div>
                    <div className="pv-col"><span>SBPDCL</span><strong>South Bihar</strong></div>
                  </div>
                </div>
              )}
            </div>
            <div className="product-card-body">
              <p className="eyebrow">{product.category}</p>
              <h3>{product.name}</h3>
              <p className="product-card-desc">{product.description}</p>
              <ul className="product-feature-list">
                {product.features.map((feature) => <li key={feature}>{feature}</li>)}
              </ul>
              <div className="product-card-footer">
                <a className="button button-primary" href={product.href} target="_blank" rel="noopener noreferrer">{product.cta}</a>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
    <section className="section upi-spotlight" id="serp-upi">
      <div className="shell upi-spotlight-grid">
        <div className="upi-spotlight-copy">
          <p className="eyebrow">SERP UPI SPOTLIGHT</p>
          <h2>SERP UPI – Simplifying Everyday Bill Payments.</h2>
          <p className="upi-spotlight-lead">Manage your LIC premiums and Bihar electricity bills from one convenient platform. Fetch bill details, stay on top of due dates with timely reminders, and track every payment in one place.</p>
          <div className="upi-benefits">
            {upiBenefits.map((benefit) => (
              <div className="upi-benefit-item" key={benefit.title}>
                <span className={`upi-benefit-icon upi-icon-${benefit.icon}`} aria-hidden="true" />
                <div>
                  <h3>{benefit.title}</h3>
                  <p>{benefit.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
        <UpiPreview />
      </div>
    </section>
    <section className="section shell" id="serp-hawk-crm">
      <div className="split-heading">
        <div><p className="eyebrow">SERP Hawk CRM</p><h2>Manage Your Entire Business with SERP Hawk CRM.</h2></div>
        <p>Give your team one place to see what’s happening with a lead, what was promised, and what needs to happen next. Available modules depend on your workspace configuration.</p>
      </div>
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
