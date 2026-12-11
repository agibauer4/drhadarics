import content from '../content/privacy.json'
import { COOKIE_SECTION_ID } from '../content/site'
import { usePageMeta } from '../pageMeta'

type Block = { tag: string; html: string }

// Section 7 covers the website and its cookies; the cookie banner links here.
const isCookieSection = (b: Block) => b.tag === 'h4' && b.html.startsWith('7.')

export default function Privacy() {
  usePageMeta({ path: '/adatkezelesi-tajekoztato', description: 'Adatkezelési tájékoztató' })

  return (
    <section className="section section--dark privacy">
      <div className="container privacy__body">
        {(content as Block[]).map((b, i) => {
          const Tag = (b.tag === 'h1' ? 'h1' : b.tag === 'h4' ? 'h2' : 'p') as 'h1' | 'h2' | 'p'
          return (
            <Tag
              key={i}
              id={isCookieSection(b) ? COOKIE_SECTION_ID : undefined}
              dangerouslySetInnerHTML={{ __html: b.html }}
            />
          )
        })}
      </div>
    </section>
  )
}
