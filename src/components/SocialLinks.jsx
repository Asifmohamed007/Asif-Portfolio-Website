import Icon from './Icon.jsx';
import { social } from '../data/site.js';

// One list, in the usual professional order, used in the sidebar, the phone menu,
// the contact section and the footer.
export const SOCIAL_ORDER = ['linkedin', 'github', 'instagram', 'whatsapp'];
const LABELS = { linkedin: 'LinkedIn profile', github: 'GitHub profile', instagram: 'Instagram profile', whatsapp: 'Chat on WhatsApp' };

/** The icon for one network: Feather outline icons, and Font Awesome for WhatsApp. */
export function SocialIcon({ network }) {
  if (network === 'whatsapp') return <i className="fab fa-whatsapp social-fa" aria-hidden="true"></i>;
  return <Icon name={network} className={`feather feather-${network}`} />;
}

/** <li><a><icon/></a></li> items for the sidebar and the phone menu. */
export function SocialListItems() {
  return SOCIAL_ORDER.map((n) => (
    <li className={n} key={n}>
      <a href={social[n]} aria-label={LABELS[n]} target="_blank" rel="noopener">
        <SocialIcon network={n} />
      </a>
    </li>
  ));
}

/** Plain row of icon links (contact section and footer). */
export function SocialRow({ className = '' }) {
  return SOCIAL_ORDER.map((n) => (
    <a key={n} href={social[n]} aria-label={LABELS[n]} target="_blank" rel="noopener" className={className}>
      <SocialIcon network={n} />
    </a>
  ));
}
