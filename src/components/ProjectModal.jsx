import { Fragment } from 'react';
import Icon from './Icon.jsx';
import Img from './Img.jsx';
import RichText from './RichText.jsx';

function Gallery({ images }) {
  if (!images.length) return null;
  return (
    <div className="container">
      <div className="row">
        {images.map((img, i) => (
          <div className="col-lg-6 col-md-12 col-12" key={i}>
            <Img image={img} alt={img.alt} />
          </div>
        ))}
      </div>
    </div>
  );
}

function Entry({ project }) {
  return (
    <div className="modal-body">
      <div className="news-details">
        <span className="date">{project.date}</span>
        <h2 className="title"><RichText text={project.title} /></h2>
        <Img image={project.hero} alt={project.hero.alt} className="img-fluid modal-feat-img" lazy={project.hero.lazy} />
        {project.role && <p className="project-role"><strong>My role:</strong> {project.role}</p>}
        <p><RichText text={project.body} /></p>
        {project.tags?.length > 0 && (
          <ul className="project-tags" aria-label="Built with">
            {project.tags.map((t) => <li key={t}>{t}</li>)}
          </ul>
        )}
        {(project.link || project.caseStudy) && (
          <div className="project-link">
            {project.caseStudy && (
              <a className="rn-btn" href={project.caseStudy}>
                <span>READ CASE STUDY</span><Icon name="file-text" />
              </a>
            )}
            {project.link && (
              <a className="rn-btn" href={project.link} target="_blank" rel="noopener">
                <span>VIEW LIVE PROJECT</span><Icon name="external-link" />
              </a>
            )}
          </div>
        )}
        {project.galleryInsideDetails && <Gallery images={project.gallery} />}
      </div>
      {!project.galleryInsideDetails && <Gallery images={project.gallery} />}
    </div>
  );
}

/** Bootstrap modal listing several projects (opened by a card in "My Projects"). */
export default function ProjectModal({ id, projects, label }) {
  return (
    <div className="modal fade" id={id} tabIndex={-1} role="dialog" aria-hidden="true" aria-label={label}>
      <button type="button" className="modal-close-float" data-bs-dismiss="modal" aria-label="Close" title="Close">
        <Icon name="x" />
      </button>
      <div className="modal-dialog modal-dialog-centered modal-news" role="document">
        <div className="modal-content">
          <div className="modal-header">
            
          </div>
          {projects.map((p, i) => (
            <Fragment key={p.title}>
              {i > 0 && (<><br /> <br /><hr /><br /><br /></>)}
              <Entry project={p} />
            </Fragment>
          ))}
        </div>
      </div>
    </div>
  );
}
