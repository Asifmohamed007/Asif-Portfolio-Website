import { image } from './images.js';

// Case-study pages (/work/<slug>/). Facts only: no invented numbers, no company data.
export const caseStudies = [
  {
    slug: 'route-manager',
    kicker: 'Case study · Web app',
    title: 'Route Manager',
    headline: 'Replacing printed delivery route sheets with a live dashboard and a phone app',
    summary:
      'Delivery drivers worked from printed route sheets every day. I designed and built a web app that gives the office a live dashboard and gives each driver an installable phone app for the day\'s route.',
    seoTitle: 'Route Manager case study | Asif Mohamed Mohideen',
    seoDescription:
      'How Asif Mohamed Mohideen designed and built Route Manager, a Next.js and Supabase web app that replaces printed delivery route sheets with an admin dashboard and an offline driver app.',
    facts: [
      { label: 'My role', value: 'Design and development' },
      { label: 'Year', value: '2026' },
      { label: 'Type', value: 'Web app with an installable phone app' },
      { label: 'Built with', value: 'Next.js, React, TypeScript, Supabase, Netlify' },
    ],
    hero: { ...image('projects/route-manager.webp'), alt: 'Route Manager admin dashboard and driver app, shown with sample data' },
    heroNote: 'Shown with sample data. The live app holds company data, so it is not linked here.',
    sections: [
      {
        icon: 'alert-circle',
        title: 'The problem',
        paragraphs: [
          'Each day\'s delivery plan was kept in Google Sheets and printed as a route sheet for each driver line.',
          'Paper cannot change once it is printed. The office could not see progress during the day, and results had to be typed back in by hand afterwards.',
        ],
      },
      {
        icon: 'tool',
        title: 'What I built',
        cards: [
          { icon: 'layout', title: 'Admin dashboard', text: 'Prepares each day\'s routes from the supply plan, shows live progress for every driver and exports to Excel and Google Sheets.' },
          { icon: 'smartphone', title: 'Driver app', text: 'An app the driver installs on an Android phone straight from the browser. It shows the day\'s route and works offline.' },
          { icon: 'calendar', title: 'Expiry-date control', text: 'Keeps track of product expiry dates on each route, so they are checked as part of the job instead of on paper.' },
        ],
      },
      {
        icon: 'layers',
        title: 'Key decisions',
        list: [
          '**An installable web app instead of an app-store app.** Drivers add it to their phone from the browser, and every update reaches them without a store release.',
          '**Offline first.** The driver app keeps working with a weak signal on the road.',
          '**Supabase for the database and sign-in,** with the app hosted on Netlify, so there is no server to maintain.',
          '**Starts from the Google Sheets plan the team already uses,** so the office keeps its way of working.',
        ],
      },
      {
        icon: 'check-circle',
        title: 'Where it stands',
        list: [
          'Live on Netlify with its own Supabase database.',
          'Built to replace the daily printed route sheets with a route on each driver\'s phone and a live view for the office.',
        ],
      },
    ],
    projectLink: null,
  },
  {
    slug: 'freshqa',
    kicker: 'Case study · Website migration and SEO',
    title: 'Freshqa',
    headline: 'Moving a live bilingual online shop to new hosting, then growing it on Google',
    summary:
      'Freshqa is a fresh food company in Qatar with an English and Arabic online shop. I moved the website to new hosting without breaking orders, payments or company email, and I now maintain it and work on its SEO.',
    seoTitle: 'Freshqa website migration and SEO case study | Asif Mohamed Mohideen',
    seoDescription:
      'How Asif Mohamed Mohideen moved the Freshqa WordPress and WooCommerce shop to new hosting, moved its DNS to Cloudflare, kept checkout and payments working, and set up its SEO.',
    facts: [
      { label: 'My role', value: 'Hosting migration, domain transfer, maintenance and SEO' },
      { label: 'Timeline', value: 'Mar 2026 - Present' },
      { label: 'Platform', value: 'WordPress, Elementor Pro, WooCommerce' },
      { label: 'Tools', value: 'Hostinger, Cloudflare, Search Console, Rank Math' },
    ],
    hero: { ...image('projects/freshqa-home.webp'), alt: 'Freshqa website home page' },
    heroNote: null,
    sections: [
      {
        icon: 'alert-circle',
        title: 'The challenge',
        paragraphs: [
          'The shop needed to move from its old hosting to a new plan. It takes real orders and online card payments, so checkout, payments, company email and the English and Arabic pages all had to keep working through the move.',
          'Before planning anything, I checked where the domain was really controlled. The domain was registered with one provider, but its DNS was still running on nameservers left over from an old website builder. Changing settings in the obvious place would have done nothing.',
        ],
      },
      {
        icon: 'tool',
        title: 'How I did it',
        steps: [
          { title: 'Mapped the setup', text: 'Traced where the domain, DNS, email and payments were actually managed, using nslookup and the registrar\'s records.' },
          { title: 'Rebuilt the site on the new hosting', text: 'Moved the WordPress files and database, tested a local copy first, updated every stored URL with a search-and-replace, and fixed the settings that forced an HTTPS redirect before SSL was ready.' },
          { title: 'Moved DNS to Cloudflare', text: 'Coordinated the nameserver change with the domain registrar, then installed SSL.' },
          { title: 'Tested what earns money', text: 'Checked checkout, online payments and company email end to end after the move, and again after making freshqa.qa the single primary domain.' },
          { title: 'Kept it fast and secure', text: 'Set up page caching, image compression and a security plugin.' },
        ],
      },
      {
        icon: 'search',
        title: 'SEO work, ongoing',
        list: [
          'Set up Google Search Console and Rank Math for on-page SEO.',
          'Added LocalBusiness and Organization structured data for the brand and its branches, validated with Google\'s tools.',
          'Added a branch map to the site footer, built with free map tiles, with directions buttons for each branch.',
          'Next: better indexing for the Arabic pages.',
        ],
      },
      {
        icon: 'check-circle',
        title: 'Results',
        list: [
          'The shop runs on the new hosting with SSL, working checkout, online payments and company email.',
          'DNS is managed in one place, Cloudflare, instead of an old builder\'s nameservers.',
          'freshqa.qa is the single primary domain for the shop.',
        ],
      },
      {
        icon: 'book-open',
        title: 'What I learned',
        list: [
          'Find out where DNS is really controlled before planning a move. It is not always where the domain was bought.',
          'An HTTPS redirect that fires before SSL is ready usually comes from the site address settings in wp-config.php.',
          'After any change, test the paths that earn money first: checkout, payments and email.',
        ],
      },
    ],
    projectLink: 'https://freshqa.qa/',
  },
];

export const caseStudyBySlug = Object.fromEntries(caseStudies.map((c) => [c.slug, c]));
