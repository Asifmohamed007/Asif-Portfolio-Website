import { useEffect, useRef } from 'react';
import { stack } from '../data/stack.js';

/** Slowly moving strip of the tools Asif works with. Pauses when off screen. */
export default function TechStrip() {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || !('IntersectionObserver' in window)) return;
    const io = new IntersectionObserver(([e]) => el.classList.toggle('is-paused', !e.isIntersecting));
    io.observe(el);
    return () => io.disconnect();
  }, []);
  const row = (hidden) => (
    <ul className="tech-strip-row" aria-hidden={hidden || undefined}>
      {stack.map((t) => <li key={t}>{t}</li>)}
    </ul>
  );
  return (
    <div className="tech-strip" ref={ref} aria-label="Tools I work with">
      <div className="tech-strip-track">{row(false)}{row(true)}</div>
    </div>
  );
}
