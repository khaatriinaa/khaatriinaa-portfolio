import { projects } from '../data'
import { useReveal } from '../hooks/useReveal'
import Icon from './Icon'

export default function Projects() {
  const ref = useReveal<HTMLElement>()

  return (
    <section id="projects" className="section section--alt" ref={ref}>
      <div className="container">
        <div className="section__head reveal">
          <span className="eyebrow">Featured projects</span>
          <h2 className="section__title">
            Some of My <span className="text-gradient">Recent Work</span>
          </h2>
          <span className="section__underline" aria-hidden="true" />
        </div>

        <div className="projects__grid">
          {projects.map((project, i) => (
            <article
              key={project.title}
              className="project-card reveal"
              style={{ transitionDelay: `${i * 110}ms` }}
            >
              <div className="project-card__thumb" style={{ background: project.gradient }}>
                <span className="project-card__index">{project.index}</span>
                <span className="project-card__shine" aria-hidden="true" />
              </div>
              <div className="project-card__body">
                <h3 className="project-card__title">{project.title}</h3>
                <p className="project-card__desc">{project.description}</p>
                <div className="project-card__tags">
                  {project.tags.map((tag) => (
                    <span key={tag} className="tag">
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="project-card__links">
                  <a
                    href={project.githubUrl}
                    className="project-card__link"
                    target="_blank"
                    rel="noreferrer"
                  >
                    <Icon name="github" size={15} /> Code
                  </a>
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      className="project-card__link"
                      target="_blank"
                      rel="noreferrer"
                    >
                      Live <Icon name="arrow" size={15} />
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
