import { useState } from 'react'
import { site } from '../data'
import { useReveal } from '../hooks/useReveal'
import Icon from './Icon'

export default function Contact() {
  const ref = useReveal<HTMLElement>()
  const [sent, setSent] = useState(false)
  const github = site.socials.find((s) => s.label === 'GitHub')
  const linkedin = site.socials.find((s) => s.label === 'LinkedIn')

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    // Hook this up to your backend / Formspree / EmailJS.
    setSent(true)
    e.currentTarget.reset()
  }

  return (
    <section id="contact" className="section" ref={ref}>
      <div className="container">
        <div className="contact__grid">
          <div className="contact__info reveal">
            <span className="eyebrow">Let's work together</span>
            <h2 className="section__title">
              Have a project <span className="text-gradient">in mind?</span>
            </h2>
            <p className="section__text">
              I'm always open to discussing new projects and opportunities. Let's create
              something amazing together!
            </p>

            <ul className="contact__list">
              <li>
                <span className="contact__icon">
                  <Icon name="mail" size={18} />
                </span>
                <a href={`mailto:${site.email}`}>{site.email}</a>
              </li>
              <li>
                <span className="contact__icon">
                  <Icon name="phone" size={18} />
                </span>
                <a href={`tel:${site.phone.replace(/\s/g, '')}`}>{site.phone}</a>
              </li>
              <li>
                <span className="contact__icon">
                  <Icon name="pin" size={18} />
                </span>
                <span>{site.location}</span>
              </li>
              {github && (
                <li>
                  <span className="contact__icon">
                    <Icon name="github" size={18} />
                  </span>
                  <a href={github.href} target="_blank" rel="noreferrer">
                    @{github.href.split('/').pop()}
                  </a>
                </li>
              )}
              {linkedin && (
                <li>
                  <span className="contact__icon">
                    <Icon name="linkedin" size={18} />
                  </span>
                  <a href={linkedin.href} target="_blank" rel="noreferrer">
                    @{linkedin.href.split('/').pop()}
                  </a>
                </li>
              )}
            </ul>
          </div>

          <form
            className="contact__form reveal"
            style={{ transitionDelay: '120ms' }}
            onSubmit={handleSubmit}
          >
            <div className="field">
              <label htmlFor="name">Name</label>
              <input id="name" name="name" type="text" placeholder="Your name" required />
            </div>
            <div className="field">
              <label htmlFor="email">Email</label>
              <input id="email" name="email" type="email" placeholder="you@example.com" required />
            </div>
            <div className="field">
              <label htmlFor="message">Message</label>
              <textarea
                id="message"
                name="message"
                rows={5}
                placeholder="Tell me about your project…"
                required
              />
            </div>
            <button type="submit" className="btn btn--primary contact__submit">
              Send Message <Icon name="arrow" size={16} />
            </button>
            <p className="contact__sent" role="status" aria-live="polite">
              {sent ? 'Message sent — thank you! I\u2019ll get back to you soon.' : ''}
            </p>
          </form>
        </div>
      </div>
    </section>
  )
}
