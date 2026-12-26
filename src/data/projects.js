import { image } from './images.js';

// Project cards (the two boxes in "My Projects") and the pop-up windows they open.
// Line breaks in text become <br>, **text** becomes bold.
// `link` is optional (no link = no "View project" button). `gallery` can be empty.

export const projectCards = [
  {
    modalId: "gnc",
    aosDelay: "100",
    image: image("projects/card-own-projects.webp"),
    alt: "Recent projects",
    category: "Recent Projects",
    meta: "Take a Look",
    title: `Recent Projects

Web apps I have designed and built, including Route Manager, ZER06 Rental Cars and Physique 24.`,
  },
  {
    modalId: "work",
    aosDelay: "200",
    image: image("projects/card-company-websites.webp"),
    alt: "Company websites",
    category: "Company Websites",
    meta: "Take a Look",
    title: `Company Websites

Live websites I built or run for companies, including Freshqa, Anuj Tiles, RJM Tiles and Aravind Group.`,
  },
  {
    modalId: "coming",
    aosDelay: "300",
    image: image("projects/card-college-projects.webp"),
    alt: "Earlier projects",
    category: "Earlier Projects",
    meta: "Take a Look",
    title: `Earlier and College Projects

My final-year IoT project, a college project and front-end practice projects from my studies.`,
  },
];

