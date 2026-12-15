import Link from 'next/link';
import { business, offerings, upiAboutCard } from '../../lib/content';

export const metadata = { title: 'About Us', alternates: { canonical: '/about' } };

export default function About() {
  return <div className="shell inner-page">
    <p className="eyebrow">ABOUT US</p><h1>Technology that powers businesses and digital payments.</h1>
    <p className="intro">At SERP Hawk, the brand of {business.legalName} based in Bengaluru, India, we focus on developing practical technology solutions that simplify business operations and everyday digital experiences. Through SERP Hawk CRM, SERP UPI, and custom software development, we build products that bring productivity, convenience, and reliability together.</p>
    <div className="feature-grid feature-grid-4 page-section">{offerings.map((item) => <article className="about-card" key={item.title}><p className="eyebrow">{item.label}</p><h2>{item.title}</h2><p>{item.description}</p></article>)}
      <article className="about-card">
        <p className="eyebrow">{upiAboutCard.label}</p>
        <h2>{upiAboutCard.title}</h2>
        <p>{upiAboutCard.description}</p>
      </article>
    </div>
    <div className="info-panel"><h2>Company information</h2><address><strong>{business.legalName}</strong><br />{business.address}</address><Link className="text-link" href="/contact">Contact us</Link></div>
  </div>;
}
