import { useEffect } from 'react'

const SITE = 'https://drhadarics.com'
const DEFAULT_TITLE = 'Dr. Hadarics Dóra Ügyvéd'
const DEFAULT_DESCRIPTION = 'Gyors ügyvédi segítség Sopronban'

type PageMeta = {
  // Path on the production site, e.g. '/adatkezelesi-tajekoztato'.
  path: string
  title?: string
  description?: string
  noindex?: boolean
}

function setContent(selector: string, value: string) {
  document.head.querySelector(selector)?.setAttribute('content', value)
}

// Keeps the <head> tags from index.html in step with the current page.
export function usePageMeta({ path, title = DEFAULT_TITLE, description = DEFAULT_DESCRIPTION, noindex }: PageMeta) {
  useEffect(() => {
    const url = SITE + path
    document.title = title
    setContent('meta[name="description"]', description)
    setContent('meta[property="og:description"]', description)
    setContent('meta[name="twitter:description"]', description)
    setContent('meta[property="og:title"]', title)
    setContent('meta[name="twitter:title"]', title)
    setContent('meta[property="og:url"]', url)
    document.head.querySelector('link[rel="canonical"]')?.setAttribute('href', url)
    // Only the page's own robots tag: the staging build adds a separate noindex tag that must stay.
    setContent('meta[name="robots"][data-page]', noindex ? 'noindex' : 'max-image-preview:large')
  }, [path, title, description, noindex])
}