export const projectModals = {
  gnc: [
    {
      date: "Dec 2026",
      title: `Route Manager
Web app for delivery routes`,
      hero: { ...image("projects/route-manager.webp"), alt: "Route Manager driver app and admin dashboard, shown with sample data", lazy: true },
      galleryInsideDetails: true,
      gallery: [],
      body: `A web app that replaces printed route sheets for delivery drivers. It has an admin dashboard and an offline mobile driver app, with live progress tracking, expiry-date control, and Excel and Google Sheets export.

The picture shows sample data.`,
      tags: ["Next.js", "React", "TypeScript", "Supabase"],
      role: "Design and development",
      caseStudy: "/work/route-manager/",
    },
    {
      date: "Oct 2026",
      title: `ZER06 Rental Cars
Car rental website for the Qatar market`,
      hero: { ...image("projects/zer06-home.webp"), alt: "ZER06 Rental Cars home page", lazy: true },
      galleryInsideDetails: true,
      gallery: [],
      body: `A car rental website for the Qatar market, with vehicle pages, online booking requests, WhatsApp inquiries and an admin panel to manage vehicles, bookings and inquiries.`,
      tags: ["Next.js", "TypeScript", "PostgreSQL", "Tailwind CSS"],
      role: "Design and development",
    },
    {
      date: "Oct 2026",
      title: `Physique 24
Fitness tracking web app`,
      hero: { ...image("projects/physique24-home.webp"), alt: "Physique 24 home page", lazy: true },
      link: "https://physique24.netlify.app",
      galleryInsideDetails: true,
      gallery: [
        { ...image("projects/physique24-week.webp"), alt: "Physique 24 weekly training sessions" },
        { ...image("projects/physique24-plan.webp"), alt: "Physique 24 24-week plan" },
      ],
      body: `A multi-user fitness web app built around a 24-week training plan, with workout logging, a 70-exercise library, nutrition tracking and progress charts.`,
      tags: ["JavaScript", "Supabase", "Chart.js"],
      role: "Design and development",
    },
  ],
  work: [
    {
      date: "Mar 2026 - Present",
      title: `Freshqa
Bilingual e-commerce website, Qatar`,
      hero: { ...image("projects/freshqa-home.webp"), alt: "Freshqa website home page", lazy: true },
      link: "https://freshqa.qa/",
      galleryInsideDetails: true,
      gallery: [],
      body: `The English and Arabic online shop of Freshqa, a fresh food company in Qatar. I moved the website to new hosting, including the domain transfer, DNS, SSL, company email and online payments, then tested checkout end to end. I now edit, add to and maintain the site, and I am working on its SEO with LocalBusiness schema, Google Search Console and on-page improvements.`,
      tags: ["WordPress", "Elementor Pro", "WooCommerce", "Cloudflare"],
      role: "Hosting migration, domain transfer, maintenance and SEO",
      caseStudy: "/work/freshqa/",
    },
    {
      date: "Sep 2024 - Sep 2025",
      title: `Anuj Tiles
Company website for a tile brand`,
      hero: { ...image("projects/anuj-tiles-1.webp"), alt: "Anuj Tiles website home page", lazy: true },
      link: "https://www.anujtiles.com/",
      galleryInsideDetails: true,
      gallery: [
        { ...image("projects/anuj-tiles-2.webp"), alt: "Anuj Tiles website page" },
        { ...image("projects/anuj-tiles-3.webp"), alt: "Anuj Tiles website page" },
      ],
      body: `The website of Anuj Tiles, the tile brand of Aravind Ceramics. I built it from scratch and handled everything from design and content to SEO: the company profile, a product catalogue, a blog, branch locations and customer inquiries, with a responsive layout and smooth scroll animations.`,
      tags: ["HTML", "CSS", "JavaScript", "Bootstrap"],
      role: "Designed and built from scratch, including content and SEO",
    },
    {
      date: "Sep 2024 - Sep 2025",
      title: `RJM Tiles
Tile company website, Tamil Nadu`,
      hero: { ...image("projects/rjm-tiles-home.webp"), alt: "RJM Tiles website home page", lazy: true },
      link: "https://www.rjmtiles.com/",
      galleryInsideDetails: true,
      gallery: [],
      body: `The website of RJM Tiles, a maker of vitrified, parking and decorative tiles in Tamil Nadu. I built it from scratch, including the design, content and SEO, with pages for the company, the product catalogue, highlights, customer reviews and contact.`,
      role: "Designed and built from scratch, including content and SEO",
      tags: ["Web design", "Content", "SEO"],
    },
    {
      date: "Sep 2024 - Sep 2025",
      title: `Aravind Group of Companies
Corporate group website`,
      hero: { ...image("projects/aravind-group-home.webp"), alt: "Aravind Group of Companies website home page", lazy: true },
      link: "https://aravindceramics.com/",
      galleryInsideDetails: true,
      gallery: [],
      body: `The corporate website of Aravind Group of Companies, presenting the group's brands, including Anuj Tiles, Healthware, Niagara and Stout, along with its history, services and contact details. I built it from scratch, including the design, content and SEO.`,
      role: "Designed and built from scratch, including content and SEO",
      tags: ["Web design", "Content", "SEO"],
    },
  ],
  coming: [
    {
      date: "Jun 2023 - Dec 2023 · Final-year project",
      title: `Ambulance Detection for Traffic Signals
EMS-Siren Visionary`,
      hero: { ...image("projects/ems-siren-visionary-1.webp"), alt: "EMS-Siren Visionary system diagram", lazy: true },
      galleryInsideDetails: false,
      gallery: [
        { ...image("projects/ems-siren-visionary-2.webp"), alt: "EMS-Siren Visionary system" },
      ],
      body: `An IoT system that detects an ambulance from camera images and siren sound, then adjusts the traffic signal so it can pass with less delay.

• **Audio processing:** machine learning models recognise siren patterns such as "wail" and "yelp".
• **Image processing:** cameras capture live traffic, and the system detects and tracks the emergency vehicle.
• **Signal control:** an Arduino Mega controller pauses the normal light sequence for the ambulance, then resumes it once the vehicle has passed.`,
      tags: ["Python", "Machine learning", "Image processing", "Arduino"],
    },
    {
      date: "May 2024 · Practice project",
      title: `GoCar Hire
Car rental website design`,
      hero: { ...image("projects/gocar-hire-1.webp"), alt: "GoCar Hire home page", lazy: true },
      link: "https://gocarhire.netlify.app/",
      galleryInsideDetails: true,
      gallery: [
        { ...image("projects/gocar-hire-2.webp"), alt: "GoCar Hire website page" },
        { ...image("projects/gocar-hire-3.webp"), alt: "GoCar Hire website page" },
      ],
      body: `A website design for a car rental company, with pages for SUVs, sedans and hatchbacks, daily prices and contact details.`,
      tags: ["HTML", "CSS", "JavaScript"],
    },
    {
      date: "Mar 2024 · Practice project",
      title: `Shopsy
Online fashion shop homepage`,
      hero: { ...image("projects/shopsy-main.webp"), alt: "Shopsy home page", lazy: true },
      link: "https://shopsy-ecomm.netlify.app",
      galleryInsideDetails: true,
      gallery: [
        { ...image("projects/shopsy-2.webp"), alt: "Shopsy website page" },
        { ...image("projects/shopsy-3.webp"), alt: "Shopsy website page" },
      ],
      body: `A homepage design for an online fashion shop, with sale banners, product sections and a light and dark mode switch.`,
      tags: ["React"],
    },
    {
      date: "Jan 2024 · Practice project",
      title: `Bike Bazaar
Bicycle shop website design`,
      hero: { ...image("projects/bike-bazaar-1.webp"), alt: "Bike Bazaar home page", lazy: true },
      link: "https://bike-bazaar.netlify.app/",
      galleryInsideDetails: true,
      gallery: [
        { ...image("projects/bike-bazaar-2.webp"), alt: "Bike Bazaar website page" },
        { ...image("projects/bike-bazaar-3.webp"), alt: "Bike Bazaar website page" },
      ],
      body: `A website design for a bicycle shop, with sections for bike brands, riding styles, new arrivals and popular bikes, plus a contact form.`,
      tags: ["HTML", "CSS", "JavaScript"],
    },
    {
      date: "Feb 2022 · College project",
      title: `School Registration System
Student registration web app`,
      hero: { ...image("projects/school-registration-1.webp"), alt: "School Registration System page", lazy: true },
      galleryInsideDetails: false,
      gallery: [
        { ...image("projects/school-registration-2.webp"), alt: "School Registration System page" },
        { ...image("projects/school-registration-3.webp"), alt: "School Registration System page" },
      ],
      body: `A web app that makes student registration simpler, with registration forms, user authentication and a database for student, course and registration details.`,
      tags: ["HTML", "CSS", "Python", "Django"],
    },
  ],
};
