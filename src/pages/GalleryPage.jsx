import { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'
import Seo from '../components/Seo'
import { getPageSeo } from '../data/seo'
import PROJECT_PHOTOS from '../data/projectPhotos'
import INSPIRATION_PHOTOS from '../data/inspirationPhotos'

export default function GalleryPage() {
  const location = useLocation()
  const pageSeo = getPageSeo('/gallery')
  const [selectedInspiration, setSelectedInspiration] = useState(null)

  useEffect(() => {
    if (!selectedInspiration) {
      return undefined
    }

    const handleKeyDown = event => {
      if (event.key === 'Escape') {
        setSelectedInspiration(null)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [selectedInspiration])

  useEffect(() => {
    if (!location.hash) {
      return
    }

    const frameId = window.requestAnimationFrame(() => {
      const target = document.getElementById(location.hash.slice(1))
      target?.scrollIntoView({ behavior: 'auto', block: 'start' })
    })

    return () => window.cancelAnimationFrame(frameId)
  }, [location.hash])

  return (
    <>
      <Seo title={pageSeo.title} description={pageSeo.description} path={pageSeo.path} />
      <div className="fp-page-banner">
        <div className="container">
          <h1 className="fp-page-banner-title">Gallery</h1>
          <p className="fp-page-banner-sub">
            Browse recent Classic Stone project work across restaurants, kitchens,
            hospitality spaces, and custom stone installations completed in Virginia.
          </p>
        </div>
      </div>

      <section
        className="inspiration-gallery-section"
        id="inspiration-gallery"
        aria-labelledby="inspiration-gallery-title"
      >
        <div className="container">
          <div className="inspiration-gallery-head">
            <p className="section-label">Inspiration Gallery</p>
            <h2 className="section-title" id="inspiration-gallery-title">Stone and cabinetry ideas for your space.</h2>
            <div className="divider" />
            <p className="inspiration-gallery-intro">
              Explore kitchen, bathroom, living room, and bar inspiration featuring natural stone,
              cabinetry, and timeless finishes.
            </p>
          </div>
          <div className="salon-inspiration-gallery" aria-label="Inspiration images">
            {INSPIRATION_PHOTOS.map((photo, index) => (
              <button
                key={photo.image}
                type="button"
                className="salon-inspiration-frame"
                aria-label={`View full image: ${photo.title}`}
                onClick={() => setSelectedInspiration(photo)}
              >
                <span className="salon-inspiration-mat">
                  <img
                    src={photo.image}
                    alt={photo.alt}
                    loading="lazy"
                  />
                </span>
                <span className="salon-inspiration-caption">
                  <span className="salon-inspiration-index">{String(index + 1).padStart(2, '0')} / {String(INSPIRATION_PHOTOS.length).padStart(2, '0')}</span>
                  <span className="salon-inspiration-title">{photo.title}</span>
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>

      <section
        className="inspiration-gallery-section project-portfolio-section"
        id="project-portfolio"
        aria-labelledby="project-portfolio-title"
      >
        <div className="container">
          <div className="inspiration-gallery-head">
            <p className="section-label">Our Projects</p>
            <h2 className="section-title" id="project-portfolio-title">Craftsmanship in the spaces we create.</h2>
            <div className="divider" />
            <p className="inspiration-gallery-intro">
              Explore completed stone installations for restaurants and businesses across Northern Virginia.
            </p>
          </div>
          <div className="inspiration-gallery-grid">
            {PROJECT_PHOTOS.map(project => (
              <figure key={project.image} className="inspiration-gallery-card">
                <img
                  src={project.image}
                  alt={project.alt}
                  className="inspiration-gallery-image"
                  loading="lazy"
                />
                <figcaption className="inspiration-gallery-caption">{project.title}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>
      {selectedInspiration && (
        <div
          className="inspiration-gallery-modal-overlay"
          role="dialog"
          aria-modal="true"
          aria-label={selectedInspiration.title}
          onMouseDown={event => {
            if (event.target === event.currentTarget) {
              setSelectedInspiration(null)
            }
          }}
        >
          <div className="inspiration-gallery-modal">
            <button
              type="button"
              className="inspiration-gallery-modal-close"
              aria-label="Close inspiration image"
              onClick={() => setSelectedInspiration(null)}
            >
              ×
            </button>
            <img
              src={selectedInspiration.image}
              alt={selectedInspiration.alt}
              className="inspiration-gallery-modal-image"
            />
            <p className="inspiration-gallery-modal-caption">{selectedInspiration.title}</p>
          </div>
        </div>
      )}
    </>
  )
}
