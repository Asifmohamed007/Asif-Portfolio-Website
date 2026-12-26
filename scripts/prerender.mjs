/**
 * Runs after `vite build`:
 *  1. renders the React app to HTML so the page content is in index.html
 *     (search engines, link previews and slow phones see everything immediately),
 *  2. removes CSS rules the page never uses (the template stylesheet is ~700 KB),
 *  3. renames the CSS file by its new content hash so browser caching stays safe.
 */
import { readFileSync, writeFileSync, rmSync, renameSync, readdirSync, mkdirSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { join } from 'node:path';
import { PurgeCSS } from 'purgecss';

const root = new URL('..', import.meta.url).pathname;
const dist = join(root, 'dist');
const { render, caseStudies } = await import(join(root, 'dist-server/entry-server.js'));
const SITE = 'https://asifmohamed-portfolio.netlify.app';

const template = readFileSync(join(dist, 'index.html'), 'utf8');
if (!template.includes('<!--app-html-->')) throw new Error('index.html is missing <!--app-html-->');
let html = template.replace('<!--app-html-->', render());

// ---- case-study pages: same shell, their own title, description, canonical and structured data
const esc = (t) => t.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const casePages = caseStudies.map((cs) => {
  const url = `${SITE}/work/${cs.slug}/`;
  const ld = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Article',
        '@id': `${url}#article`,
        headline: `${cs.title}: ${cs.headline}`,
        description: cs.seoDescription,
        url,
        image: `${SITE}${cs.hero.src}`,
        inLanguage: 'en',
        author: { '@type': 'Person', '@id': `${SITE}/#person`, name: 'Asif Mohamed Mohideen', url: `${SITE}/` },
        publisher: { '@id': `${SITE}/#person` },
        mainEntityOfPage: url,
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE}/` },
          { '@type': 'ListItem', position: 2, name: 'Projects', item: `${SITE}/#blog` },
          { '@type': 'ListItem', position: 3, name: cs.title, item: url },
        ],
      },
    ],
  };
  let page = template
    .replace(/<title>[^<]*<\/title>/, `<title>${esc(cs.seoTitle)}</title>`)
    .replace(/(<meta (?:name|property)="(?:description|og:description|twitter:description)" content=")[^"]*"/g, `$1${esc(cs.seoDescription)}"`)
    .replace(/(<meta (?:property|name)="(?:og:title|twitter:title)" content=")[^"]*"/g, `$1${esc(cs.seoTitle)}"`)
    .replace(/(<meta property="og:url" content=")[^"]*"/, `$1${url}"`)
    .replace('<meta property="og:type" content="profile">', '<meta property="og:type" content="article">')
    .replace(/<meta property="profile:[^>]*>\s*/g, '')
    .replace(/<link rel="canonical" href="[^"]*">/, `<link rel="canonical" href="${url}">`)
    .replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>/, `<script type="application/ld+json">${JSON.stringify(ld)}</script>`)
    .replace('<div id="root"><!--app-html--></div>', `<div id="root" data-page="${cs.slug}">${render(cs.slug)}</div>`)
    .replace(/ data-spy="scroll"[^>]*data-offset="150"/, '');
  return { slug: cs.slug, html: page };
});

// ---- purge unused CSS --------------------------------------------------------
const assets = join(dist, 'assets');
const cssFile = readdirSync(assets).find((f) => f.endsWith('.css'));
const jsFiles = readdirSync(assets).filter((f) => f.endsWith('.js')).map((f) => join(assets, f));
const before = readFileSync(join(assets, cssFile), 'utf8');
const [purged] = await new PurgeCSS().purge({
  content: [{ raw: html, extension: 'html' }, ...casePages.map((c) => ({ raw: c.html, extension: 'html' })), ...jsFiles],
  css: [{ raw: before }],
  // Classes added at runtime by Bootstrap (modal/tab), AOS, the menu, the headline
  // animation and the skill-bar reveal. They are not in the static HTML.
  safelist: {
    standard: ['show', 'fade', 'active', 'current', 'menu-open', 'animated', 'fadeInLeft', 'is-visible', 'is-hidden',
      'modal-open', 'modal-backdrop', 'modal-static', 'collapsing', 'selected', 'waiting', 'particles-js-canvas-el'],
    greedy: [/^modal/, /aos/, /^fadeIn/],
  },
  keyframes: true,
  // Keep every @font-face: the template uses fonts through CSS variables, which
  // PurgeCSS can't trace. Unused faces cost nothing (browsers only fetch used fonts).
  fontFace: false,
  variables: false,
});
const cssHash = createHash('sha256').update(purged.css).digest('base64url').slice(0, 8);
const newCss = `index-${cssHash}.css`;
writeFileSync(join(assets, cssFile), purged.css);
renameSync(join(assets, cssFile), join(assets, newCss));
html = html.replaceAll(`/assets/${cssFile}`, `/assets/${newCss}`);
for (const c of casePages) c.html = c.html.replaceAll(`/assets/${cssFile}`, `/assets/${newCss}`);

// ---- preload the fonts needed for the first paint (hero name + body text) so the
// hero doesn't change height when fonts arrive (keeps Cumulative Layout Shift ~0)
const PRELOAD = ['montserrat-latin-700-normal', 'poppins-latin-400-normal'];
const preloads = readdirSync(assets)
  .filter((f) => f.endsWith('.woff2') && PRELOAD.some((p) => f.startsWith(p)))
  .map((f) => `<link rel="preload" href="/assets/${f}" as="font" type="font/woff2" crossorigin>`)
  .join('\n  ');
html = html.replace('<link rel="icon"', `${preloads}\n  <link rel="icon"`);

writeFileSync(join(dist, 'index.html'), html);
for (const c of casePages) {
  mkdirSync(join(dist, 'work', c.slug), { recursive: true });
  writeFileSync(join(dist, 'work', c.slug, 'index.html'), c.html.replace('<link rel="icon"', `${preloads}\n  <link rel="icon"`));
  console.log(`prerendered work/${c.slug}/index.html`);
}
rmSync(join(root, 'dist-server'), { recursive: true, force: true });
console.log(`prerendered index.html (${(html.length / 1024).toFixed(0)} KB)`);
console.log(`CSS ${(before.length / 1024).toFixed(0)} KB -> ${(purged.css.length / 1024).toFixed(0)} KB (${newCss})`);
