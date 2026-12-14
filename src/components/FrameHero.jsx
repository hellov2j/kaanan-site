import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { progressToFrame, nearestLoaded } from '../lib/frames.js';
import { createFrameRenderer } from '../lib/frameRenderer.js';
import { reducedMotion } from '../lib/motion.js';

const COUNT = 80;
const W = 1920, H = 1080;
const src = (i) => `/assets/frames/${String(i + 1).padStart(4, '0')}.webp`;

async function decode(url) {
  const blob = await (await fetch(url)).blob();
  if ('createImageBitmap' in window) return createImageBitmap(blob, { imageOrientation: 'flipY' });
  const img = new Image(); img.src = URL.createObjectURL(blob); await img.decode(); return img;
}

// 4:30 pm to 7:15 pm across the film.
function clockAt(p) {
  const m = Math.round(990 + p * 165);
  const h = Math.floor(m / 60) - 12, mm = String(m % 60).padStart(2, '0');
  return `${h}:${mm} pm`;
}

export default function FrameHero() {
  const track = useRef(null);
  const canvas = useRef(null);
  const [fallback, setFallback] = useState(false);
  const [frame, setFrame] = useState(0); // drives the <img> fallback only
  const [loaded, setLoaded] = useState(0);

  useEffect(() => {
    const still = reducedMotion();
    let renderer = null;
    if (!still) {
      try { renderer = createFrameRenderer(canvas.current, W, H, () => setFallback(true)); }
      catch { setFallback(true); }
    } else setFallback(true);

    const bitmaps = new Array(COUNT).fill(null);
    const ok = new Array(COUNT).fill(false);
    let drawn = -1, want = 0, raf = 0, alive = true;
    setLoaded(0);

    const paint = () => {
      raf = 0;
      const i = nearestLoaded(want, ok);
      if (i < 0 || i === drawn || !renderer) return;
      renderer.draw(i, bitmaps[i]);
      drawn = i;
    };
    const schedule = () => { if (!raf) raf = requestAnimationFrame(paint); };

    const onScroll = () => {
      const el = track.current; if (!el) return;
      const r = el.getBoundingClientRect();
      const dist = el.offsetHeight - window.innerHeight;
      want = progressToFrame(-r.top / dist, COUNT);
      setFrame(want);
      schedule();
    };
    const onResize = () => { renderer?.resize(); drawn = -1; schedule(); };

    // First frame first, then the rest in order (80 × ~110 KB — small enough to preload).
    (async () => {
      const order = [0, ...Array.from({ length: COUNT - 1 }, (_, k) => k + 1)];
      for (const i of order) {
        if (!alive) return;
        try { bitmaps[i] = await decode(src(i)); ok[i] = true; schedule(); }
        catch { /* missing frame: nearestLoaded covers the gap */ }
        // count attempts, not successes: one missing frame must not pin the clock on "Loading"
        if (alive) setLoaded((n) => n + 1);
      }
    })();

    if (!still) {
      window.addEventListener('scroll', onScroll, { passive: true });
      window.addEventListener('resize', onResize);
      onScroll();
    }
    return () => {
      alive = false;
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
      renderer?.dispose();
      bitmaps.forEach((b) => b?.close?.());
    };
  }, []);

  const still = typeof window !== 'undefined' && reducedMotion();
  return (
    <section ref={track} className={`hero ${still ? 'hero--still' : ''}`} aria-label="A Kaanan villa from late afternoon to dusk">
      <div className="hero__stage">
        {fallback ? (
          <img className="hero__img" src={src(still ? COUNT - 1 : frame)} alt="Kaanan villa facade with hanging gardens, lit at dusk" />
        ) : (
          <canvas ref={canvas} className="hero__canvas" aria-hidden="true" />
        )}
        <div className="hero__intro">
          <h1 className="hero__title">Kaanan Grove</h1>
          <p className="hero__line">Twenty-two courtyard villas in a planted grove, west Hyderabad. Scroll, and the afternoon turns to dusk.</p>
          <Link className="btn btn--sun" to="/contact">Book a site walk</Link>
        </div>
        <div className="clock" aria-hidden="true">
          <span>4:30 pm</span>
          <span className="clock__bar"><span style={{ transform: `scaleX(${frame / (COUNT - 1)})` }} /></span>
          <span>7:15 pm</span>
          <span className="clock__now">
            {loaded < COUNT && !still ? `Loading ${Math.round((loaded / COUNT) * 100)}%` : clockAt(still ? 1 : frame / (COUNT - 1))}
          </span>
        </div>
      </div>
    </section>
  );
}
