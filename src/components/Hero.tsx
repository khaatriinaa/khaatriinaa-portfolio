import photo from '../assets/Formal.png'
import { site, skills } from '../data'
import Icon from './Icon'
import { useTypewriter } from '../hooks/useTypewriter'

export default function Hero() {
  const githubHandle = site.socials.find((s) => s.label === 'GitHub')?.href.split('/').pop()
  const linkedinHandle = site.socials.find((s) => s.label === 'LinkedIn')?.href.split('/').pop()

  const introText = `${site.headlineIntro} `
  const nameText = site.name
  const restText = site.headlineRest
  const { length: typedLength, done: typingDone } = useTypewriter(
    introText + nameText + restText,
  )

  const introDone = typedLength >= introText.length
  const nameDone = typedLength >= introText.length + nameText.length

  const introTyped = introText.slice(0, typedLength)
  const nameTyped = nameText.slice(0, Math.max(0, typedLength - introText.length))
  const restTyped = restText.slice(0, Math.max(0, typedLength - introText.length - nameText.length))

  return (
    <section id="home" className="hero section">
      <div className="container hero__grid">
        <div className="hero__content">
          <span className="eyebrow hero__enter" style={{ animationDelay: '0.05s' }}>
            {site.role}
          </span>

          <h1 className="hero__title hero__enter" style={{ animationDelay: '0.15s' }}>
            <span className="hero__title-ghost" aria-hidden="true">
              {introText}
              <span className="text-gradient">{nameText}</span>
              <br />
              {restText}
            </span>
            <span className="hero__title-visible">
              {introTyped}
              {!introDone && <span className="typewriter-caret" aria-hidden="true" />}
              <span className="text-gradient">
                {nameTyped}
                {introDone && !nameDone && (
                  <span className="typewriter-caret" aria-hidden="true" />
                )}
              </span>
              <br />
              {restTyped}
              {nameDone && !typingDone && <span className="typewriter-caret" aria-hidden="true" />}
            </span>
          </h1>

          <p className="hero__blurb hero__enter" style={{ animationDelay: '0.25s' }}>
            {site.blurb}
          </p>

          <div className="hero__actions hero__enter" style={{ animationDelay: '0.35s' }}>
            <a href="#projects" className="btn btn--primary">
              View My Work <Icon name="arrow" size={16} />
            </a>
            <a href={site.resumeUrl} download className="btn btn--ghost">
              Download CV <Icon name="download" size={16} />
            </a>
          </div>

          <div className="hero__tech hero__enter" style={{ animationDelay: '0.45s' }}>
            <span className="hero__tech-label">Technologies I work with</span>
            <div className="hero__tech-row">
              {skills.slice(0, 7).map((s) => (
                <span
                  key={s.name}
                  className="tech-chip"
                  title={s.name}
                  style={{ '--chip': s.color } as React.CSSProperties}
                >
                  {s.short}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="hero__visual hero__enter" style={{ animationDelay: '0.3s' }}>
          <div className="hero__orb" aria-hidden="true" />
          <div className="hero__dots" aria-hidden="true" />

          <img src={photo} alt={site.name} className="hero__photo" />

          <div className="code-card" aria-hidden="true">
            <div className="code-card__bar">
              <span className="code-card__title">
                <Icon name="code" size={13} /> code
              </span>
              <span className="code-card__dot" />
            </div>
            <pre className="code-card__body">
              <code>
                <span className="tok-kw">const</span> <span className="tok-fn">developer</span>{' '}
                = {'{'}
                {'\n  '}name: <span className="tok-str">'{site.fullName}'</span>,
                {'\n  '}location: <span className="tok-str">'{site.location}'</span>,
                {'\n  '}github: <span className="tok-str">'@{githubHandle}'</span>,
                {'\n  '}linkedin: <span className="tok-str">'@{linkedinHandle}'</span>,
                {'\n'}
                {'}'};
              </code>
            </pre>
          </div>
        </div>
      </div>
    </section>
  )
}
