import { skills } from '../data'
import { useReveal } from '../hooks/useReveal'

export default function Skills() {
  const ref = useReveal<HTMLElement>()

  return (
    <section id="skills" className="section" ref={ref}>
      <div className="container">
        <div className="section__head reveal">
          <span className="eyebrow">My skills</span>
          <h2 className="section__title">
            Technologies I <span className="text-gradient">Master</span>
          </h2>
          <span className="section__underline" aria-hidden="true" />
        </div>

        <div className="skills__grid">
          {skills.map((skill, i) => (
            <div
              key={skill.name}
              className="skill reveal"
              style={{ transitionDelay: `${(i % 3) * 100}ms` }}
            >
              <div className="skill__head">
                <span
                  className="skill__icon"
                  style={{ '--chip': skill.color } as React.CSSProperties}
                >
                  {skill.short}
                </span>
                <span className="skill__name">{skill.name}</span>
                <span className="skill__level">{skill.level}%</span>
              </div>
              <div
                className="skill__track"
                role="progressbar"
                aria-valuenow={skill.level}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-label={`${skill.name} proficiency`}
              >
                <span
                  className="skill__fill"
                  style={{ '--level': `${skill.level}%` } as React.CSSProperties}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
