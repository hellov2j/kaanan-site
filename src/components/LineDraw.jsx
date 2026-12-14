import { useRef } from 'react';
import { useGsap, gsap } from '../lib/motion.js';

// Single-line drawing of pendant lamps over a sofa; strokes draw on as it scrolls in.
const PATHS = [
  'M0 70 C120 70 200 66 250 70 C300 74 330 60 330 90 L330 240',
  'M330 240 C330 262 300 262 300 290 C300 320 360 320 360 290 C360 262 330 262 330 240',
  'M250 70 C430 70 470 64 520 70 C560 74 560 90 560 150 L560 200',
  'M560 200 C560 222 530 222 530 250 C530 280 590 280 590 250 C590 222 560 222 560 200',
  'M520 70 C640 70 700 70 730 90 L730 180 C730 200 700 200 700 228 C700 258 760 258 760 228 C760 200 730 200 730 180',
  'M180 560 L180 470 C180 430 230 430 240 470 C250 520 260 520 300 500 C360 470 600 470 660 500 C700 520 720 520 730 470 C740 430 790 430 790 470 L790 560',
  'M210 560 L210 600 M760 560 L760 600 M180 560 C300 590 680 590 790 560',
  'M240 470 C300 440 420 440 480 470 C540 440 660 440 730 470',
  'M0 600 C150 600 300 606 900 600',
];

export default function LineDraw({ className = '' }) {
  const ref = useRef(null);
  useGsap(ref, (el) => {
    const paths = el.querySelectorAll('path');
    paths.forEach((p) => { const l = p.getTotalLength(); p.style.strokeDasharray = l; p.style.strokeDashoffset = l; });
    gsap.to(paths, { strokeDashoffset: 0, ease: 'none', stagger: 0.08, scrollTrigger: { trigger: el, start: 'top 85%', end: 'bottom 55%', scrub: true } });
  });
  return (
    <svg ref={ref} className={className} viewBox="0 0 900 640" fill="none" stroke="#6f6f6a" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true">
      {PATHS.map((d, i) => <path key={i} d={d} />)}
    </svg>
  );
}
