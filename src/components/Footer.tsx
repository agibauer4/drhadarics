import { Link } from 'react-router-dom'
import Logo from '../assets/logo-horizontal.svg?react'
import { contact, homeLink } from '../content/site'
import { openCookieSettings } from './CookieBanner'
import { Heart, LinkedIn } from './Icons'

export default function Footer() {
  return (
    <footer className="footer">
      <Link to="/" className="footer__logo" aria-label="Kezdőlap">
        <Logo />
      </Link>

      <div className="footer__links">
        <div>
          <a href={homeLink('expertise')}>Szakterületek</a>
          <a href={homeLink('intro')}>Bemutatkozás</a>
        </div>
        <div>
          <a href={homeLink('consultation')}>Online konzultáció</a>
          <a href={homeLink('contact')}>Kapcsolat</a>
        </div>
        <div>
          <Link to="/adatkezelesi-tajekoztato">Adatvédelmi tájékoztató</Link>
        </div>
        <div>
          <button type="button" className="footer__cookie" onClick={openCookieSettings}>
            Cookie Beállítások
          </button>
        </div>
      </div>

      <div className="footer__bottom">
        {/* The visitor's current year, so it rolls over on 1 January by itself. */}
        <p>Copyright {new Date().getFullYear()} © dr. Hadarics. All rights reserved</p>
        <div className="footer__credit">
          <p className="footer__made">
            Made with <Heart className="footer__heart" /> by Odx &amp;{' '}
            <a href="https://agnesbauer.design" target="_blank" rel="noreferrer">
              Yamit Design
            </a>
          </p>
          <a className="footer__social" href={contact.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
            <LinkedIn />
          </a>
        </div>
      </div>

      <p className="footer__legal">
        Ezt a honlapot a Győr-Moson-Sopron Megyei Ügyvédi Kamarában bejegyzett Dr. Hadarics Dóra tartja fenn az
        ügyvédekre vonatkozó jogszabályok és belső szabályzatok szerint, melyek az ügyféljogokra vonatkozó
        tájékoztatással együtt a{' '}
        <a href="http://www.magyarugyvedikamara.hu/" target="_blank" rel="noreferrer">
          www.magyarugyvedikamara.hu
        </a>{' '}
        honlapon találhatóak.
      </p>
    </footer>
  )
}
