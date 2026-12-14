import { Link } from 'react-router-dom';
import Reveal from './Reveal.jsx';
import Widen from './Widen.jsx';
import { upcoming } from '../content/pages.js';

export function IntroSplit({ label, title, aside, top = true }) {
  return (
    <div className={`intro ${top ? 'intro--top' : ''}`}>
      <div>
        <Reveal as={top ? 'h1' : 'h2'} className="h3x intro__title">{title}</Reveal>
      </div>
      {aside && <p className="intro__aside">{aside}</p>}
    </div>
  );
}

export function Specs({ size }) {
  const rows = [['Property size', `${size} sq yds`], ['Year of build', '2024'], ['Property status', 'Ongoing'], ['Property type', 'Villa']];
  return (
    <dl className="specs">
      {rows.map(([k, v]) => <div key={k}><dt>{k}:</dt><dd>{v}</dd></div>)}
    </dl>
  );
}

export function Pin({ children }) {
  return (
    <p className="pin">
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M12 22s7-6.2 7-12a7 7 0 1 0-14 0c0 5.8 7 12 7 12z" /><circle cx="12" cy="10" r="2.5" /></svg>
      {children}
    </p>
  );
}

export function Upcoming() {
  return (
    <section className="sec upcoming">
      <div className="intro">
        <div>
          <Reveal className="h3x intro__title">{upcoming.title}</Reveal>
        </div>
        <p className="intro__aside intro__aside--plain">{upcoming.body}</p>
      </div>
      <div className="arriving">
        <span aria-hidden="true">Arriving</span>
        <Widen className="arriving__img" src={upcoming.img} alt="Upcoming Kaanan villa with pool courtyard" />
        <span aria-hidden="true">Shortly</span>
        <h2 className="sr-only">Arriving shortly</h2>
      </div>
    </section>
  );
}

export function VillaCard({ v, cta = 'Explore villa' }) {
  return (
    <article className="vcard">
      <div className="vcard__head">
        <div>
          <h3>{v.name}</h3>
          <Pin>{v.facing}</Pin>
        </div>
        <Link className="btn" to={`/villas/${v.slug}`}>{cta} <span aria-hidden="true">→</span></Link>
      </div>
      <Link to={`/villas/${v.slug}`} className="vcard__img" tabIndex={-1} aria-hidden="true">
        <img src={v.card} alt="" loading="lazy" />
      </Link>
    </article>
  );
}
