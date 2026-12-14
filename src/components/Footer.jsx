import { Link } from 'react-router-dom';
import { site } from '../content/site.js';

export default function Footer() {
  return (
    <footer className="footer">
      <nav className="footer__nav" aria-label="Footer">
        {site.nav.map((n) => <Link key={n.to} to={n.to}>{n.label}</Link>)}
      </nav>
      <p className="footer__big" aria-hidden="true">Kaanan</p>
      <div className="footer__contact">
        <div><span>Need support?</span><a href={`mailto:${site.email}`}>{site.email}</a></div>
        <div><span>Customer care</span><a href={`tel:${site.phone.replace(/\s/g, '')}`}>{site.phone}</a></div>
      </div>
      <div className="footer__base">
        <span>{site.copyright}</span>
        <span>{site.credit}</span>
      </div>
    </footer>
  );
}
