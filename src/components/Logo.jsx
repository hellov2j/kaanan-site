// Kaanan wordmark: a leaf-in-arch mark plus tracked lettering. Pure SVG/text, no image file.
export default function Logo({ className = '', light = false }) {
  return (
    <span className={`logo ${light ? 'logo--light' : ''} ${className}`}>
      <svg viewBox="0 0 32 40" width="22" height="28" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
        <path d="M3 39V16a13 13 0 0 1 26 0v23" />
        <path d="M16 36V18M16 26c-5-1-8-5-8-10 5 1 8 4 8 10zM16 23c4-1 7-4 7-9-4 1-7 4-7 9z" />
      </svg>
      <span className="logo__word">Kaanan</span>
    </span>
  );
}
