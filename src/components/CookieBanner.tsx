import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { loadAnalytics } from '../analytics'
import { COOKIE_SECTION_ID } from '../content/site'

const KEY = 'cookie-consent'
const OPEN_EVENT = 'open-cookie-settings'

export function openCookieSettings() {
  window.dispatchEvent(new Event(OPEN_EVENT))
}

function readConsent() {
  try {
    return localStorage.getItem(KEY) === 'accepted'
  } catch {
    return false
  }
}

export default function CookieBanner() {
  const [visible, setVisible] = useState(() => !readConsent())

  // Returning visitors who already accepted get analytics right away.
  useEffect(() => {
    if (readConsent()) loadAnalytics()
  }, [])

  useEffect(() => {
    const show = () => setVisible(true)
    window.addEventListener(OPEN_EVENT, show)
    return () => window.removeEventListener(OPEN_EVENT, show)
  }, [])

  if (!visible) return null

  const accept = () => {
    try {
      localStorage.setItem(KEY, 'accepted')
    } catch {
      // storage unavailable: just hide for this visit
    }
    loadAnalytics()
    setVisible(false)
  }

  return (
    <div className="cookie" role="dialog" aria-label="Cookie tájékoztató">
      <p>
        Ez a weboldal cookie-kat használ, amelyek segítik a weboldal működését. Bővebb információt az{' '}
        <Link to={`/adatkezelesi-tajekoztato#${COOKIE_SECTION_ID}`}>adatkezelési tájékoztatóban</Link> talál.
      </p>
      <button type="button" onClick={accept}>
        Rendben
      </button>
    </div>
  )
}
