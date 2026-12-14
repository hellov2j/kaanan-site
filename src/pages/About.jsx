import { useRef } from 'react';
import Reveal from '../components/Reveal.jsx';
import Widen from '../components/Widen.jsx';
import CtaBanner from '../components/CtaBanner.jsx';
import { IntroSplit } from '../components/Blocks.jsx';
import { about } from '../content/pages.js';
import { useGsap, gsap } from '../lib/motion.js';

export default function About() {
  return (
    <>
      <section className="sec page-top">
        <Widen src={about.heroImg} alt="Double-height living room with a library wall" className="widen--hero" />
        <IntroSplit label={about.label} title={about.title} aside={about.aside} />
      </section>

      <Stats />

      <section className="quote">
        <Reveal as="blockquote" mode="ink" className="quote__text">{about.quote}</Reveal>
        <p className="quote__by">{about.quoteBy}</p>
      </section>

      <section className="sec">
        <Reveal className="h3x commit__title">{about.commitTitle}</Reveal>
      </section>
      <Commitments />
      <CtaBanner />
    </>
  );
}

function Stats() {
  const ref = useRef(null);
  useGsap(ref, (el) => {
    el.querySelectorAll('[data-to]').forEach((n) => {
      const o = { v: +n.dataset.from };
      gsap.to(o, {
        v: +n.dataset.to, duration: 1.6, ease: 'power2.out',
        onUpdate: () => { n.textContent = Math.round(o.v); },
        scrollTrigger: { trigger: el, start: 'top 70%', once: true },
      });
    });
  });
  return (
    <section className="sec stats" ref={ref}>
      <div className="stats__intro">
        <h2>{about.qualityTitle}</h2>
        <p className="muted body-lg">{about.qualityBody}</p>
      </div>
      {about.stats.map((s) => (
        <div key={s.label} className="stat">
          <p className="stat__num"><span data-from={s.from} data-to={s.to}>{s.to}</span>{s.suffix}</p>
          <p className="stat__label">{s.label}</p>
          <p className="stat__foot">{s.foot}</p>
        </div>
      ))}
    </section>
  );
}

function Commitments() {
  // Doubled list so the marquee loops seamlessly; second copy hidden from AT.
  const items = [...about.commitments, ...about.commitments];
  return (
    <div className="marquee" role="list">
      <div className="marquee__track">
        {items.map((c, i) => (
          <article key={i} className="commit" role="listitem" aria-hidden={i >= about.commitments.length || undefined}>
            <div className="commit__img"><img src={c.img} alt="" loading="lazy" /></div>
            <h3>{c.title}</h3>
            <p>{c.body}</p>
          </article>
        ))}
      </div>
    </div>
  );
}
