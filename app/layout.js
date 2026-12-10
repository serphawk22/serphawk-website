import '@fontsource-variable/inter';
import '@fontsource-variable/manrope';
import './globals.css';
import Image from 'next/image';
import Link from 'next/link';
import { business, legalLinks, navigation } from '../lib/content';

export const metadata = {
  metadataBase: new URL(business.website),
  title: { default: 'Serphawk | CRM, Software & Web Development', template: '%s | Serphawk' },
  description: 'Serphawk builds CRM software, custom business applications and websites for teams that serve customers.',
  icons: { icon: '/serphawk-logo.png' },
};

function Brand() {
  return <Link className="brand" href="/" aria-label="Serphawk home">
    <Image src="/serphawk-logo.png" width={35} height={35} alt="" />
    <span>serphawk<span className="brand-dot">.</span></span>
  </Link>;
}

export default function RootLayout({ children }) {
  return <html lang="en"><body>
    <a href="#main" className="skip">Skip to content</a>
    <header className="site-header">
      <div className="shell header-inner">
        <Brand />
        <nav className="main-nav" aria-label="Main navigation">
          {navigation.map(([label, href]) => <Link key={href} href={href}>{label}</Link>)}
        </nav>
        <a className="button button-line header-login" href={business.crm + '/login'}>CRM sign in</a>
      </div>
    </header>
    <main id="main">{children}</main>
    <footer className="site-footer">
      <div className="shell footer-grid">
        <div><Brand /><p>CRM software and development for customer-facing teams.</p></div>
        <div><h2>Company</h2><ul>{navigation.filter(([label]) => label !== 'Home').map(([label, href]) => <li key={href}><Link href={href}>{label === 'About' ? 'About Us' : label === 'Contact' ? 'Contact Us' : label}</Link></li>)}</ul></div>
        <div><h2>Policies</h2><ul>{legalLinks.map(([label, href]) => <li key={href}><Link href={href}>{label}</Link></li>)}</ul></div>
        <div><h2>Contact</h2><address><a href={`mailto:${business.email}`}>{business.email}</a><br /><a href={`tel:${business.tel}`}>{business.phone}</a><br />{business.address}</address></div>
      </div>
      <div className="shell footer-bottom"><span>© {new Date().getFullYear()} {business.legalName}</span><span>CIN {business.cin}</span></div>
    </footer>
  </body></html>;
}
