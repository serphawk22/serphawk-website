import { business, offerings } from '../../lib/content';
import ContactForm from './contact-form';

export const metadata = { title: 'Contact Us', alternates: { canonical: '/contact' } };

export default async function Contact({ searchParams }) {
  const { topic } = await searchParams;
  const topics = [...offerings.map(item => item.topic), 'Payment or invoice', 'General enquiry'];
  return <div className="shell inner-page">
    <p className="eyebrow">CONTACT US</p><h1>Talk to Serphawk.</h1>
    <p className="intro">Ask about Serphawk CRM, request a development quote, or get help with an order or payment.</p>
    <div className="contact-grid page-section">
      <aside className="info-panel"><h2>Contact details</h2><dl>
        <dt>Email</dt><dd><a href={`mailto:${business.email}`}>{business.email}</a></dd>
        <dt>Phone</dt><dd><a href={`tel:${business.tel}`}>{business.phone}</a></dd>
        <dt>Registered office</dt><dd><address><strong>{business.legalName}</strong><br />{business.address}</address></dd>
        <dt>Corporate Identification Number</dt><dd>{business.cin}</dd>
      </dl></aside>
      <ContactForm topics={topics} initialTopic={topics.includes(topic) ? topic : ''} siteKey={process.env.CONTACT_TURNSTILE_SITE_KEY || ''} />
    </div>
  </div>;
}
