import Link from 'next/link';
import { notFound } from 'next/navigation';
import { business, legalLinks } from '../../lib/content';
import { policies } from '../../lib/policies';

export const dynamicParams = false;
export const generateStaticParams = () => Object.keys(policies).map(policy => ({ policy }));

export async function generateMetadata({ params }) {
  const { policy } = await params;
  if (!Object.hasOwn(policies, policy)) notFound();
  return { title: policies[policy].title, description: policies[policy].summary, alternates: { canonical: `/${policy}` } };
}

export default async function Policy({ params }) {
  const { policy } = await params;
  if (!Object.hasOwn(policies, policy)) notFound();
  const document = policies[policy];
  return <div className="shell inner-page policy-page">
    <p className="eyebrow">SERPHAWK POLICIES</p><h1>{document.title}</h1><p className="intro">{document.summary}</p>
    <div className="policy-grid page-section"><article>{document.sections.map(([title, paragraph], index) => <section id={`section-${index + 1}`} key={title}><h2>{title}</h2><p>{paragraph}</p></section>)}
      <section id="policy-contact"><h2>Contact us</h2><address>{business.legalName}<br />{business.address}<br />CIN {business.cin}<br /><a href={`mailto:${business.email}`}>{business.email}</a> · <a href={`tel:${business.tel}`}>{business.phone}</a></address></section>
    </article><aside><h2>On this page</h2><ul>{document.sections.map(([title], index) => <li key={title}><a href={`#section-${index + 1}`}>{title}</a></li>)}<li><a href="#policy-contact">Contact us</a></li></ul><ul>{legalLinks.filter(([, href]) => href !== `/${policy}`).map(([label, href]) => <li key={href}><Link href={href}>{label}</Link></li>)}</ul></aside></div>
  </div>;
}
