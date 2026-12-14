import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { NavLink } from 'react-router-dom';
import { site } from '../content/site.js';
import Logo from './Logo.jsx';

const LINKS = site.nav.map((n) => [n.label, n.to]);

export default function MenuOverlay({ onClose }) {
  const panel = useRef(null);
  useEffect(() => {
    const prev = document.activeElement;
    document.body.style.overflow = 'hidden';
    panel.current.querySelector('a,button')?.focus();
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key !== 'Tab') return;
      const f = [...panel.current.querySelectorAll('a,button')];
      const first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    };
    document.addEventListener('keydown', onKey);
    return () => { document.body.style.overflow = ''; document.removeEventListener('keydown', onKey); prev?.focus?.(); };
  }, [onClose]);

  return createPortal(
    <div className="menu" role="dialog" aria-modal="true" aria-label="Site menu" ref={panel}>
      <div className="menu__media"><img src="/assets/img/menu-image.jpg" alt="" /></div>
      <div className="menu__panel">
        <button className="menu__close" onClick={onClose}>Close</button>
        <Logo className="menu__logo" />
        <nav className="menu__nav" aria-label="Primary">
          {LINKS.map(([label, to]) => (
            <NavLink key={to} to={to} end onClick={onClose}>{label}</NavLink>
          ))}
        </nav>
        <div className="menu__info">
          <div>
            <h3>Need support?</h3>
            <a href={`mailto:${site.email}`}>{site.email}</a>
            <h3>Socials</h3>
            {site.socials.map((s) => <a key={s.label} href={s.href} target="_blank" rel="noreferrer">{s.label}</a>)}
          </div>
          <div>
            <h3>Address</h3>
            <p>{site.address}</p>
            <h3>Customer care</h3>
            <a href={`tel:${site.phone.replace(/\s/g, '')}`}>{site.phone}</a>
          </div>
        </div>
      </div>
    </div>
  , document.body);
}
