import { useEffect, useRef, useState } from 'react'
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

const heroMaterials = [
  {
    id: 'marble',
    name: 'Marble',
    type: 'Natural stone',
    tagline: 'Expressive movement',
    image: '/material-gallery/marble.jpg',
    alt: 'White marble with expressive charcoal and gold veins',
    description: 'A timeless surface defined by expressive mineral veining and variation from slab to slab.',
    character: 'Distinctive veining',
    applications: 'Vanities, islands, wall features',
    fallback: '#c3beb2',
  },
  {
    id: 'quartzite',
    name: 'Quartzite',
    type: 'Natural stone',
    tagline: 'Crystalline depth',
    image: '/material-gallery/quartzite.jpg',
    alt: 'Beige and ivory quartzite with layered mineral texture',
    description: 'Layered crystalline movement, with subtle mineral detail and a palette ranging from warm neutrals to dramatic color.',
    character: 'Crystalline, layered movement',
    applications: 'Countertops, islands, backsplash',
    fallback: '#d7c5a5',
  },
  {
    id: 'quartz',
    name: 'Quartz',
    type: 'Engineered surface',
    tagline: 'Refined consistency',
    image: '/material-gallery/quartz.jpg',
    alt: 'Light engineered quartz with delicate veins',
    description: 'A controlled stone-inspired surface aesthetic, ranging from understated solids to finely detailed veins.',
    character: 'Consistent, refined patterns',
    applications: 'Countertops, vanities, backsplash',
    fallback: '#e5e4de',
  },
  {
    id: 'soapstone',
    name: 'Soapstone',
    type: 'Natural stone',
    tagline: 'Soft, quiet texture',
    image: '/material-gallery/soapstone.jpg',
    alt: 'Deep gray-green soapstone with white veining',
    description: 'A quiet, tactile material with a rich dark palette and subtle natural markings.',
    character: 'Muted, soft visual texture',
    applications: 'Countertops, sinks, hearths',
    fallback: '#414b44',
  },
  {
    id: 'terrazzo',
    name: 'Terrazzo',
    type: 'Composite surface',
    tagline: 'A rhythm of fragments',
    image: '/material-gallery/terrazzo.jpg',
    alt: 'Off-white terrazzo with dark and terracotta stone chips',
    description: 'An expressive composition of stone fragments in a continuous matrix, offering playful scale and color combinations.',
    character: 'Decorative aggregate chips',
    applications: 'Vanities, counters, wall features',
    fallback: '#e5e0d0',
  },
]

