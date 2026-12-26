/**
 * Lightweight replacement for the AOS library's scroll animations.
 * Every element with data-aos="fade-up" (etc.) gets the class "aos-animate" once, the first
 * time it scrolls into view, and is then never touched again. AOS's own CSS (still loaded)
 * provides the exact same fade, duration and delay as before.
 * Elements in a Resume tab that opens later animate as soon as the tab is shown.
 */
export function startScrollReveal() {
  const body = document.body;
  // Same defaults AOS.init() used to set.
  body.setAttribute('data-aos-easing', 'ease');
  body.setAttribute('data-aos-duration', '400');
  body.setAttribute('data-aos-delay', '0');

  const items = [...document.querySelectorAll('[data-aos]')];
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduceMotion || !('IntersectionObserver' in window)) {
    items.forEach((el) => el.classList.add('aos-init', 'aos-animate'));
    return;
  }
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) {
      if (!e.isIntersecting) continue;
      e.target.classList.add('aos-animate');
      io.unobserve(e.target);
    }
  }, { rootMargin: '0px 0px -60px 0px' });
  items.forEach((el) => { el.classList.add('aos-init'); io.observe(el); });
}
