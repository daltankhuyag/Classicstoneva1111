import Seo from '../components/Seo'
import { getPageSeo } from '../data/seo'

const PACKAGES = [
  {
    name: 'Essential',
    description: 'A reliable and budget-friendly choice for everyday living.',
    price: '$39',
    image: '/Granite.jpg',
    tone: 'light',
    features: ['Select granite & quartz', '3 cm thickness', 'Standard color selection', 'Eased edge profile'],
  },
  {
    name: 'Signature',
    description: 'Premium materials, beautiful veining, and customized fabrication.',
    price: '$59',
    image: '/Quartz/Calacatta Gold.jpg',
    tone: 'warm',
    popular: true,
    features: ['Premium quartz', '3 cm thickness', 'Expanded color selection', 'Eased or beveled edge profile'],
  },
  {
    name: 'Luxury',
    description: 'Exclusive materials and exceptional craftsmanship for high-end homes.',
    price: '$89',
    image: '/Quartz/Statuario Picasso.JPG',
    tone: 'dark',
    features: ['Designer quartz & select quartzite', '3 cm thickness', 'Exclusive color selection', 'Premium edge options'],
  },
]

const INCLUDED = [
  ['◎', 'Field', 'Measurement'],
  ['◫', 'Custom', 'Fabrication'],
  ['⚙', 'Professional', 'Installation'],
  ['⌁', 'Standard', 'Sink Cutout'],
  ['…', 'Design', 'Consultation'],
]

const UPGRADES = [
  ['Countertop Removal', '$8/sq. ft.'],
  ['Mitered Edge', 'From $45/lineal ft.'],
  ['Waterfall Island', 'From $750/side'],
  ['Undermount Kitchen Sink', 'From $750'],
  ['Additional Sink Cutout', '$150'],
  ['Cooktop Cutout', '$125'],
]

const CABINET_PACKAGES = [
  {
    name: 'Essential',
    description: 'Affordable and stylish cabinetry for everyday kitchens.',
    price: '$2,499',
    image: '/Kitchen island design/0.2.jpg',
    tone: 'light',
    features: ['Stock cabinets', 'Shaker styles', 'Plywood construction', 'Soft-close doors & drawers', 'Free 3D kitchen design', 'Detailed cabinet drawings included'],
  },
  {
    name: 'Signature',
    description: 'Premium cabinetry with expanded styles and finishes.',
    price: '$4,499',
    image: '/Kitchen island design/0.3.jpg',
    tone: 'warm',
    popular: true,
    features: ['Premium stock cabinets', 'Expanded styles and finishes', 'Premium plywood construction', 'Soft-close doors & drawers', 'Free 3D kitchen design', 'Upgraded hardware selection', 'Detailed cabinet drawings included'],
  },
  {
    name: 'Luxury',
    description: 'Semi-custom cabinets for a refined, high-end kitchen.',
    price: '$7,999',
    image: '/Kitchen island design/0.4.jpg',
    tone: 'dark',
    features: ['Semi-custom cabinets', 'Designer hardware', 'Soft-close doors & drawers', 'Designer face frame or soft-close', 'Premium finish options', 'Free 3D kitchen design', 'Detailed cabinet drawings included'],
  },
]

const CABINET_UPGRADES = [
  ['Professional installation', '$1,499'],
  ['Existing cabinet removal', '$499'],
  ['Crown molding', '$199'],
  ['Full-extension cabinet slides', '$249'],
  ['Pull-out shelves', '$149'],
  ['Custom kitchen island', '$899'],
  ['Pantry cabinet', '$599'],
  ['Decorative end panels', '$149'],
  ['Glass cabinet doors', '$399'],
]