export default function HomeShowcase() {
  const [activeHeroMaterialId, setActiveHeroMaterialId] = useState('marble')
  const [heroLayout, setHeroLayout] = useState('focus')
  const [heroZoom, setHeroZoom] = useState(1)
  const [activeShowcaseStone, setActiveShowcaseStone] = useState(0)
  const [isShowcasePaused, setIsShowcasePaused] = useState(false)
  const [prefersReducedMotion] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
  )
  const heroDialogRef = useRef(null)
  const heroTileRefs = useRef([])
  const showcaseThumbnailsRef = useRef(null)

  useEffect(() => {
    if (isShowcasePaused || prefersReducedMotion || showcaseStones.length < 2) {
      return undefined
    }

    const timerId = window.setTimeout(() => {
      setActiveShowcaseStone(index => (index + 1) % showcaseStones.length)
    }, 9000)

    return () => window.clearTimeout(timerId)
  }, [activeShowcaseStone, isShowcasePaused, prefersReducedMotion])

  useEffect(() => {
    const thumbnails = showcaseThumbnailsRef.current
    const activeThumbnail = thumbnails?.querySelector('.showcase-slab-thumbnail.is-active')

    if (!thumbnails || !activeThumbnail) {
      return
    }

    const containerBounds = thumbnails.getBoundingClientRect()
    const thumbnailBounds = activeThumbnail.getBoundingClientRect()
    const offset = thumbnailBounds.left < containerBounds.left
      ? thumbnailBounds.left - containerBounds.left
      : Math.max(0, thumbnailBounds.right - containerBounds.right)

    if (offset !== 0) {
      thumbnails.scrollTo({ left: thumbnails.scrollLeft + offset, behavior: prefersReducedMotion ? 'auto' : 'smooth' })
    }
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

  const activeHeroMaterial = heroMaterials.find(material => material.id === activeHeroMaterialId) || heroMaterials[0]

  const handleHeroTileKeyDown = (event, index) => {
    if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') {
      return
    }

    event.preventDefault()
    const direction = event.key === 'ArrowRight' ? 1 : -1
    const nextIndex = (index + direction + heroMaterials.length) % heroMaterials.length
    setActiveHeroMaterialId(heroMaterials[nextIndex].id)
    heroTileRefs.current[nextIndex]?.focus()
  }

  const openHeroTexture = () => {
    setHeroZoom(1)
    heroDialogRef.current?.showModal()
  }

  return (
    <main className="home-showcase">
      <section
        className="showcase-hero material-hero"
        id="home"
        aria-labelledby="material-hero-title"
      >
        <div className="material-hero-inner">
          <div className="material-hero-heading">
            <div className="material-hero-title-wrap">
              <h1 id="material-hero-title">Material <em>in its purest form.</em></h1>
            </div>
            <div className="material-hero-heading-side">
              <p>Explore the character of stone, from natural veining to modern composite surfaces.</p>
              <div className="material-mode-switch" role="group" aria-label="Gallery layout">
                {['focus', 'grid'].map(mode => (
                  <button
                    key={mode}
                    type="button"
                    className={`material-mode${heroLayout === mode ? ' is-active' : ''}`}
                    onClick={() => setHeroLayout(mode)}
                    aria-pressed={heroLayout === mode}
                  >
                    {mode === 'focus' ? 'Focus' : 'Gallery'}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="material-collection" aria-label="Material categories">
            <div className="material-tiles" data-mode={heroLayout}>
              {heroMaterials.map((material, index) => (
                <button
                  key={material.id}
                  ref={element => { heroTileRefs.current[index] = element }}
                  type="button"
                  className={`material-tile${activeHeroMaterialId === material.id ? ' is-selected' : ''}`}
                  style={{ '--tile-index': index, '--tile-fallback': material.fallback }}
                  onClick={() => setActiveHeroMaterialId(material.id)}
                  onKeyDown={event => handleHeroTileKeyDown(event, index)}
                  aria-pressed={activeHeroMaterialId === material.id}
                  aria-label={`Explore ${material.name}`}
                >
                  <img src={material.image} alt={material.alt} draggable="false" loading={index === 0 ? 'eager' : 'lazy'} />
                  <span className="material-tile-shade" />
                  <span className="material-tile-info">
                    <span className="material-tile-type">{material.type}</span>
                    <span className="material-tile-name">{material.name}</span>
                    <span className="material-tile-tagline">{material.tagline}</span>
                  </span>
                  <span className="material-tile-icon" aria-hidden="true">+</span>
                </button>
              ))}
            </div>
            <div className="material-gallery-footer">
              <p>Select a material to discover its character.</p>
              <span>Illustrative stone textures</span>
            </div>
          </div>

          <section className="material-detail" aria-live="polite" aria-labelledby="material-detail-title">
            <div className="material-detail-image">
              <img key={activeHeroMaterial.id} src={activeHeroMaterial.image} alt={`${activeHeroMaterial.name} texture`} />
            </div>
            <div className="material-detail-copy">
              <p className="material-detail-type">{activeHeroMaterial.type}</p>
              <h2 id="material-detail-title">{activeHeroMaterial.name}</h2>
              <p className="material-detail-description">{activeHeroMaterial.description}</p>
              <dl>
                <div>
                  <dt>Surface character</dt>
                  <dd>{activeHeroMaterial.character}</dd>
                </div>
                <div>
                  <dt>Common applications</dt>
                  <dd>{activeHeroMaterial.applications}</dd>
                </div>
              </dl>
              <button type="button" className="material-inspect-button" onClick={openHeroTexture}>Inspect texture</button>
            </div>
          </section>
        </div>

        <dialog
          ref={heroDialogRef}
          className="material-viewer"
          aria-labelledby="material-viewer-title"
          onClick={event => {
            if (event.target === event.currentTarget) {
              heroDialogRef.current?.close()
            }
          }}
        >
          <div className="material-viewer-header">
            <div>
              <h2 id="material-viewer-title">{activeHeroMaterial.name}</h2>
              <span>Illustrative texture</span>
            </div>
            <button type="button" aria-label="Close texture viewer" onClick={() => heroDialogRef.current?.close()}>×</button>
          </div>
          <div className="material-viewer-image">
            <img src={activeHeroMaterial.image} alt={`${activeHeroMaterial.name} texture detail`} style={{ transform: `scale(${heroZoom})` }} />
          </div>
          <label className="material-viewer-zoom">
            Texture zoom
            <input type="range" min="1" max="3" step="0.1" value={heroZoom} onChange={event => setHeroZoom(Number(event.target.value))} />
          </label>
        </dialog>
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
          <div ref={showcaseThumbnailsRef} className="showcase-slab-thumbnails" role="tablist" aria-label="Choose a featured stone">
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
          <Link className="showcase-text-link" to="/inspiration-gallery">
            View inspiration <span aria-hidden="true">→</span>
          </Link>
        </div>
        <div className="showcase-inspiration-grid">
          {inspirationImages.map(image => (
            <Link className="showcase-image-link" to="/inspiration-gallery" key={image.src}>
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
