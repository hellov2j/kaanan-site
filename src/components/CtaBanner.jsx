import { Link } from 'react-router-dom';
import { site } from '../content/site.js';

export default function CtaBanner({ dark = false }) {
  const c = site.cta;
  const banner = (
    <section className="cta">
      <img src="/assets/rec/cta-banner.webp" alt="" loading="lazy" />
      <div className="cta__copy">
        <h2>{c.title}</h2>
        <p>{c.body}</p>
        <Link className="btn btn--glass" to="/contact">{c.button}</Link>
      </div>
    </section>
  );
  // On a dark (dusk) stretch of page, sit the banner in a dusk band instead of a pale gap.
  return dark ? <div className="cta-band">{banner}</div> : banner;
}
