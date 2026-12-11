import { useEffect, useState } from 'react'
import { flushSync } from 'react-dom'
import { Link, useLocation } from 'react-router-dom'
import Logo from '../assets/logo-horizontal.svg?react'
import { homeLink, navLinks } from '../content/site'
import Button from './Button'

export default function Header() {
  const [open, setOpen] = useState(false)
  const [instant, setInstant] = useState(false)
  const location = useLocation()

  useEffect(() => setOpen(false), [location])

  // The open menu is part of the sticky header, so it pushes the page down.
  // Collapse it at once, before the browser scrolls to the link's section;
  // otherwise the page shifts up after the scroll and overshoots the section.
  const closeBeforeScroll = () => {
    flushSync(() => {
      setInstant(true)
      setOpen(false)
    })
  }

  const toggle = () => {
    setInstant(false)
    setOpen((o) => !o)
  }

  return (
    <header className={`header ${open ? 'header--open' : ''} ${instant ? 'header--instant' : ''}`}>
      <div className="header__bar">
        <Link to="/" className="header__logo" aria-label="Kezdőlap">
          <Logo />
        </Link>
        <nav className="header__nav">
          {navLinks.map((l) => (
            <a key={l.href} href={l.href}>
              {l.label}
            </a>
          ))}
        </nav>
        <Button href={homeLink('contact')} tone="light" className="header__cta">
          Kapcsolat
        </Button>
        <button
          type="button"
          className="header__burger"
          aria-label={open ? 'Menü bezárása' : 'Menü megnyitása'}
          aria-expanded={open}
          onClick={toggle}
        >
          <span />
          <span />
        </button>
      </div>
      <nav className="header__mobile" aria-hidden={!open}>
        {navLinks.map((l) => (
          <a key={l.href} href={l.href} onClick={closeBeforeScroll}>
            {l.label}
          </a>
        ))}
        <a href={homeLink('contact')} onClick={closeBeforeScroll}>
          Kapcsolat
        </a>
      </nav>
    </header>
  )
}
