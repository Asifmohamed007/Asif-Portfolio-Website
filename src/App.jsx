import Preloader from './components/Preloader.jsx';
import SideHeader from './components/SideHeader.jsx';
import MobileNav from './components/MobileNav.jsx';
import Hero from './components/Hero.jsx';
import About from './components/About.jsx';
import Services from './components/Services.jsx';
import TechStrip from './components/TechStrip.jsx';
import Resume from './components/Resume.jsx';
import Projects from './components/Projects.jsx';
import Contact from './components/Contact.jsx';
import Footer from './components/Footer.jsx';
import ProjectModal from './components/ProjectModal.jsx';
import BackToTop from './components/BackToTop.jsx';
import ScrollProgress from './components/ScrollProgress.jsx';
import Cursor from './components/Cursor.jsx';
import useReveal from './hooks/useReveal.js';
import usePageProtection from './hooks/usePageProtection.js';
import { projectModals } from './data/projects.js';

export default function App() {
  useReveal();
  usePageProtection();
  return (
    <>
      <Preloader />
      <ScrollProgress />
      <Cursor />
      <SideHeader />
      <MobileNav />
      <main className="page-wrapper-two">
        <Hero />
        <TechStrip />
        <About />
        <Services />
        <Resume>
          <Projects />
          <Contact />
        </Resume>
        <Footer />
        <ProjectModal id="gnc" label="Recent projects" projects={projectModals.gnc} />
        <ProjectModal id="work" label="Company websites" projects={projectModals.work} />
        <ProjectModal id="coming" label="Earlier and college projects" projects={projectModals.coming} />
        <BackToTop />
      </main>
    </>
  );
}
