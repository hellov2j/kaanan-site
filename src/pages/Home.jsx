import { useState } from 'react';
import { Link } from 'react-router-dom';
import FrameHero from '../components/FrameHero.jsx';
import Reveal from '../components/Reveal.jsx';
import AlphaVideo from '../components/AlphaVideo.jsx';
import Gateway from '../components/Gateway.jsx';
import CtaBanner from '../components/CtaBanner.jsx';
import Widen from '../components/Widen.jsx';
import { home } from '../content/home.js';

const V = '/assets/video/';

export default function Home() {
  const { about, nature, why, engineering, series, convenience } = home;
  return (
    <>
      <FrameHero />

      <section className="pillars">
        <h2 className="pillars__sub">{home.pillarsSub}</h2>
        
        <ul className="pillars__list">
          {home.pillars.map((p) => (
            <li key={p}><Reveal as="span" className="pillars__word">{p}</Reveal></li>
          ))}
        </ul>
      </section>

      <section className="about-band">
        <AlphaVideo className="about-band__art" webm={`${V}livingroom_1.webm`} mov={`${V}leavingroom_15mb.mov`} />
        <div className="about-band__copy">
          <Reveal className="h2">{about.title}</Reveal>
          <div className="small muted">{about.body.map((p) => <p key={p}>{p}</p>)}</div>
          <Link className="link-more" to="/about">Know more</Link>
        </div>
      </section>

      <section className="sec">
        <Reveal className="h2 h2--narrow">{nature.title}</Reveal>
        <div className="grid3">
          {nature.cards.map((c) => (
            <article key={c.title} className="ncard">
              <h3>{c.title}</h3>
              <p className="muted">{c.body}</p>
              <div className="ncard__img"><img src={c.img} alt={c.title} loading="lazy" /></div>
            </article>
          ))}
        </div>
      </section>

      <section className="sec">
        <Reveal as="p" className="lead">{why.lead}</Reveal>
        <p className="small muted why__body">{why.body}</p>
        <ul className="icons">
          {why.icons.map((i) => (
            <li key={i.label}>
              <AlphaVideo className="icons__vid" webm={`${V}${i.webm}.webm`} mov={`${V}${i.mov}.mov`} />
              <span>{i.label}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="sec">
        <div className="split">
          <Reveal className="h3x">{engineering.title}</Reveal>
          <p className="muted body-lg">{engineering.body}</p>
        </div>
        <Widen src={engineering.img} alt="Villa street frontage with layered planting" />
      </section>

      <VillaSeries series={series} />

      <section className="sec">
        <Reveal className="h3x center">{convenience.title}</Reveal>
        <div className="grid4">
          {convenience.cards.map((c) => (
            <article key={c.title} className="ccard">
              <div className="ccard__img"><img src={c.img} alt={c.title} loading="lazy" /></div>
              <h3>{c.title}</h3>
              <p>{c.body}</p>
            </article>
          ))}
        </div>
      </section>

      <Gateway />
      <CtaBanner dark />
    </>
  );
}

function VillaSeries({ series }) {
  const [active, setActive] = useState(0);
  const item = series.items[active];
  return (
    <section className="series">
      <Reveal className="h3x">{series.title}</Reveal>
      <div className="series__body">
        <div className="series__img">
          {series.items.map((it, i) => (
            <img key={it.slug} src={it.img} alt={it.title} className={i === active ? 'on' : ''} loading="lazy" />
          ))}
        </div>
        <div className="series__list">
          {series.items.map((it, i) => (
            <div key={it.slug} className={`acc ${i === active ? 'acc--on' : ''}`}>
              <button className="acc__head" aria-expanded={i === active} onClick={() => setActive(i)}>
                <span>{it.title}</span><span className="acc__plus" aria-hidden="true">+</span>
              </button>
              <div className="acc__panel" hidden={i !== active}>
                <p className="muted">{it.body}</p>
                <Link className="link-more" to={`/villas/${it.slug}`}>View villa</Link>
              </div>
            </div>
          ))}
        </div>
      </div>
      <span className="sr-only" aria-live="polite">{item.title}</span>
    </section>
  );
}
