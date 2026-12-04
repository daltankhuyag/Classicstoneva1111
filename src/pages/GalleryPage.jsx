import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import Seo from '../components/Seo'
import { getPageSeo } from '../data/seo'
import PROJECT_PHOTOS from '../data/projectPhotos'

export default function GalleryPage() {
  const location = useLocation()
  const pageSeo = getPageSeo('/gallery')

  useEffect(() => {
    if (!location.hash) {
      return
    }

    const target = document.getElementById(location.hash.slice(1))
    target?.scrollIntoView({ behavior: 'auto', block: 'start' })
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
    </>
  )
}
