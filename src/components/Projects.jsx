import Img from './Img.jsx';
import RichText from './RichText.jsx';
import Icon from './Icon.jsx';
import { projectCards } from '../data/projects.js';
import { caseStudies } from '../data/caseStudies.js';

const AOS = { 'data-aos': 'fade-up', 'data-aos-duration': '500', 'data-aos-once': 'true' };

// Links inside a card must not navigate: the whole card opens the project pop-up.
const stay = (e) => e.preventDefault();

export default function Projects() {
  return (
    <div className="rn-blog-area rn-section-gap section-separator" id="blog">
      <div className="container">
        <div className="row">
          <div className="col-lg-12">
            <div {...AOS} data-aos-delay="100" className="section-title text-center">
              <span className="subtitle"><span className="sec-num">04</span>Selected work</span>
              <h2 className="title">My Projects</h2>
            </div>
          </div>
        </div>
        <div className="row row--25 mt--30 mt_md--10 mt_sm--10">
          {projectCards.map((card) => (
            <div
              key={card.modalId}
              {...AOS}
              data-aos-delay={card.aosDelay}
              className="col-lg-6 col-xl-4 mt--30 col-md-6 col-sm-12 col-12"
            >
              <div className="rn-blog" data-bs-toggle="modal" data-bs-target={`#${card.modalId}`}>
                <div className="inner">
                  <div className="thumbnail">
                    <a href={`#${card.modalId}`} onClick={stay} aria-label={`Open ${card.category}`}>
                      <Img image={card.image} alt={card.alt} />
                    </a>
                  </div>
                  <div className="content">
                    <div className="category-info">
                      <div className="category-list">
                        <a href={`#${card.modalId}`} onClick={stay}>{card.category}</a>
                      </div>
                      <div className="meta">
                        <span>{card.meta}</span>
                      </div>
                    </div>
                    <h3 className="title h4">
                      <a href={`#${card.modalId}`} onClick={stay}><RichText text={card.title} /></a>
                    </h3>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="case-studies" {...AOS}>
          <h3 className="case-studies-title">Case studies</h3>
          <div className="row row--25">
            {caseStudies.map((c) => (
              <div className="col-lg-6 col-12 mt--30" key={c.slug}>
                <a className="cs-teaser" href={`/work/${c.slug}/`}>
                  <span className="cs-teaser-img"><Img image={c.hero} alt="" /></span>
                  <span className="cs-teaser-body">
                    <span className="cs-teaser-kicker">{c.kicker.replace('Case study · ', '')}</span>
                    <strong>{c.title}</strong>
                    <span className="cs-teaser-text">{c.headline}</span>
                    <span className="cs-teaser-more">Read case study <Icon name="arrow-right" /></span>
                  </span>
                </a>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
