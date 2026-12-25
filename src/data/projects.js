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

Web apps and websites I have designed and built, including Route Manager, ZER06 Rental Cars and Physique 24.`,
  },
  {
    modalId: "coming",
    aosDelay: "200",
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

**Built with:** Next.js, React, TypeScript, Supabase

The picture shows sample data.`,
    },
    {
      date: "Oct 2026",
      title: `ZER06 Rental Cars
Car rental website for the Qatar market`,
      hero: { ...image("projects/zer06-home.webp"), alt: "ZER06 Rental Cars home page", lazy: true },
      galleryInsideDetails: true,
      gallery: [],
      body: `A car rental website for the Qatar market, with vehicle pages, online booking requests, WhatsApp inquiries and an admin panel to manage vehicles, bookings and inquiries.

**Built with:** Next.js, TypeScript, PostgreSQL, Tailwind CSS`,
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
      body: `A multi-user fitness web app built around a 24-week training plan, with workout logging, a 70-exercise library, nutrition tracking and progress charts.

**Built with:** JavaScript, Supabase, Chart.js`,
    },
    {
      date: "Jul 2024",
      title: `Anuj Tiles
Company website for a tile brand`,
      hero: { ...image("projects/anuj-tiles-1.webp"), alt: "Anuj Tiles home page", lazy: true },
      link: "https://anujtiles.netlify.app/",
      galleryInsideDetails: true,
      gallery: [
        { ...image("projects/anuj-tiles-2.webp"), alt: "Anuj Tiles website page" },
        { ...image("projects/anuj-tiles-3.webp"), alt: "Anuj Tiles website page" },
      ],
      body: `A website for a tile company, with pages for the company profile, a product catalogue, a blog, branch locations and customer inquiries. It includes smooth scroll animations, a custom cursor and a back-to-top button, and uses Bootstrap for a responsive layout.

**Built with:** HTML, CSS, JavaScript, Bootstrap, Git`,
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
• **Signal control:** an Arduino Mega controller pauses the normal light sequence for the ambulance, then resumes it once the vehicle has passed.

**Built with:** Python, machine learning, image processing, Arduino`,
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
      body: `A website design for a car rental company, with pages for SUVs, sedans and hatchbacks, daily prices and contact details.

**Built with:** HTML, CSS, JavaScript`,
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
      body: `A homepage design for an online fashion shop, with sale banners, product sections and a light and dark mode switch.

**Built with:** React`,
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
      body: `A website design for a bicycle shop, with sections for bike brands, riding styles, new arrivals and popular bikes, plus a contact form.

**Built with:** HTML, CSS, JavaScript`,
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
      body: `A web app that makes student registration simpler, with registration forms, user authentication and a database for student, course and registration details.

**Built with:** HTML, CSS, Python, Django`,
    },
  ],
};
