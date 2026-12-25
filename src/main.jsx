import './styles/index.css';
import { hydrateRoot, createRoot } from 'react-dom/client';
// Bootstrap's own tab + modal plugins (only these two, ~12 KB) so they behave exactly as before.
import 'bootstrap/js/dist/tab';
import 'bootstrap/js/dist/modal';
import AOS from 'aos';
import App from './App.jsx';

const root = document.getElementById('root');
if (root.hasChildNodes()) hydrateRoot(root, <App />); // production: HTML was prerendered
else createRoot(root).render(<App />);                // `npm run dev`

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
AOS.init({ disable: reduceMotion });
// Cards inside a Resume tab are hidden until the tab opens; re-measure so they animate in.
document.addEventListener('shown.bs.tab', () => AOS.refresh());
// While a project pop-up is open, keep the page behind it still.
document.addEventListener('show.bs.modal', () => { document.documentElement.style.overflow = 'hidden'; });
document.addEventListener('hidden.bs.modal', () => { document.documentElement.style.overflow = ''; });
