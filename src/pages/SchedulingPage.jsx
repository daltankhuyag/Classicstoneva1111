import Seo from '../components/Seo'
import { getPageSeo } from '../data/seo'
import Scheduler from '../components/Scheduler'

export default function SchedulingPage() {
  const pageSeo = getPageSeo('/schedule')

  return (
    <>
      <Seo title={pageSeo.title} description={pageSeo.description} path={pageSeo.path} />
      <div className="fp-page-banner">
        <div className="container">
          <p className="section-label">Classic Stone</p>
          <h1 className="fp-page-banner-title">Free Countertop Quote</h1>
          <p className="fp-page-banner-sub">
            Tell us a little about your countertop project. Our team will follow up with
            pricing and the next available consultation.
          </p>
        </div>
      </div>
      <section className="sc-page-section">
        <div className="container">
          <Scheduler />
        </div>
      </section>
    </>
  )
}
