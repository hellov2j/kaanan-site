import { useEffect, useRef } from 'react';
import { reducedMotion } from '../lib/motion.js';

// Line-art clips ship as VP9-alpha WebM (Chrome/Firefox) and ProRes-alpha MOV (Safari).
// Plays once when scrolled into view; reduced motion shows the finished drawing.
export default function AlphaVideo({ webm, mov, className = '', loop = false }) {
  const ref = useRef(null);
  useEffect(() => {
    const v = ref.current;
    if (reducedMotion()) {
      v.addEventListener('loadedmetadata', () => { v.currentTime = v.duration - 0.05; }, { once: true });
      return;
    }
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { v.play().catch(() => {}); if (!loop) io.disconnect(); }
      else if (loop) v.pause();
    }, { threshold: 0.35 });
    io.observe(v);
    return () => io.disconnect();
  }, [loop]);
  return (
    <video ref={ref} className={className} muted playsInline preload="metadata" loop={loop} aria-hidden="true">
      {webm && <source src={webm} type="video/webm" />}
      {mov && <source src={mov} type='video/quicktime' />}
    </video>
  );
}
