import { navLinks, site } from '../data'
import Icon from './Icon'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__brand">
          <a href="#home" className="brand">
            <span className="brand__mark">
              <Icon name="logo" size={18} />
            </span>
            {site.brand}
          </a>
          <p>{site.blurb}</p>
        </div>

        <nav className="footer__nav" aria-label="Footer">
          <h4>Navigate</h4>
          {navLinks.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
        </nav>

        <div className="footer__social">
          <h4>Follow me</h4>
          <div className="footer__social-row">
            {site.socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                aria-label={s.label}
                target="_blank"
                rel="noreferrer"
                className="social-btn"
              >
                <Icon name={s.icon} size={18} />
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="container footer__bottom">
        <p>
          © {year} {site.name}. All rights reserved.
        </p>
        <p>
          Made with <span className="footer__heart">♥</span> by {site.name}
        </p>
      </div>
    </footer>
  )
}
