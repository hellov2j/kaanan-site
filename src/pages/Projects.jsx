import { Link } from 'react-router-dom';
import Reveal from '../components/Reveal.jsx';
import Widen from '../components/Widen.jsx';
import CtaBanner from '../components/CtaBanner.jsx';
import LineDraw from '../components/LineDraw.jsx';
import { IntroSplit, Specs, Upcoming, VillaCard } from '../components/Blocks.jsx';
import { projects, villas } from '../content/pages.js';

const ICONS = {
  'Clubhouse': 'M8 40h32M12 40V22h24v18M10 22l14-10 14 10M20 40v-9h8v9M16 28h3M29 28h3',
  'Badminton Court': 'M30 10a8 8 0 1 1 0 16 8 8 0 0 1 0-16zM24 24 10 38M8 36l4 4M33 14l-6 6M36 18l-6 6',
  'Half Court': 'M12 10h24v14H12zM18 24h12l-2 14h-8zM20 28h8M19 33h10M24 10v6',
  'Play Garden': 'M10 40V16l8-6 8 6v24M10 22h16M26 24l12 16M14 30h8M34 12a3 3 0 1 1 0 6 3 3 0 0 1 0-6z',
};

export default function Projects() {
  const p = projects;
  return (
    <>
      <section className="sec page-top">
        <IntroSplit label={p.label} title={p.title} aside={p.aside} />
        <Widen src={p.heroImg} alt="Kaanan Grove street frontage" />
      </section>

      <section className="why-choose">
        <LineDraw className="why-choose__art" />
        <div>
          <Reveal className="h2">{p.whyTitle}</Reveal>
          <p className="muted small why-choose__body">{p.whyBody}</p>
        </div>
      </section>

      <section className="desc" style={{ backgroundImage: `url(${p.backdrop})` }}>
        <div className="desc__copy">
          <h2>{p.descTitle}</h2>
          <p>{p.descBody}</p>
          <Link to="/contact" className="link-arrow">Schedule a visit →</Link>
          <ul className="amen">
            {p.amenities.map((a) => (
              <li key={a}>
                <svg viewBox="0 0 48 48" width="64" height="64" fill="none" stroke="#7c7c76" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={ICONS[a]} /></svg>
                <span>{a}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="sec plist">
        {villas.map((v) => (
          <div key={v.slug} className="plist__item">
            <VillaCard v={{ ...v, name: v.project }} />
            <Specs size={v.sizes[v.sizes.length - 1].size} />
          </div>
        ))}
      </section>

      <Upcoming />
      <CtaBanner />
    </>
  );
}
