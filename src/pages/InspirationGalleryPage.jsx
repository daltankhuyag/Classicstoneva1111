import { useEffect, useState } from 'react'
import Seo from '../components/Seo'
import { getPageSeo } from '../data/seo'
import INSPIRATION_PHOTOS from '../data/inspirationPhotos'

export default function InspirationGalleryPage() {
  const pageSeo = getPageSeo('/inspiration-gallery')
  const [selectedInspiration, setSelectedInspiration] = useState(null)

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' })
  }, [])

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

  return (
    <>
      <Seo title={pageSeo.title} description={pageSeo.description} path={pageSeo.path} />
      <div className="fp-page-banner">
        <div className="container">
          <h1 className="fp-page-banner-title">Inspiration Gallery</h1>
          <p className="fp-page-banner-sub">
            Stone and cabinetry ideas for kitchens, bathrooms, living rooms, bars,
            and timeless finished spaces.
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
            <p className="section-label">Explore the Possibilities</p>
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
                  <img src={photo.image} alt={photo.alt} loading="lazy" />
                </span>
                <span className="salon-inspiration-caption">
                  <span className="salon-inspiration-index">
                    {String(index + 1).padStart(2, '0')} / {String(INSPIRATION_PHOTOS.length).padStart(2, '0')}
                  </span>
                  <span className="salon-inspiration-title">{photo.title}</span>
                </span>
              </button>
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
