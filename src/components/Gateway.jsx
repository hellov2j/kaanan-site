import { site } from '../content/site.js';
import Reveal from './Reveal.jsx';

export default function Gateway() {
  const g = site.gateway;
  return (
    <section className="gateway">
      <div className="gateway__card">
        <div>
          <Reveal as="h2" className="h2">{g.title}</Reveal>
          <p className="body-lg muted">{g.body}</p>
        </div>
        <a className="gateway__map" href={g.mapHref} target="_blank" rel="noreferrer" aria-label="Open location in Google Maps">
          <img src={g.mapImg} alt="Map of west Hyderabad showing the Kaanan Grove site" loading="lazy" />
        </a>
      </div>
    </section>
  );
}
