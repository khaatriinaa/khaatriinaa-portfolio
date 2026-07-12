import { useEffect, useRef, useState } from 'react'
import { navLinks, site } from '../data'
import Icon from './Icon'

export default function Header() {
  const headerRef = useRef<HTMLElement>(null)
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('#home')

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Keep --header-h in sync with the real, rendered header height so
  // anchor scrolling (scroll-margin-top) lands sections exactly below it
  useEffect(() => {
    const header = headerRef.current
    if (!header) return

    const setHeaderHeight = () => {
      document.documentElement.style.setProperty('--header-h', `${header.offsetHeight}px`)
    }

    setHeaderHeight()
    const observer = new ResizeObserver(setHeaderHeight)
    observer.observe(header)
    return () => observer.disconnect()
  }, [])

  // Highlight the nav link of the section currently in view.
  // Uses the last section whose top has crossed the header line, rather than
  // an intersection band, so short sections can't get scrolled past unnoticed.
  useEffect(() => {
    const sections = navLinks
      .map((l) => document.querySelector<HTMLElement>(l.href))
      .filter((s): s is HTMLElement => s !== null)
    if (sections.length === 0) return

    const onScroll = () => {
      const headerH = headerRef.current?.offsetHeight ?? 0
      let current = sections[0]
      for (const section of sections) {
        if (section.getBoundingClientRect().top - headerH <= 1) current = section
      }
      setActive(`#${current.id}`)
    }

    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Lock body scroll while the mobile menu is open
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  return (
    <header ref={headerRef} className={`header ${scrolled ? 'header--scrolled' : ''}`}>
      <div className="container header__inner">
        <a href="#home" className="brand" onClick={() => setOpen(false)}>
          <span className="brand__mark">
            <Icon name="logo" size={18} />
          </span>
          {site.brand}
        </a>

        <nav className="nav" aria-label="Primary">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`nav__link ${active === link.href ? 'nav__link--active' : ''}`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <a href="#contact" className="btn btn--primary header__cta">
          Hire Me <Icon name="arrow" size={16} />
        </a>

        <button
          type="button"
          className="header__toggle"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <Icon name={open ? 'close' : 'menu'} size={24} />
        </button>
      </div>

      <div className={`mobile-menu ${open ? 'mobile-menu--open' : ''}`}>
        {navLinks.map((link, i) => (
          <a
            key={link.href}
            href={link.href}
            className="mobile-menu__link"
            style={{ transitionDelay: `${open ? 60 + i * 45 : 0}ms` }}
            onClick={() => setOpen(false)}
          >
            {link.label}
          </a>
        ))}
        <a
          href="#contact"
          className="btn btn--primary mobile-menu__cta"
          style={{ transitionDelay: `${open ? 60 + navLinks.length * 45 : 0}ms` }}
          onClick={() => setOpen(false)}
        >
          Hire Me <Icon name="arrow" size={16} />
        </a>
      </div>
    </header>
  )
}
