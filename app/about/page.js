import Link from 'next/link';
import { business, offerings } from '../../lib/content';

export const metadata = { title: 'About Us', alternates: { canonical: '/about' } };

export default function About() {
  return <div className="shell inner-page">
    <p className="eyebrow">ABOUT US</p><h1>We build software for customer-facing teams.</h1>
    <p className="intro">Serphawk is the brand of {business.legalName}, a software and web development company based in Bengaluru, India. Our goal is to make it easier for teams to manage customer relationships and run their daily work.</p>
    <div className="feature-grid page-section">{offerings.map((item) => <article key={item.title}><p className="eyebrow">{item.label}</p><h2>{item.title}</h2><p>{item.description}</p></article>)}</div>
    <div className="info-panel"><h2>Company information</h2><address><strong>{business.legalName}</strong><br />{business.address}<br />CIN {business.cin}</address><Link className="text-link" href="/contact">Contact us</Link></div>
  </div>;
}
