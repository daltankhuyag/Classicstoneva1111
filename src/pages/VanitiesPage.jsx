import { useEffect, useState } from 'react'
import Seo from '../components/Seo'
import { getPageSeo } from '../data/seo'

const heroSlides = [
  {
    src: '/vanity-images/vanity-fluted-travertine.png',
    alt: '',
  },
  {
    src: '/vanity-images/vanity-carrara-console.png',
    alt: '',
  },
  {
    src: '/vanity-images/vanity-calacatta-viola.png',
    alt: '',
  },
]

const vanityStyles = [
  {
    name: 'Fluted Travertine',
    detail: 'Warm texture · Sculpted cabinetry',
    image: '/vanity-images/vanity-fluted-travertine.png',
    alt: 'Fluted Travertine vanity with sculpted stone cabinetry',
  },
  {
    name: 'Carrara Console',
    detail: 'Soft veining · Architectural lines',
    image: '/vanity-images/vanity-carrara-console.png',
    alt: 'Carrara Console vanity with decorative legs',
  },
  {
    name: 'Calacatta Viola',
    detail: 'Bold veining · Statement stone',
    image: '/vanity-images/vanity-calacatta-viola.png',
    alt: 'Calacatta Viola floating vanity',
  },
]

export default function VanitiesPage() {
  const [activeSlide, setActiveSlide] = useState(0)
  const [isHeroPaused, setIsHeroPaused] = useState(false)
  const [prefersReducedMotion] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
  )
  const pageSeo = getPageSeo('/vanities')

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' })
  }, [])

  useEffect(() => {
    if (isHeroPaused || prefersReducedMotion) {
      return undefined
    }

    const timerId = window.setTimeout(() => {
      setActiveSlide(index => (index + 1) % heroSlides.length)
    }, 7000)

    return () => window.clearTimeout(timerId)
  }, [activeSlide, isHeroPaused, prefersReducedMotion])

  const changeSlide = direction => {
    setActiveSlide(index => (index + direction + heroSlides.length) % heroSlides.length)
  }

  return (
    <>
      <Seo title={pageSeo.title} description={pageSeo.description} path={pageSeo.path} />
      <main className="vanity-page">
        <section
          className="vanity-hero"
          aria-labelledby="vanity-title"
          aria-roledescription="carousel"
          aria-label="Custom stone vanity inspiration"
          onMouseEnter={() => setIsHeroPaused(true)}
          onMouseLeave={() => setIsHeroPaused(false)}
          onFocusCapture={() => setIsHeroPaused(true)}
          onBlurCapture={event => {
            if (!event.currentTarget.contains(event.relatedTarget)) {
              setIsHeroPaused(false)
            }
          }}
        >
          {heroSlides.map((slide, index) => (
            <img
              key={slide.src}
              className={`vanity-hero-image${activeSlide === index ? ' is-active' : ''}`}
              src={slide.src}
              alt={slide.alt}
              loading={index === 0 ? 'eager' : 'lazy'}
              aria-hidden="true"
            />
          ))}
          <div className="vanity-hero-shade" />
          <div className="vanity-hero-content">
            <p className="vanity-hero-eyebrow">The vanity collection</p>
            <h1 id="vanity-title">Custom Luxury<br />Stone Vanities</h1>
            <p className="vanity-hero-description">
              Choose your stone, basin, and edge profile. We will build your vanity to fit your space.
            </p>
            <div className="vanity-hero-actions">
              <a className="vanity-primary-action" href="/schedule">Request a custom quote <span aria-hidden="true">→</span></a>
              <a className="vanity-secondary-action" href="#vanity-styles">Explore vanity styles</a>
            </div>
          </div>

          <div className="vanity-hero-controls" role="group" aria-label="Vanity featured image controls">
            <span aria-live="polite" aria-atomic="true">
              {String(activeSlide + 1).padStart(2, '0')} <i /> {String(heroSlides.length).padStart(2, '0')}
            </span>
            <button type="button" aria-label="Previous vanity image" onClick={() => changeSlide(-1)}>
              <svg viewBox="0 0 16 12" aria-hidden="true"><path d="M6 11 1 6l5-5M1 6h14" /></svg>
            </button>
            <button type="button" aria-label="Next vanity image" onClick={() => changeSlide(1)}>
              <svg viewBox="0 0 16 12" aria-hidden="true"><path d="m10 1 5 5-5 5m5-5H1" /></svg>
            </button>
          </div>
        </section>

        <section className="vanity-styles" id="vanity-styles" aria-labelledby="vanity-styles-title">
          <div className="vanity-styles-heading">
            <div>
              <p className="vanity-kicker">Made for your room</p>
              <h2 id="vanity-styles-title">Explore vanity styles</h2>
            </div>
            <a href="/schedule">View all designs <span aria-hidden="true">↗</span></a>
          </div>
          <div className="vanity-style-grid">
            {vanityStyles.map(style => (
              <a className="vanity-style-card" href="/schedule" key={style.name}>
                <div className="vanity-style-media">
                  <img src={style.image} alt={style.alt} loading="lazy" />
                </div>
                <div className="vanity-style-copy">
                  <h3>{style.name}</h3>
                  <p>{style.detail}</p>
                </div>
              </a>
            ))}
          </div>
        </section>

        <section className="vanity-details" aria-labelledby="vanity-details-title">
          <div className="vanity-details-image">
            <img
              src="/Inspiration Gallery/inverness-bristol-bay-bathroom-transitional-001-23_IG-1240x1240.avif"
              alt="Custom stone vanity in a refined bathroom"
              loading="lazy"
            />
          </div>
          <div className="vanity-details-copy">
            <p className="vanity-kicker">Designed around your space</p>
            <h2 id="vanity-details-title">Every detail,<br />made to belong.</h2>
            <p>
              From slab selection to final installation, our team coordinates the stone, cabinetry,
              sink, fixtures, and edge profile as one complete design.
            </p>
            <ul>
              <li>Custom dimensions and cabinet layouts</li>
              <li>Marble, quartz, quartzite, and granite options</li>
              <li>Undermount, vessel, and integrated sinks</li>
              <li>Precision fabrication and professional installation</li>
            </ul>
            <a className="vanity-dark-action" href="/schedule">Start your vanity project <span aria-hidden="true">→</span></a>
          </div>
        </section>

        <section className="vanity-cta" aria-labelledby="vanity-cta-title">
          <p className="vanity-kicker">Your stone. Your proportions. Your finish.</p>
          <h2 id="vanity-cta-title">Let us build a vanity<br />that feels made for your home.</h2>
          <a href="/schedule">Book a free consultation <span aria-hidden="true">→</span></a>
        </section>
      </main>
    </>
  )
}
