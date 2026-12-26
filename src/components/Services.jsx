import Icon from './Icon.jsx';
import { servicesOffered } from '../data/services.js';

const AOS = { 'data-aos': 'fade-up', 'data-aos-duration': '500', 'data-aos-once': 'true' };

/** "What I can do for you": four service cards. */
export default function Services() {
  return (
    <section className="rn-section-gap section-separator services-area" id="services" aria-labelledby="services-title">
      <div className="container">
        <div className="section-title text-center" {...AOS} data-aos-delay="100">
          <span className="subtitle"><span className="sec-num">02</span>Services</span>
          <h2 className="title" id="services-title">What I Can Do for You</h2>
        </div>
        <div className="row row--25 mt--20">
          {servicesOffered.map((s, i) => (
            <div key={s.title} {...AOS} data-aos-delay={String(100 + i * 100)} className="col-xl-3 col-md-6 col-12 mt--30">
              <article className="service-card">
                <span className="service-index" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                <div className="service-icon"><Icon name={s.icon} /></div>
                <h3 className="service-title">{s.title}</h3>
                <p className="service-text">{s.description}</p>
                <ul className="service-points">
                  {s.points.map((p) => <li key={p}><Icon name="check" />{p}</li>)}
                </ul>
              </article>
            </div>
          ))}
        </div>
        <div className="services-cta" {...AOS}>
          <a className="rn-btn" href="#contacts"><span>DISCUSS A PROJECT</span><Icon name="arrow-right" /></a>
        </div>
      </div>
    </section>
  );
}
