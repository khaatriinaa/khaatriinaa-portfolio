import { certifications } from '../data'
import { useReveal } from '../hooks/useReveal'

export default function Certifications() {
  const ref = useReveal<HTMLElement>()

  return (
    <section id="certifications" className="section" ref={ref}>
      <div className="container">
        <div className="section__head reveal">
          <span className="eyebrow">Certifications</span>
          <h2 className="section__title">
            Courses I've <span className="text-gradient">Completed</span>
          </h2>
          <span className="section__underline" aria-hidden="true" />
        </div>

        {certifications.map((cert) => (
          <div key={cert.provider} className="cert-group">
            <p className="cert-group__label">
              {cert.provider} <span>— {cert.year}</span>
            </p>
            <div className="cert-grid">
              {cert.courses.map((course, i) => (
                <a
                  key={course.name}
                  href={course.url}
                  target="_blank"
                  rel="noreferrer"
                  className="cert-badge reveal"
                  style={{ transitionDelay: `${(i % 4) * 80}ms` }}
                >
                  <span className="cert-badge__name">{course.name}</span>
                </a>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
