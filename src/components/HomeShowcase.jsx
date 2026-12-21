import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { STONES } from './StoneGallery'

const inspirationImages = [
  {
    src: '/Inspiration Gallery/hermitage-kitchen-alex-lukey-soda-pop-design-001-25_IG-1240x1240.avif',
    alt: 'Warm, light-filled kitchen with a natural stone island',
  },
  {
    src: '/Inspiration Gallery/inverness-bristol-bay-bathroom-transitional-001-23_IG-1240x1240.avif',
    alt: 'Bright bathroom finished with natural stone',
  },
  {
    src: '/Inspiration Gallery/brittanicca-living-room-henke-dpdsm-cs16-004-17_IG-1240x1240.avif',
    alt: 'Elegant living room with expressive stone details',
  },
]

const showcaseStones = STONES

const heroSlides = [
  '/Inspiration Gallery/inverness-bristol-bay-kitchen-modern-001-23_IG-1240x1240.avif',
  '/Inspiration Gallery/seacourt-kitchen-carter-dodd-001-24_IG-1240x1240.avif',
  '/Kitchen island design/0.4.jpg',
]

export default function HomeShowcase() {
  const [activeHeroSlide, setActiveHeroSlide] = useState(0)
  const [isHeroPaused, setIsHeroPaused] = useState(false)
  const [activeShowcaseStone, setActiveShowcaseStone] = useState(0)
  const [isShowcasePaused, setIsShowcasePaused] = useState(false)
  const [prefersReducedMotion] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
  )

  useEffect(() => {
    if (isHeroPaused || prefersReducedMotion) {
      return undefined
    }

    const timerId = window.setTimeout(() => {
      setActiveHeroSlide(index => (index + 1) % heroSlides.length)
    }, 6500)

    return () => window.clearTimeout(timerId)
  }, [activeHeroSlide, isHeroPaused, prefersReducedMotion])

  useEffect(() => {
    if (isShowcasePaused || prefersReducedMotion || showcaseStones.length < 2) {
      return undefined
    }

    const timerId = window.setTimeout(() => {
      setActiveShowcaseStone(index => (index + 1) % showcaseStones.length)
    }, 5000)

    return () => window.clearTimeout(timerId)
  }, [activeShowcaseStone, isShowcasePaused, prefersReducedMotion])

  useEffect(() => {
    const activeThumbnail = document.querySelector('.showcase-slab-thumbnail.is-active')
    activeThumbnail?.scrollIntoView({ block: 'nearest', inline: 'nearest', behavior: prefersReducedMotion ? 'auto' : 'smooth' })
  }, [activeShowcaseStone, prefersReducedMotion])

  useEffect(() => {
    if (!showcaseStones.length) {
      return undefined
    }

    const nextStone = showcaseStones[(activeShowcaseStone + 1) % showcaseStones.length]
    const previousStone = showcaseStones[(activeShowcaseStone - 1 + showcaseStones.length) % showcaseStones.length]
    const links = [nextStone, previousStone].filter(Boolean).map(stone => {
      const image = new Image()
      image.src = stone.image
      image.decoding = 'async'
      return image
    })

    return () => {
      links.forEach(image => {
        image.onload = null
      })
    }
  }, [activeShowcaseStone])

  const changeHeroSlide = direction => {
    setActiveHeroSlide(index => (index + direction + heroSlides.length) % heroSlides.length)
  }

  return (
    <main className="home-showcase">
      <section
        className="showcase-hero"
        id="home"
        aria-labelledby="showcase-title"
        aria-roledescription="carousel"
        aria-label="Featured Classic Stone spaces"
        onMouseEnter={() => setIsHeroPaused(true)}
        onMouseLeave={() => setIsHeroPaused(false)}
        onFocusCapture={() => setIsHeroPaused(true)}
        onBlurCapture={event => {
          if (!event.currentTarget.contains(event.relatedTarget)) {
            setIsHeroPaused(false)
          }
        }}
      >
        {heroSlides.map((image, index) => (
          <img
            key={image}
            className={`showcase-hero-image${activeHeroSlide === index ? ' is-active' : ''}`}
            src={image}
            alt=""
            loading={index === 0 ? 'eager' : 'lazy'}
            aria-hidden="true"
          />
        ))}
        <div className="showcase-hero-shade" />
        <div className="showcase-hero-copy">
          <p className="showcase-eyebrow">Natural stone · Timeless design</p>
          <h1 id="showcase-title">Natural Stone.<br />Timeless Spaces.</h1>
          <p className="showcase-hero-description">
            Premium stone surfaces, custom cabinetry, and exceptional craftsmanship.
          </p>
          <a className="showcase-button" href="/stone-gallery">
            Explore Stone Gallery <span aria-hidden="true">→</span>
          </a>
        </div>
        <a className="showcase-scroll" href="#featured-projects">Discover Classic Stone</a>
        <div className="showcase-hero-controls" role="group" aria-label="Featured space controls">
          <span aria-live="polite" aria-atomic="true">
            {String(activeHeroSlide + 1).padStart(2, '0')} <i /> {String(heroSlides.length).padStart(2, '0')}
          </span>
          <button type="button" aria-label="Previous featured space" onClick={() => changeHeroSlide(-1)}>
            <svg viewBox="0 0 16 12" aria-hidden="true"><path d="M6 11 1 6l5-5M1 6h14" /></svg>
          </button>
          <button type="button" aria-label="Next featured space" onClick={() => changeHeroSlide(1)}>
            <svg viewBox="0 0 16 12" aria-hidden="true"><path d="m10 1 5 5-5 5m5-5H1" /></svg>
          </button>
        </div>
      </section>

      <section className="showcase-featured" id="featured-projects" aria-labelledby="featured-title">
        <div className="showcase-featured-copy">
          <p className="showcase-kicker">Featured projects</p>
          <h2 id="featured-title">Spaces made exceptional.</h2>
          <p>From elegant kitchens to luxurious baths, our work brings natural stone to life in extraordinary ways.</p>
          <a className="showcase-text-link" href="/gallery">View project <span aria-hidden="true">→</span></a>
        </div>
        <a className="showcase-featured-main showcase-image-link" href="/gallery" aria-label="Explore our kitchen and bath projects">
          <img
            src="/Inspiration Gallery/inverness-bristol-bay-bathroom-transitional-001-23_IG-1240x1240.avif"
            alt="Freestanding tub in an elegant stone bathroom"
            loading="lazy"
          />
        </a>
        <div className="showcase-featured-side">
          <a className="showcase-image-link" href="/gallery" aria-label="View a contemporary stone kitchen">
            <img
              src="/Inspiration Gallery/seacourt-kitchen-carter-dodd-001-24_IG-1240x1240.avif"
              alt="Contemporary kitchen featuring a stone island"
              loading="lazy"
            />
          </a>
          <a className="showcase-image-link" href="/gallery" aria-label="Browse more Classic Stone projects">
            <img
              src="/Inspiration Gallery/hermitage-wentwood-bar-kbd-karlisch-001-21_IG-1240x1240.avif"
              alt="Custom bar with natural stone surfaces"
              loading="lazy"
            />
          </a>
        </div>
      </section>

      <section className="showcase-stones" id="stone-collection" aria-labelledby="stones-title">
        <div className="showcase-stones-copy">
          <p className="showcase-kicker">The stone collection</p>
          <h2 id="stones-title">Discover the beauty of stone.</h2>
          <p>Explore our curated selection of marble, quartzite, quartz, and granite.</p>
          <a className="showcase-outline-link" href="/stone-gallery">Explore stone gallery <span aria-hidden="true">→</span></a>
        </div>
        <div
          className="showcase-slab-board"
          aria-label="Featured stone slabs"
          onMouseEnter={() => setIsShowcasePaused(true)}
          onMouseLeave={() => setIsShowcasePaused(false)}
          onFocusCapture={() => setIsShowcasePaused(true)}
          onBlurCapture={event => {
            if (!event.currentTarget.contains(event.relatedTarget)) {
              setIsShowcasePaused(false)
            }
          }}
        >
          <img
            className="showcase-slab-room"
            src="/showroom-samples/gallery.webp"
            alt=""
            aria-hidden="true"
          />
          <div className="showcase-slab-sconces" aria-hidden="true">
            <span />
            <span />
            <span />
          </div>
          <img
            key={showcaseStones[activeShowcaseStone].name}
            className="showcase-slab-main"
            src={showcaseStones[activeShowcaseStone].image}
            alt={`${showcaseStones[activeShowcaseStone].name} natural stone slab`}
            loading="eager"
            decoding="sync"
            fetchPriority="high"
            draggable="false"
          />
          <button
            type="button"
            className="showcase-slab-arrow showcase-slab-arrow-prev"
            aria-label="Previous stone slab"
            onClick={() => setActiveShowcaseStone(index => (index - 1 + showcaseStones.length) % showcaseStones.length)}
          >
            <svg viewBox="0 0 16 12" aria-hidden="true"><path d="M6 11 1 6l5-5M1 6h14" /></svg>
          </button>
          <button
            type="button"
            className="showcase-slab-arrow showcase-slab-arrow-next"
            aria-label="Next stone slab"
            onClick={() => setActiveShowcaseStone(index => (index + 1) % showcaseStones.length)}
          >
            <svg viewBox="0 0 16 12" aria-hidden="true"><path d="m10 1 5 5-5 5m5-5H1" /></svg>
          </button>
          <div className="showcase-slab-thumbnails" role="tablist" aria-label="Choose a featured stone">
            {showcaseStones.map((stone, index) => (
              <button
                key={stone.name}
                type="button"
                className={`showcase-slab-thumbnail${activeShowcaseStone === index ? ' is-active' : ''}`}
                onClick={() => setActiveShowcaseStone(index)}
                role="tab"
                aria-selected={activeShowcaseStone === index}
                aria-label={`View ${stone.name}`}
              >
                <img src={stone.image} alt="" loading="lazy" />
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="showcase-vanity" id="custom-vanities" aria-labelledby="vanity-title">
        <div className="showcase-vanity-copy">
          <p className="showcase-kicker">Custom stone vanities</p>
          <h2 id="vanity-title">Designed for your<br />bathroom. Built for you.</h2>
          <p>Choose your stone, basin, edge profile, and proportions for a vanity made to fit your space beautifully.</p>
          <a className="showcase-dark-link" href="/vanities">Explore custom vanities <span aria-hidden="true">→</span></a>
        </div>
        <a className="showcase-vanity-image showcase-image-link" href="/vanities" aria-label="Explore custom stone vanities">
          <img
            src="/vanity-images/vanity-fluted-travertine.png"
            alt="Fluted travertine custom stone vanity"
            loading="lazy"
          />
        </a>
        <div className="showcase-vanity-types" aria-label="Vanity styles">
          <a href="/vanities">
            <img
              src="/vanity-images/vanity-fluted-travertine.png"
              alt="Fluted Travertine vanity with a sculpted stone cabinet"
              loading="lazy"
            />
            <strong>Fluted Travertine</strong>
          </a>
          <a href="/vanities">
            <img
              src="/vanity-images/vanity-carrara-console.png"
              alt="Carrara Console vanity with decorative legs"
              loading="lazy"
            />
            <strong>Carrara Console</strong>
          </a>
          <a href="/vanities">
            <img
              src="/vanity-images/vanity-calacatta-viola.png"
              alt="Calacatta Viola floating vanity"
              loading="lazy"
            />
            <strong>Calacatta Viola</strong>
          </a>
        </div>
      </section>

      <section className="showcase-cabinetry" id="services" aria-labelledby="cabinetry-title">
        <a className="showcase-cabinetry-image showcase-image-link" href="/schedule" aria-label="Discuss a custom cabinetry project">
          <img
            src="/Kitchen island design/0.4.jpg"
            alt="Custom cabinetry and a sculpted natural stone kitchen island"
            loading="lazy"
          />
        </a>
        <div className="showcase-cabinetry-copy">
          <p className="showcase-kicker">Cabinetry &amp; interiors</p>
          <h2 id="cabinetry-title">Beautifully designed.<br />Thoughtfully finished.</h2>
          <p>Thoughtful cabinetry, finishes, and details designed to complement your stone surfaces.</p>
          <a className="showcase-dark-link" href="/cabinetry">Plan your cabinetry <span aria-hidden="true">→</span></a>
        </div>
      </section>

      <section className="showcase-craft" aria-labelledby="craft-title">
        <div className="showcase-craft-copy">
          <p className="showcase-kicker">Our craftsmanship</p>
          <h2 id="craft-title">From slab selection<br />to final installation.</h2>
          <p>Our in-house team brings precision and care to every detail.</p>
          <a className="showcase-text-link" href="/stone-gallery">Learn more <span aria-hidden="true">→</span></a>
        </div>
        <div className="showcase-craft-media">
          <video
            src="/Hero video/Generated Video July 24, 2026 - 10_23PM.mp4"
            poster="/Kitchen island design/0.4.jpg"
            autoPlay={!prefersReducedMotion}
            muted
            loop
            playsInline
            preload={prefersReducedMotion ? 'none' : 'auto'}
            controls
            aria-label="Watch our stone fabrication video"
          />
        </div>
      </section>

      <section className="showcase-inspiration" id="about" aria-labelledby="inspiration-title">
        <div className="showcase-inspiration-copy">
          <p className="showcase-kicker">Inspiration</p>
          <h2 id="inspiration-title">Ideas worth living in.</h2>
          <p>Explore inspiring spaces featuring natural stone.</p>
          <Link className="showcase-text-link" to="/gallery#inspiration-gallery">
            View inspiration <span aria-hidden="true">→</span>
          </Link>
        </div>
        <div className="showcase-inspiration-grid">
          {inspirationImages.map(image => (
            <Link className="showcase-image-link" to="/gallery#inspiration-gallery" key={image.src}>
              <img src={image.src} alt={image.alt} loading="lazy" />
            </Link>
          ))}
        </div>
        <div className="showcase-contact">
          <p className="showcase-kicker">Let’s create something lasting</p>
          <h2>Your vision.<br />Our craftsmanship.</h2>
          <a className="showcase-phone" href="tel:+12022270788">(202) 227-0788</a>
          <a className="showcase-button" href="/schedule">Contact us <span aria-hidden="true">→</span></a>
        </div>
      </section>
    </main>
  )
}
