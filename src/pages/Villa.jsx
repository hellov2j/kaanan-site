import { useState } from 'react';
import { useParams } from 'react-router-dom';
import Reveal from '../components/Reveal.jsx';
import CtaBanner from '../components/CtaBanner.jsx';
import { Pin, Specs, Upcoming, VillaCard } from '../components/Blocks.jsx';
import { villas } from '../content/pages.js';
import NotFound from './NotFound.jsx';

export default function Villa() {
  const { slug } = useParams();
  const v = villas.find((x) => x.slug === slug);
  const [si, setSi] = useState(0);
  if (!v) return <NotFound />;
  const s = v.sizes[Math.min(si, v.sizes.length - 1)];
  const others = villas.filter((x) => x.slug !== v.slug);

  return (
    <>
      <section className="sec page-top villa-head">
        <div>
          <h1 className="h3x">{v.name}</h1>
          <Pin>{v.facing}</Pin>
        </div>
        {v.sizes.length > 1 && (
          <div className="tabs" role="tablist" aria-label="Plot size">
            {v.sizes.map((x, i) => (
              <button key={x.size} role="tab" aria-selected={i === si} className={i === si ? 'on' : ''} onClick={() => setSi(i)}>
                {x.size} sq yds
              </button>
            ))}
          </div>
        )}
      </section>
      <div className="sec villa-hero"><img src={v.hero} alt={`${v.name} facade`} /></div>
      <div className="sec"><Specs size={s.size} /></div>

      <section className="sec">
        <h2 className="h3x sub">Floor plans</h2>
        <figure className="plans">
          <img key={s.plan} src={s.plan} alt={`${v.name} ${s.size} sq yds: ground, first and second floor plans, ${s.built} sq ft built-up`} loading="lazy" />
        </figure>
      </section>

      <section className="sec">
        <h2 className="h3x sub">Inside the villa</h2>
        <div className="mosaic">
          {v.gallery.map((g, i) => <div key={i} className={`mosaic__i mosaic__i--${i}`}><img src={g} alt="" loading="lazy" /></div>)}
        </div>
      </section>

      <section className="sec">
        <Reveal className="h3x sub">The other houses in the grove</Reveal>
        <div className="grid2">
          {others.map((o) => <VillaCard key={o.slug} v={o} cta="View details" />)}
        </div>
      </section>

      <Upcoming />
      <CtaBanner />
    </>
  );
}
