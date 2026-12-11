import Button from '../components/Button'
import { homeLink } from '../content/site'
import sopron from '../assets/sopron.png'
import { usePageMeta } from '../pageMeta'

// Built from the home page's hero, so it carries the site's look:
// the Sopron skyline, the serif headline and the same buttons.
export default function NotFound() {
  usePageMeta({ path: '/404', title: 'Az oldal nem található | Dr. Hadarics Dóra Ügyvéd', noindex: true })

  return (
    <section className="hero not-found">
      <img className="hero__bg" src={sopron} alt="" />
      <div className="hero__content">
        <p className="hero__name not-found__code">404</p>
        <h1 className="hero__title">Az oldal nem található</h1>
        <p className="hero__lead">
          A keresett oldal nem létezik, vagy máshová került.{' '}
          <br />
          Térjen vissza a főoldalra, vagy vegye fel velem a kapcsolatot.
        </p>
        <div className="buttons">
          <Button href={homeLink('contact')} variant="secondary">
            Kapcsolat
          </Button>
          <Button href={import.meta.env.BASE_URL}>Vissza a főoldalra</Button>
        </div>
      </div>
      <p className="hero__credit">
        fotó: <strong>Dr. Hadarics Tibor</strong>
      </p>
    </section>
  )
}
