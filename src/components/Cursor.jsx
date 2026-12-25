import { useEffect, useRef } from 'react';

// Things that make the ring grow when hovered.
const INTERACTIVE = 'a, button, [role="button"], [data-bs-toggle], label, select';
// Things that show the filled "VIEW" ring.
const VIEWABLE = '.rn-blog';

/**
 * Custom cursor for mouse users:
 *  - a soft pink spotlight that drifts behind the pointer and lights up the background,
 *  - a small glowing dot that follows the pointer exactly,
 *  - a ring that trails behind, grows over links/buttons and shows "VIEW" over project cards.
 * Not used on touch devices, or when the visitor asks their device for less motion.
 */
export default function Cursor() {
  const dot = useRef(null);
  const ring = useRef(null);
  const glow = useRef(null);

  useEffect(() => {
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!finePointer || reduceMotion) return;

    const root = document.documentElement;
    root.classList.add('has-custom-cursor');
    let x = -500, y = -500, rx = x, ry = y, gx = x, gy = y, frame = 0, shown = false;

    const loop = () => {
      rx += (x - rx) * 0.2;
      ry += (y - ry) * 0.2;
      gx += (x - gx) * 0.08;
      gy += (y - gy) * 0.08;
      ring.current.style.transform = `translate3d(${rx}px, ${ry}px, 0)`;
      glow.current.style.transform = `translate3d(${gx}px, ${gy}px, 0)`;
      const moving = Math.abs(x - rx) + Math.abs(y - ry) + Math.abs(x - gx) + Math.abs(y - gy) > 0.2;
      frame = moving ? requestAnimationFrame(loop) : 0;
    };
    const onMove = (e) => {
      x = e.clientX; y = e.clientY;
      dot.current.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      if (!shown) { shown = true; rx = gx = x; ry = gy = y; root.classList.add('cursor-visible'); }
      if (!frame) frame = requestAnimationFrame(loop);
    };
    const onOver = (e) => {
      const t = e.target;
      root.classList.toggle('cursor-text', !!t.closest('input, textarea, [contenteditable="true"]'));
      const view = !!t.closest(VIEWABLE);
      root.classList.toggle('cursor-view', view);
      root.classList.toggle('cursor-hover', !view && !!t.closest(INTERACTIVE));
    };
    const onDown = () => root.classList.add('cursor-down');
    const onUp = () => root.classList.remove('cursor-down');
    const onLeave = () => { shown = false; root.classList.remove('cursor-visible'); };
    // A pop-up opening or closing moves the content under the pointer: reset the hover state.
    const onModal = () => root.classList.remove('cursor-view', 'cursor-hover', 'cursor-down');

    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseover', onOver, { passive: true });
    window.addEventListener('mousedown', onDown);
    window.addEventListener('mouseup', onUp);
    root.addEventListener('mouseleave', onLeave);
    document.addEventListener('show.bs.modal', onModal);
    document.addEventListener('hidden.bs.modal', onModal);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseover', onOver);
      window.removeEventListener('mousedown', onDown);
      window.removeEventListener('mouseup', onUp);
      root.removeEventListener('mouseleave', onLeave);
      document.removeEventListener('show.bs.modal', onModal);
      document.removeEventListener('hidden.bs.modal', onModal);
      root.classList.remove('has-custom-cursor', 'cursor-visible', 'cursor-hover', 'cursor-view', 'cursor-text', 'cursor-down');
    };
  }, []);

  return (
    <>
      <div className="cursor-glow" ref={glow} aria-hidden="true" />
      <div className="cursor-ring" ref={ring} aria-hidden="true"><span>VIEW</span></div>
      <div className="cursor-dot" ref={dot} aria-hidden="true" />
    </>
  );
}
