import { useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { ScrollTrigger } from './lib/motion.js';
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import Home from './pages/Home.jsx';
import About from './pages/About.jsx';
import Projects from './pages/Projects.jsx';
import Villa from './pages/Villa.jsx';
import Contact from './pages/Contact.jsx';
import NotFound from './pages/NotFound.jsx';
import { villas } from './content/pages.js';

export default function App() {
  const { pathname } = useLocation();
  useEffect(() => {
    const base = 'Kaanan — Courtyard Villas in a Planted Grove';
    const v = pathname.match(/^\/villas\/([^/]+)/);
    const titles = { '/about': 'Our Story', '/projects': 'Residences', '/contact': 'Visit' };
    const page = v ? villas.find((x) => x.slug === v[1])?.name : titles[pathname];
    document.title = pathname === '/' ? base : page ? `${page} — Kaanan` : 'Page not found — Kaanan';
    window.scrollTo(0, 0);
    const t = setTimeout(() => ScrollTrigger.refresh(), 300);
    return () => clearTimeout(t);
  }, [pathname]);

  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <Header />
      <main id="main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/villas/:slug" element={<Villa />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </>
  );
}
