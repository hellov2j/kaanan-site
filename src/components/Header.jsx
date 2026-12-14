import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import Logo from './Logo.jsx';
import MenuOverlay from './MenuOverlay.jsx';

// Fixed header: stays through the home hero film, then hides on scroll-down
// and returns on scroll-up.
export default function Header() {
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [solid, setSolid] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      const hero = document.querySelector('.hero');
      const keep = hero ? hero.offsetHeight - window.innerHeight : 120;
      setHidden(y > keep && y > last);
      setSolid(y > keep);
      last = y;
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [pathname]);

  return (
    <header className={`header ${hidden ? 'header--hidden' : ''} ${solid ? 'header--solid' : ''} ${pathname === '/' && !solid ? 'header--onhero' : ''}`}>
      <Link to="/" className="header__logo" aria-label="Kaanan home"><Logo /></Link>
      <button className="burger" aria-label="Open menu" aria-expanded={open} onClick={() => setOpen(true)}>
        <span className="burger__text">Menu</span>
        <span className="burger__lines"><span /><span /></span>
      </button>
      {open && <MenuOverlay onClose={() => setOpen(false)} />}
    </header>
  );
}
