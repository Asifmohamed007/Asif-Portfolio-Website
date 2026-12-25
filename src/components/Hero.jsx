import AnimatedHeadline from './AnimatedHeadline.jsx';
import Particles from './Particles.jsx';
import { headlineWords, person } from '../data/site.js';

// Short facts under the headline (all from the resume).
const FACTS = ['Nearly 2 years of experience', '4 live company websites', 'Doha, Qatar'];

export default function Hero() {
  return (
    <section
      id="home"
      className="slider-style-6 web-developer height--100 rn-section-gap align-items-center with-particles bg_image bg_image--14"
      data-black-overlay="5"
    >
      <Particles />
      <div className="wrapper">
        <div className="container">
          <div className="row">
            <div className="banner-inner text-center">
              <span className="hero-kicker">Hello, I&apos;m</span>
              {/* The page's single <h1>; the "h3" class keeps the template's heading styles. */}
              <h1 className="h3 fs--100 hero-name">
                {person.heroFirstName} <span className="hero-name-accent">{person.heroLastName}</span>
              </h1>
              <p className="hero-name-ar" lang="ar" dir="rtl">{person.nameArabic}</p>
              <AnimatedHeadline words={headlineWords} />
              <ul className="hero-facts">
                {FACTS.map((f) => <li key={f}>{f}</li>)}
              </ul>
              <div className="button-area hero-buttons">
                <a className="rn-btn shadow-none" href="#blog"><span>VIEW PROJECTS</span></a>
                <a className="rn-btn shadow-none" href="#contacts"><span>CONTACT ME</span></a>
              </div>
            </div>
          </div>
        </div>
      </div>
      <a className="hero-scroll" href="#features" aria-label="Scroll to About Me"><span></span></a>
    </section>
  );
}
