import { useState } from 'react'
import { skillCategories } from '../data'
import { useReveal } from '../hooks/useReveal'

export default function Skills() {
  const ref = useReveal<HTMLElement>()
  const [active, setActive] = useState('All')

  const filters = ['All', ...skillCategories.map((cat) => cat.title)]
  const visibleSkills =
    active === 'All'
      ? skillCategories.flatMap((cat) => cat.items)
      : (skillCategories.find((cat) => cat.title === active)?.items ?? [])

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

        <div className="skills__filters">
          {filters.map((filter) => (
            <button
              key={filter}
              type="button"
              className={`skills__filter ${active === filter ? 'skills__filter--active' : ''}`}
              onClick={() => setActive(filter)}
            >
              {filter}
            </button>
          ))}
        </div>

        <div className="skills__grid">
          {visibleSkills.map((skill) => (
            <div key={skill.name} className="skill-chip">
              <span
                className="skill-chip__icon"
                style={{ '--chip': skill.color } as React.CSSProperties}
              >
                {skill.short}
              </span>
              <span className="skill-chip__name">{skill.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
