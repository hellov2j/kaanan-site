import { useRef } from 'react';
import { useGsap, gsap } from '../lib/motion.js';

// Splits text into letters that sharpen from blur as the heading scrolls in
// (mode "blur"), or ink from pale grey to black (mode "ink"). Text stays real.
export default function Reveal({ as: Tag = 'h2', children, mode = 'blur', className = '', ...rest }) {
  const ref = useRef(null);
  const text = String(children);
  useGsap(ref, (el) => {
    const chars = el.querySelectorAll('.ch');
    const from = mode === 'ink' ? { opacity: 0.12 } : { opacity: 0, filter: 'blur(10px)' };
    // Already on screen at load (a page title): play once on a timer, never leave it
    // half-blurred until the visitor scrolls.
    // Page position, not viewport position: on a route change the old scroll offset is
    // still applied when this runs.
    if (el.getBoundingClientRect().top + window.scrollY < window.innerHeight * 0.85) {
      gsap.fromTo(chars, from, { opacity: 1, filter: 'blur(0px)', duration: 0.9, stagger: 0.025, ease: 'power2.out', delay: 0.15 });
      return;
    }
    gsap.fromTo(chars, from, {
      opacity: 1, filter: 'blur(0px)', ease: 'none', stagger: 0.04,
      scrollTrigger: { trigger: el, start: 'top 88%', end: mode === 'ink' ? 'bottom 45%' : 'top 45%', scrub: true },
    });
  }, [text, mode]);

  return (
    <Tag ref={ref} className={className} aria-label={text} {...rest}>
      {text.split(' ').map((w, wi) => (
        <span key={wi}>
          <span className="wd" aria-hidden="true">
            {[...w].map((c, ci) => <span key={ci} className="ch">{c}</span>)}
          </span>{' '}
        </span>
      ))}
    </Tag>
  );
}
