import { image } from './images.js';

export const SITE_URL = 'https://asifmohamed-portfolio.netlify.app';

export const person = {
  name: 'Asif Mohamed Mohideen',
  heroFirstName: 'ASIF MOHAMED',
  heroLastName: 'MOHIDEEN',
  // Shown under the English name. After changing it, run `npm run icons` to rebuild the Arabic font.
  nameArabic: 'آصف محمد محي الدين',
  role: 'Web Developer & Data Analyst',
  email: 'asifmohamed.r@gmail.com',
  phone: '+97430467269',
  phoneDisplay: '+974 30467269',
  location: 'Doha, Qatar',
  resume: '/resume/Asif-Mohamed-Mohideen-Resume.pdf',
};

export const social = {
  linkedin: 'https://www.linkedin.com/in/asif-mohamed-r',
  instagram: 'https://www.instagram.com/___.a.s.i.f.___?igsh=MXZvY2Q4NTdyd2NyZw==',
  github: 'https://github.com/Asifmohamed007',
  whatsapp: 'https://wa.me/97430467269',
};

// Words that rotate after "I am a" in the hero.
export const headlineWords = ['Web Developer.', 'Data Analyst.', 'UI Designer.'];

// One-page navigation. `id` must match the section id on the page.
export const navItems = [
  { id: 'home', label: 'Home', icon: 'home' },
  { id: 'features', label: 'About', icon: 'briefcase' },
  { id: 'resume', label: 'Resume', icon: 'users' },
  { id: 'blog', label: 'Projects', icon: 'image' },
  { id: 'contacts', label: 'Contact', icon: 'message-circle' },
];

export const logos = {
  large: image('logo/logo-large.webp'),
  small: image('logo/logo-small.webp'),
};

export const contactImage = image('contact/contact.webp');
