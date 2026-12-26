import { useEffect, useRef } from 'react';

// Things that make the ring grow when hovered.
const INTERACTIVE = 'a, button, [role="button"], [data-bs-toggle], label, select';
// Things that show the filled "VIEW" ring.
const VIEWABLE = '.rn-blog';

/**
 * Custom cursor for mouse users:
 *  - a soft pink spotlight that drifts behind the pointer (hero only, hidden while scrolling),
 *  - a small dot that follows the pointer exactly,
 *  - a ring that trails behind, grows over links/buttons and shows "VIEW" over project cards.
 * Its state lives on the cursor's own element (not on <html>), and is only written when it
 * changes, so moving the mouse or scrolling never makes the browser restyle the whole page.
 * Not used on touch devices, or when the visitor asks their device for less motion.
 */
export default function Cursor() {
  const box = useRef(null);
  const dot = useRef(null);
  const ring = useRef(null);
  const glow = useRef(null);

  useEffect(() => {
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!finePointer || reduceMotion) return;

    const root = document.documentElement;
    const el = box.current;
    root.classList.add('has-custom-cursor');

    const state = {};
    const set = (name, on) => {
      if (state[name] === on) return;
      state[name] = on;
      el.classList.toggle(name, on);
    };

    let x = -500, y = -500, rx = x, ry = y, gx = x, gy = y, frame = 0;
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
      if (!state['is-visible']) { rx = gx = x; ry = gy = y; set('is-visible', true); }
      if (!frame) frame = requestAnimationFrame(loop);
    };
    const onOver = (e) => {
      const t = e.target;
      const view = !!t.closest(VIEWABLE);
      set('is-text', !!t.closest('input, textarea, [contenteditable="true"]'));
      set('is-view', view);
      set('is-hover', !view && !!t.closest(INTERACTIVE));
    };
    const onDown = () => set('is-down', true);
    const onUp = () => set('is-down', false);
    const onLeave = () => set('is-visible', false);
    // A pop-up opening or closing moves the content under the pointer: reset the hover state.
    const onModal = () => { set('is-view', false); set('is-hover', false); set('is-down', false); };
    // The soft spotlight only shows over the hero and never while scrolling.
    let scrollTimer = 0;
    const glowOn = () => set('glow-on', window.scrollY < window.innerHeight * 0.6);
    const onScroll = () => {
      set('glow-on', false);
      clearTimeout(scrollTimer);
      scrollTimer = setTimeout(glowOn, 180);
    };
    glowOn();

    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseover', onOver, { passive: true });
    window.addEventListener('mousedown', onDown);
    window.addEventListener('mouseup', onUp);
    root.addEventListener('mouseleave', onLeave);
    document.addEventListener('show.bs.modal', onModal);
    document.addEventListener('hidden.bs.modal', onModal);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      clearTimeout(scrollTimer);
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseover', onOver);
      window.removeEventListener('mousedown', onDown);
      window.removeEventListener('mouseup', onUp);
      root.removeEventListener('mouseleave', onLeave);
      document.removeEventListener('show.bs.modal', onModal);
      document.removeEventListener('hidden.bs.modal', onModal);
      window.removeEventListener('scroll', onScroll);
      root.classList.remove('has-custom-cursor');
    };
  }, []);

  return (
    <div className="cursor" ref={box} aria-hidden="true">
      <div className="cursor-glow" ref={glow} />
      <div className="cursor-ring" ref={ring}><span>VIEW</span></div>
      <div className="cursor-dot" ref={dot} />
    </div>
  );
}
