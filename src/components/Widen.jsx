import { useRef } from 'react';
import { useGsap, gsap } from '../lib/motion.js';

// Image that starts inset and widens to the full container as it scrolls in.
export default function Widen({ src, alt, video, className = '' }) {
  const ref = useRef(null);
  useGsap(ref, (el) => {
    gsap.fromTo(el, { clipPath: 'inset(0% 18% 0% 18%)' }, {
      clipPath: 'inset(0% 0% 0% 0%)', ease: 'none',
      scrollTrigger: { trigger: el, start: 'top 95%', end: 'top 25%', scrub: true },
    });
  });
  return (
    <div ref={ref} className={`widen ${className}`}>
      {video
        ? <video src={video} muted playsInline autoPlay loop aria-label={alt} />
        : <img src={src} alt={alt} loading="lazy" />}
    </div>
  );
}
