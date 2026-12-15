import '@fontsource-variable/inter';
import '@fontsource-variable/manrope';
import './globals.css';
import Image from 'next/image';
import Link from 'next/link';
import { business, legalLinks, navigation, productLinks } from '../lib/content';
import ProductsNav from './products-nav';

export const metadata = {
  metadataBase: new URL(business.website),
  title: { default: 'SERP Hawk | Business Software, CRM & Digital Payments', template: '%s | SERP Hawk' },
  description: 'SERP Hawk builds practical technology solutions for businesses and digital payments, including SERP Hawk CRM, SERP UPI, and custom software development.',
  icons: { icon: '/serphawk-logo.png' },
};

function Brand() {
  return <Link className="brand" href="/" aria-label="SERP Hawk home">
    <Image src="/serphawk-logo.png" width={35} height={35} alt="" />
    <span>SERP Hawk</span>
  </Link>;
}

export default function RootLayout({ children }) {
  return <html lang="en"><body>
    <a href="#main" className="skip">Skip to content</a>
    <header className="site-header">
      <div className="shell header-inner header-inner-clean">
        <Brand />
        <nav className="main-nav" aria-label="Main navigation">
          {navigation.map(([label, href]) => label === 'Products'
            ? <ProductsNav key={href} />
            : <Link key={href} href={href}>{label}</Link>)}
        </nav>
      </div>
    </header>
    <main id="main">{children}</main>
    <footer className="site-footer">
      <div className="shell footer-grid">
        <div><Brand /><p>Technology that powers businesses and digital payments.</p></div>
        <div><h2>Products</h2><ul>{productLinks.map(product => <li key={product.name}><a href={product.href} target="_blank" rel="noopener noreferrer">{product.name}</a></li>)}</ul></div>
        <div><h2>Company</h2><ul>{navigation.filter(([label]) => label !== 'Home' && label !== 'Products').map(([label, href]) => <li key={href}><Link href={href}>{label === 'About' ? 'About Us' : label === 'Contact' ? 'Contact Us' : label}</Link></li>)}</ul></div>
        <div><h2>Policies</h2><ul>{legalLinks.map(([label, href]) => <li key={href}><Link href={href}>{label}</Link></li>)}</ul></div>
        <div><h2>Contact</h2><address><a href={`mailto:${business.email}`}>{business.email}</a><br /><a href={`tel:${business.tel}`}>{business.phone}</a><br />{business.address}</address></div>
      </div>
      <div className="shell footer-bottom"><span>© {new Date().getFullYear()} {business.legalName}</span></div>
    </footer>
  </body></html>;
}
