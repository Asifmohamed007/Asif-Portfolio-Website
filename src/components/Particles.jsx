import { useEffect } from 'react';

// Slow, steady drift with a gentle twinkle (speed 1.4, was 6).
const CONFIG = {
  particles: {
    number: { value: 36, density: { enable: true, value_area: 800 } },
    color: { value: ['#ffffff'] },
    shape: { type: 'circle', stroke: { width: 0, color: '#000000' }, polygon: { nb_sides: 4 }, image: { src: 'img/github.svg', width: 100, height: 100 } },
    opacity: { value: 0.7, random: true, anim: { enable: true, speed: 0.4, opacity_min: 0.15, sync: false } },
    size: { value: 4, random: true, anim: { enable: false, speed: 40, size_min: 0.1, sync: false } },
    line_linked: { enable: false, distance: 150, color: '#ffffff', opacity: 0.4, width: 1 },
    move: { enable: true, speed: 1.4, direction: 'none', random: true, straight: false, out_mode: 'out', attract: { enable: false, rotateX: 600, rotateY: 1200 } },
  },
  interactivity: {
    detect_on: 'canvas',
    events: { onhover: { enable: true, mode: 'repulse' }, onclick: { enable: true, mode: 'push' }, resize: true },
    modes: {
      grab: { distance: 400, line_linked: { opacity: 1 } },
      bubble: { distance: 800, size: 40, duration: 2, opacity: 8, speed: 3 },
      repulse: { distance: 120, duration: 1.2 },
      push: { particles_nb: 4 },
      remove: { particles_nb: 2 },
    },
  },
  retina_detect: false,
};

let loading;
function loadScript(src) {
  loading ||= new Promise((resolve, reject) => {
    const s = document.createElement('script');
    s.src = src;
    s.async = true;
    s.onload = resolve;
    s.onerror = reject;
    document.head.appendChild(s);
  });
  return loading;
}

/** Pause the animation (it stops after the current frame) or start it again. */
function setRunning(run) {
  const p = window.pJSDom && window.pJSDom[0] && window.pJSDom[0].pJS;
  if (!p || p.particles.move.enable === run) return;
  p.particles.move.enable = run;
  if (run) p.fn.vendors.draw();
}

/**
 * The floating dots in the hero. particles.js (24 KB) is only downloaded after the
 * page has finished loading, so it never delays the first paint. The animation only
 * runs while the hero is on screen and the tab is visible, so scrolling the rest of
 * the page stays smooth.
 */
export default function Particles() {
  useEffect(() => {
    let cancelled = false;
    let heroVisible = true;
    let io;
    const update = () => setRunning(heroVisible && !document.hidden);
    const start = () => {
      const idle = window.requestIdleCallback || ((cb) => setTimeout(cb, 1));
      idle(() => {
        loadScript('/vendor/particles.min.js')
          .then(() => {
            if (cancelled) return;
            window.particlesJS('particles-js', CONFIG);
            const hero = document.getElementById('home');
            if (hero && 'IntersectionObserver' in window) {
              io = new IntersectionObserver(([e]) => { heroVisible = e.isIntersecting; update(); });
              io.observe(hero);
            }
            document.addEventListener('visibilitychange', update);
          })
          .catch(() => {});
      });
    };
    if (document.readyState === 'complete') start();
    else window.addEventListener('load', start, { once: true });
    return () => {
      cancelled = true;
      if (io) io.disconnect();
      document.removeEventListener('visibilitychange', update);
      window.removeEventListener('load', start);
      (window.pJSDom || []).splice(0).forEach((p) => p.pJS.fn.vendors.destroypJS());
    };
  }, []);

  return <div id="particles-js"></div>;
}
