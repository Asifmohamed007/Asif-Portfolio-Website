import './styles/index.css';
import { hydrateRoot, createRoot } from 'react-dom/client';
// Bootstrap's own tab + modal plugins (only these two, ~12 KB) so they behave exactly as before.
import 'bootstrap/js/dist/tab';
import 'bootstrap/js/dist/modal';
import { startScrollReveal } from './hooks/scrollReveal.js';
import App from './App.jsx';
import CaseStudy from './components/CaseStudy.jsx';

const root = document.getElementById('root');
// Case-study pages carry data-page="<slug>"; in `npm run dev` they can be opened as /?case=<slug>.
const slug = root.dataset.page || new URLSearchParams(location.search).get('case');
const page = slug ? <CaseStudy slug={slug} /> : <App />;
if (root.hasChildNodes()) hydrateRoot(root, page); // production: HTML was prerendered
else createRoot(root).render(page);                // `npm run dev`

startScrollReveal();
// While a project pop-up is open, keep the page behind it still.
document.addEventListener('show.bs.modal', () => { document.documentElement.style.overflow = 'hidden'; });
document.addEventListener('hidden.bs.modal', () => { document.documentElement.style.overflow = ''; });
