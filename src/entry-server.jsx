import { renderToString } from 'react-dom/server';
import App from './App.jsx';
import CaseStudy from './components/CaseStudy.jsx';
export { caseStudies } from './data/caseStudies.js';

/** Used at build time (scripts/prerender.mjs) to turn the React app into static HTML. */
export function render(slug) {
  return renderToString(slug ? <CaseStudy slug={slug} /> : <App />);
}
