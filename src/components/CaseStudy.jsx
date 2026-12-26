import Icon from './Icon.jsx';
import Img from './Img.jsx';
import RichText from './RichText.jsx';
import Footer from './Footer.jsx';
import ScrollProgress from './ScrollProgress.jsx';
import Cursor from './Cursor.jsx';
import BackToTop from './BackToTop.jsx';
import { caseStudies } from '../data/caseStudies.js';
import { logos, person, social } from '../data/site.js';

const AOS = { 'data-aos': 'fade-up', 'data-aos-duration': '500', 'data-aos-once': 'true' };

function Section({ s }) {
  return (
    <section className="cs-section" {...AOS}>
      <h2 className="cs-h2"><span className="cs-h2-icon"><Icon name={s.icon} /></span>{s.title}</h2>
      {s.paragraphs?.map((p, i) => <p key={i}>{p}</p>)}
      {s.cards && (
        <div className="cs-cards">
          {s.cards.map((c) => (
            <div className="cs-card" key={c.title}>
              <Icon name={c.icon} />
              <h3>{c.title}</h3>
              <p>{c.text}</p>
            </div>
          ))}
        </div>
      )}
      {s.steps && (
        <ol className="cs-steps">
          {s.steps.map((st) => (
            <li key={st.title}><h3>{st.title}</h3><p>{st.text}</p></li>
          ))}
        </ol>
      )}
      {s.list && (
        <ul className="cs-list">
          {s.list.map((l, i) => <li key={i}><Icon name="check" /><span><RichText text={l} /></span></li>)}
        </ul>
      )}
    </section>
  );
}

/** A standalone case-study page, e.g. /work/route-manager/ */
export default function CaseStudy({ slug }) {
  const cs = caseStudies.find((c) => c.slug === slug);
  const next = caseStudies[(caseStudies.indexOf(cs) + 1) % caseStudies.length];
  return (
    <>
      <ScrollProgress />
      <Cursor />
      <header className="cs-topbar">
        <div className="container cs-topbar-inner">
          <a href="/" className="cs-brand">
            <span className="avatar-ring avatar-ring--sm"><Img image={logos.large} alt="" priority /></span>
            <span><strong>{person.name}</strong><small>{person.role}</small></span>
          </a>
          <a href="/#blog" className="cs-back" aria-label="All projects"><Icon name="arrow-left" /><span>All projects</span></a>
        </div>
      </header>

      <main className="cs-page" id="home">
        <div className="container cs-container">
          <nav className="cs-crumbs" aria-label="Breadcrumb">
            <a href="/">Home</a><span aria-hidden="true">/</span><a href="/#blog">Projects</a><span aria-hidden="true">/</span><span aria-current="page">{cs.title}</span>
          </nav>

          <div className="cs-intro">
            <span className="subtitle">{cs.kicker}</span>
            <h1 className="cs-title">{cs.title}<span className="cs-headline">{cs.headline}</span></h1>
            <p className="cs-summary">{cs.summary}</p>
          </div>

          <dl className="cs-facts">
            {cs.facts.map((f) => (
              <div key={f.label}><dt>{f.label}</dt><dd>{f.value}</dd></div>
            ))}
          </dl>

          <figure className="cs-hero">
            <Img image={cs.hero} alt={cs.hero.alt} priority />
            {cs.heroNote && <figcaption>{cs.heroNote}</figcaption>}
          </figure>
          {cs.projectLink && (
            <div className="project-link cs-live">
              <a className="rn-btn" href={cs.projectLink} target="_blank" rel="noopener"><span>VIEW LIVE WEBSITE</span><Icon name="external-link" /></a>
            </div>
          )}

          {cs.sections.map((s) => <Section key={s.title} s={s} />)}

          <aside className="cs-cta" {...AOS}>
            <div>
              <h2>Need something similar?</h2>
              <p>Tell me what you are working on and I will get back to you.</p>
            </div>
            <div className="cs-cta-actions">
              <a className="rn-btn" href={`mailto:${person.email}`}><span>EMAIL ME</span><Icon name="mail" /></a>
              <a className="rn-btn" href={social.whatsapp} target="_blank" rel="noopener"><span>WHATSAPP</span><i className="fab fa-whatsapp social-fa" aria-hidden="true"></i></a>
            </div>
          </aside>

          <a className="cs-next" href={`/work/${next.slug}/`} {...AOS}>
            <span>Next case study</span>
            <strong>{next.title}<Icon name="arrow-right" /></strong>
          </a>
        </div>
      </main>
      <Footer base="/" />
      <BackToTop />
    </>
  );
}
