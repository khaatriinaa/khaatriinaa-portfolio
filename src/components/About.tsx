import { aboutParagraphs, stats } from '../data'
import { useReveal } from '../hooks/useReveal'
import Icon from './Icon'

export default function About() {
  const ref = useReveal<HTMLElement>()

  return (
    <section id="about" className="section section--alt" ref={ref}>
      <div className="container about__grid">
        <div className="about__copy reveal">
          <span className="eyebrow">About me</span>
          <h2 className="section__title">
            I'm passionate about <br />
            creating <span className="text-gradient">digital solutions</span>
          </h2>
          {aboutParagraphs.map((p) => (
            <p key={p.slice(0, 24)} className="section__text">
              {p}
            </p>
          ))}
          <a href="#contact" className="btn btn--ghost about__cta">
            Learn More About Me <Icon name="arrow" size={16} />
          </a>
        </div>

        <div className="about__stats">
          {stats.map((stat, i) => (
            <article
              key={stat.label}
              className="stat-card reveal"
              style={{ transitionDelay: `${i * 90}ms` }}
            >
              <span className="stat-card__icon">
                <Icon name={stat.icon} size={22} />
              </span>
              <div>
                <p className="stat-card__value">{stat.value}</p>
                <p className="stat-card__label">{stat.label}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