export default function DealsPage() {
  const pageSeo = getPageSeo('/deals')

  return (
    <>
      <Seo title={pageSeo.title} description={pageSeo.description} path={pageSeo.path} />
      <main className="deals-page">
        <section className="deals-hero">
          <img src="/Kitchen island design/0.1.jpg" alt="Classic Stone custom marble countertop kitchen" />
          <div className="deals-hero-overlay" />
          <div className="deals-hero-copy">
            <p>Classic Stone</p>
            <span>Countertops</span>
            <h1>Countertop<br />Packages</h1>
          </div>
        </section>

        <section className="deals-packages-section" aria-label="Countertop packages">
          <div className="deals-package-grid">
            {PACKAGES.map((item) => (
              <article className={`deals-package deals-package--${item.tone}`} key={item.name}>
                {item.popular && <span className="deals-popular">Most popular</span>}
                <div className="deals-package-heading">
                  <h2>{item.name}</h2>
                  <p>{item.description}</p>
                </div>
                <img className="deals-package-image" src={item.image} alt={`${item.name} countertop package`} />
                <div className="deals-package-body">
                  <p className="deals-from">From</p>
                  <p className="deals-price"><strong>{item.price}</strong><span>/sq. ft.</span></p>
                  <ul>
                    {item.features.map((feature) => (
                      <li key={feature}><span aria-hidden="true">✓</span>{feature}</li>
                    ))}
                  </ul>
                  <a href="/schedule" className="deals-card-link">Choose {item.name}</a>
                </div>
              </article>
            ))}
          </div>

          <div className="deals-details-grid">
            <div className="deals-includes">
              <h2>All Packages Include</h2>
              <div className="deals-includes-grid">
                {INCLUDED.map(([icon, title, subtitle]) => (
                  <div className="deals-included-item" key={title}>
                    <span className="deals-included-icon" aria-hidden="true">{icon}</span>
                    <strong>{title}</strong>
                    <span>{subtitle}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="deals-upgrades">
              <h2>Optional Upgrades</h2>
              <dl>
                {UPGRADES.map(([name, price]) => (
                  <div key={name}>
                    <dt><span aria-hidden="true">✓</span>{name}</dt>
                    <dd>{price}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>

          <div className="deals-actions">
            <a className="deals-estimate" href="/schedule">Request a <strong>Free Estimate</strong><span aria-hidden="true">›</span></a>
            <a href="tel:+12022270788">(202) 227-0788</a>
            <a href="mailto:classicstoneva@gmail.com">classicstoneva@gmail.com</a>
            <a href="/">www.classicstoneva.com</a>
          </div>
        </section>

        <section className="cabinet-deals-section" aria-label="Cabinet packages">
          <div className="cabinet-deals-hero">
            <img src="/Kitchen island design/0.5.jpg" alt="Classic Stone custom cabinetry kitchen" />
            <div className="cabinet-deals-hero-overlay" />
            <div className="cabinet-deals-hero-copy">
              <p>Classic Stone</p>
              <span>Cabinets</span>
              <h2>Cabinet Packages</h2>
              <div>Three options to fit your style, project, and budget.</div>
            </div>
          </div>

          <div className="cabinet-deals-packages">
            <div className="deals-package-grid">
              {CABINET_PACKAGES.map((item) => (
                <article className={`deals-package cabinet-package deals-package--${item.tone}`} key={item.name}>
                  {item.popular && <span className="deals-popular">Most popular</span>}
                  <div className="deals-package-heading">
                    <h2>{item.name}</h2>
                    <p>{item.description}</p>
                  </div>
                  <img className="deals-package-image" src={item.image} alt={`${item.name} cabinet package`} />
                  <div className="deals-package-body">
                    <p className="deals-from">Starting at</p>
                    <p className="deals-price"><strong>{item.price}</strong></p>
                    <ul>
                      {item.features.map((feature) => (
                        <li key={feature}><span aria-hidden="true">✓</span>{feature}</li>
                      ))}
                    </ul>
                    <a href="/cabinetry" className="cabinet-package-link">Explore cabinets</a>
                  </div>
                </article>
              ))}
            </div>

            <div className="cabinet-upgrades">
              <h2>Optional Upgrades</h2>
              <div className="cabinet-upgrades-grid">
                {CABINET_UPGRADES.map(([name, price]) => (
                  <div key={name}>
                    <span aria-hidden="true">✓</span>
                    <strong>{name}</strong>
                    <b>{price}</b>
                  </div>
                ))}
              </div>
              <p>Starting price is for base cabinet layouts with standard 10' x 10' kitchen cabinet planning. Installation is additional.</p>
            </div>

            <div className="cabinet-deals-benefits">
              <div><span aria-hidden="true">▦</span><strong>Free</strong><small>Estimate</small></div>
              <div><span aria-hidden="true">3D</span><strong>Free</strong><small>3D Design</small></div>
              <div><span aria-hidden="true">▧</span><strong>Detailed</strong><small>Drawings</small></div>
              <div><span aria-hidden="true">✓</span><strong>Quality</strong><small>Craftsmanship</small></div>
              <div><span aria-hidden="true">⌁</span><strong>Expert</strong><small>Installation</small></div>
            </div>

            <div className="cabinet-deals-footer">
              <a href="tel:+12022270788"><span aria-hidden="true">☎</span>202-227-0788</a>
              <a href="mailto:classicstoneva@gmail.com"><span aria-hidden="true">✉</span>classicstoneva@gmail.com</a>
              <a href="/"><span aria-hidden="true">◉</span>www.classicstoneva.com</a>
              <span><span aria-hidden="true">◆</span>Serving Northern Virginia</span>
            </div>
          </div>
        </section>

        <div className="renovation-deals-row">
        <section className="bathroom-deals-section" aria-label="Bathroom renovation package">
          <div className="bathroom-deals-layout">
            <div className="bathroom-deals-panel">
              <p>Classic Stone</p>
              <span>Remodeling &amp; Renovation</span>
              <h2>Bathroom<br />Renovation</h2>
              <h3>Transform Your Bathroom with<br />Modern Design, Premium Materials,<br />and Exceptional Craftsmanship.</h3>
              <div className="bathroom-services">
                <strong>Our Bathroom Renovation Services</strong>
                <ul>
                  <li>Complete bathroom remodeling</li>
                  <li>Custom vanity cabinets</li>
                  <li>Quartz and granite vanity tops</li>
                  <li>Walk-in shower renovations</li>
                  <li>Floor and wall tile installation</li>
                  <li>Bathtub replacement</li>
                  <li>Custom glass shower enclosures</li>
                  <li>Modern lighting and fixtures</li>
                </ul>
              </div>
            </div>

            <div className="bathroom-deals-gallery">
              <img
                className="bathroom-deals-main"
                src="/Inspiration Gallery/southport-bathroom-gisele-parra-jennifer-kizzee-001-25_IG-1240x1240.avif"
                alt="Luxury remodeled bathroom"
              />
              <img
                src="/Inspiration Gallery/portrush-matte-bathroom-dodd-004-25_IG-1240x1240.avif"
                alt="Modern bathroom shower"
              />
              <img
                src="/Inspiration Gallery/macbeth-bathroom-design-001-24_IG-1240x1240.avif"
                alt="Bathroom vanity renovation"
              />
            </div>
          </div>

          <div className="bathroom-deals-benefits">
            <h2>Why Choose<br /><strong>Classic Stone?</strong></h2>
            <div><span aria-hidden="true">◎</span><strong>Quality</strong><small>Materials</small></div>
            <div><span aria-hidden="true">≋</span><strong>Competitive</strong><small>Pricing</small></div>
            <div><span aria-hidden="true">◇</span><strong>Custom</strong><small>Designs</small></div>
            <div><span aria-hidden="true">♢</span><strong>Professional</strong><small>Installation</small></div>
          </div>

          <div className="bathroom-deals-footer">
            <a className="bathroom-estimate" href="/schedule">Contact Us Today for a <strong>FREE ESTIMATE</strong><span aria-hidden="true">›</span></a>
            <a href="tel:+12022270788"><span aria-hidden="true">☎</span>202-227-0788</a>
            <a href="mailto:classicstoneva@gmail.com"><span aria-hidden="true">✉</span>classicstoneva@gmail.com</a>
            <a href="/"><span aria-hidden="true">◉</span>www.classicstoneva.com</a>
          </div>
          <p className="bathroom-deals-location"><span aria-hidden="true">◆</span>Serving Northern Virginia</p>
        </section>

        <section className="kitchen-deals-section" aria-label="Kitchen renovation package">
          <div className="kitchen-deals-layout">
            <div className="kitchen-deals-panel">
              <p>Classic Stone</p>
              <span>Remodeling &amp; Renovation</span>
              <h2>Kitchen<br />Renovation</h2>
              <h3>Design · Build · Install</h3>
              <h4>Create a beautiful, functional, and lasting kitchen with our expert renovation services</h4>
              <div className="kitchen-services">
                <strong>Our Kitchen Renovation Services</strong>
                <ul>
                  <li>Custom kitchen remodeling</li>
                  <li>Cabinet design, supply &amp; installation</li>
                  <li>Quartz &amp; granite countertops</li>
                  <li>Kitchen island design &amp; build</li>
                  <li>Backsplash &amp; wall tile installation</li>
                  <li>Lighting &amp; fixture upgrades</li>
                  <li>Flooring installation</li>
                  <li>Full project management</li>
                </ul>
              </div>
            </div>

            <div className="kitchen-deals-gallery">
              <img
                className="kitchen-deals-main"
                src="/Kitchen island design/0.1.jpg"
                alt="Luxury kitchen renovation"
              />
              <img src="/Kitchen island design/0.2.jpg" alt="Custom kitchen cabinets" />
              <img src="/Kitchen island design/0.3.jpg" alt="Kitchen island and stone countertops" />
            </div>
          </div>

          <div className="kitchen-deals-benefits">
            <h2>Why Choose<br /><strong>Classic Stone?</strong></h2>
            <div><span aria-hidden="true">◎</span><strong>Quality</strong><small>Materials</small></div>
            <div><span aria-hidden="true">▣</span><strong>Custom</strong><small>Designs</small></div>
            <div><span aria-hidden="true">◇</span><strong>Premium</strong><small>Cabinets</small></div>
            <div><span aria-hidden="true">⚙</span><strong>Expert</strong><small>Installation</small></div>
            <div><span aria-hidden="true">◎</span><strong>Full Project</strong><small>Management</small></div>
          </div>

          <div className="kitchen-deals-footer">
            <a className="kitchen-estimate" href="/schedule">Contact Us Today for a <strong>FREE ESTIMATE</strong><span aria-hidden="true">›</span></a>
            <a href="tel:+12022270788"><span aria-hidden="true">☎</span>202-227-0788</a>
            <a href="mailto:classicstoneva@gmail.com"><span aria-hidden="true">✉</span>classicstoneva@gmail.com</a>
            <a href="/"><span aria-hidden="true">◉</span>www.classicstoneva.com</a>
          </div>
          <p className="kitchen-deals-location"><span aria-hidden="true">◆</span>Serving Northern Virginia</p>
        </section>
        </div>
      </main>
    </>
  )
}
