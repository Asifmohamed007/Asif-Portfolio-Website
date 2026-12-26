import Img from './Img.jsx';
import Icon from './Icon.jsx';
import { SocialRow } from './SocialLinks.jsx';
import { logos, navItems, person } from '../data/site.js';

const NBSP = '\u00A0';
const AOS = { 'data-aos': 'fade-up', 'data-aos-duration': '500', 'data-aos-once': 'true' };

export default function Footer({ base = '' }) {
  const year = new Date().getFullYear();
  return (
    <footer className="rn-footer-area section-separator site-footer">
      <div className="container">
        <div className="footer-grid" {...AOS}>
          <div className="footer-col footer-brand">
            <a href={`${base}#home`} className="footer-logo" aria-label="Back to the top of the portfolio">
              <span className="avatar-ring avatar-ring--sm"><Img image={logos.large} alt="Asif Mohamed Mohideen" /></span>
              <span>
                <strong>{person.name}</strong>
                <small>{person.role}</small>
              </span>
            </a>
            <p className="footer-text">Websites, web apps and dashboards, designed and built in {person.location}.</p>
            <div className="footer-social"><SocialRow /></div>
          </div>

          <nav className="footer-col" aria-label="Footer">
            <h3 className="footer-heading">Quick links</h3>
            <ul className="footer-links">
              {navItems.map((n) => (
                <li key={n.id}><a href={`${base}#${n.id}`}>{n.label === 'blog' ? 'Projects' : n.label}</a></li>
              ))}
            </ul>
          </nav>

          <div className="footer-col">
            <h3 className="footer-heading">Get in touch</h3>
            <ul className="footer-links footer-contact">
              <li><a href={`mailto:${person.email}`}><i className="fas fa-envelope" aria-hidden="true"></i>{`${NBSP} ${person.email}`}</a></li>
              <li><a href={`tel:${person.phone}`}><i className="fas fa-phone-alt" aria-hidden="true"></i>{`${NBSP} ${person.phoneDisplay}`}</a></li>
              <li><span><Icon name="map-pin" className="feather footer-feather" />{`${NBSP}${person.location}`}</span></li>
              <li><a href={person.resume} download="Asif-Mohamed-Mohideen-Resume.pdf"><i className="fas fa-download" aria-hidden="true"></i>{`${NBSP} Download resume`}</a></li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© {year} {person.name}. All rights reserved.</p>
          <a href={`${base}#home`} className="footer-top">Back to top <Icon name="arrow-up" /></a>
        </div>
      </div>
    </footer>
  );
}
