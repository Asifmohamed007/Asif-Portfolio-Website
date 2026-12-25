import { useEffect, useRef } from 'react';

// Things that should make the ring grow when hovered.
const INTERACTIVE = 'a, button, [role="button"], [data-bs-toggle], .rn-blog, label, select';

/**
 * Custom cursor for mouse users: a pink dot that follows the pointer exactly and a
 * soft ring that trails behind it and grows over links and buttons.
 * Not used on touch devices, or when the visitor asks their device for less motion.
 */
export default function Cursor() {
  const dot = useRef(null);
  const ring = useRef(null);

  useEffect(() => {
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!finePointer || reduceMotion) return;

    const root = document.documentElement;
    root.classList.add('has-custom-cursor');
    let x = -100, y = -100, rx = -100, ry = -100, frame = 0, shown = false;

    const loop = () => {
      rx += (x - rx) * 0.18;
      ry += (y - ry) * 0.18;
      ring.current.style.transform = `translate3d(${rx}px, ${ry}px, 0)`;
      frame = Math.abs(x - rx) + Math.abs(y - ry) > 0.1 ? requestAnimationFrame(loop) : 0;
    };
    const onMove = (e) => {
      x = e.clientX; y = e.clientY;
      dot.current.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      if (!shown) { shown = true; rx = x; ry = y; root.classList.add('cursor-visible'); }
      if (!frame) frame = requestAnimationFrame(loop);
    };
    const onOver = (e) => {
      const t = e.target;
      root.classList.toggle('cursor-text', !!t.closest('input, textarea, [contenteditable="true"]'));
      root.classList.toggle('cursor-hover', !!t.closest(INTERACTIVE));
    };
    const onDown = () => root.classList.add('cursor-down');
    const onUp = () => root.classList.remove('cursor-down');
    const onLeave = () => { shown = false; root.classList.remove('cursor-visible'); };

    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseover', onOver, { passive: true });
    window.addEventListener('mousedown', onDown);
    window.addEventListener('mouseup', onUp);
    document.documentElement.addEventListener('mouseleave', onLeave);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseover', onOver);
      window.removeEventListener('mousedown', onDown);
      window.removeEventListener('mouseup', onUp);
      document.documentElement.removeEventListener('mouseleave', onLeave);
      root.classList.remove('has-custom-cursor', 'cursor-visible', 'cursor-hover', 'cursor-text', 'cursor-down');
    };
  }, []);

  return (
    <>
      <div className="cursor-ring" ref={ring} aria-hidden="true" />
      <div className="cursor-dot" ref={dot} aria-hidden="true" />
    </>
  );
}
