// Google Tag Manager and Microsoft Clarity, with the same IDs as the Framer site.
// Loaded only after the visitor accepts cookies, and only on the production
// domain, so staging and local development don't send visits.
const GTM_ID = 'GTM-5QKNPMGX'
const CLARITY_ID = 'k9zx0707nl'
const PRODUCTION_HOSTS = ['drhadarics.com', 'www.drhadarics.com']

declare global {
  interface Window {
    dataLayer?: unknown[]
    clarity?: ((...args: unknown[]) => void) & { q?: unknown[] }
  }
}

let loaded = false

function addScript(src: string) {
  const script = document.createElement('script')
  script.async = true
  script.src = src
  document.head.appendChild(script)
}

export function loadAnalytics() {
  if (loaded || !PRODUCTION_HOSTS.includes(window.location.hostname)) return
  loaded = true

  window.dataLayer = window.dataLayer ?? []
  window.dataLayer.push({ 'gtm.start': Date.now(), event: 'gtm.js' })
  addScript(`https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`)

  // Clarity's stub: queues calls until its script loads.
  window.clarity ??= (...args: unknown[]) => {
    ;(window.clarity!.q ??= []).push(args)
  }
  addScript(`https://www.clarity.ms/tag/${CLARITY_ID}`)
}
