import { useState } from 'react'

const PACKAGES = ['Essential - from $39/sq. ft.', 'Signature - from $59/sq. ft.', 'Luxury - from $89/sq. ft.', 'Help me choose']
const PROJECT_TYPES = ['Kitchen countertops', 'Bathroom vanity', 'Kitchen island', 'Outdoor kitchen', 'Multiple areas']

export default function Scheduler() {
  const [submitted, setSubmitted] = useState(false)
  const [form, setForm] = useState({
    name: '', phone: '', email: '', zip: '', projectType: '',
    packageChoice: '', squareFeet: '', notes: '',
  })
  const [errors, setErrors] = useState({})

  const update = (field) => (event) => {
    setForm((current) => ({ ...current, [field]: event.target.value }))
  }

  const submit = (event) => {
    event.preventDefault()
    const nextErrors = {}
    if (!form.name.trim()) nextErrors.name = 'Name is required'
    if (!/^\+?[\d\s\-().]{7,}$/.test(form.phone)) nextErrors.phone = 'Valid phone number is required'
    if (form.email && !/\S+@\S+\.\S+/.test(form.email)) nextErrors.email = 'Enter a valid email'
    if (!form.projectType) nextErrors.projectType = 'Choose a project type'
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length === 0) setSubmitted(true)
  }

  if (submitted) {
    return (
      <div className="stone-quote-confirmation">
        <div className="stone-quote-confirmation-icon" aria-hidden="true">✓</div>
        <p className="stone-quote-eyebrow">Quote request received</p>
        <h2>Thank you, {form.name.trim().split(' ')[0]}.</h2>
        <p>Classic Stone will review your countertop project and contact you shortly.</p>
        <div className="stone-quote-confirmation-actions">
          <a href="/" className="stone-quote-submit">Back to homepage</a>
          <button type="button" onClick={() => setSubmitted(false)}>Edit my request</button>
        </div>
      </div>
    )
  }

  return (
    <form className="stone-quote-form" onSubmit={submit} noValidate>
      <div className="stone-quote-heading">
        <p className="stone-quote-eyebrow">Free countertop estimate</p>
        <h2>Get a quick quote</h2>
        <p>No commitment. We usually respond within 1 business day.</p>
      </div>

      <div className="stone-quote-grid">
        <div className="stone-quote-field">
          <label htmlFor="quote-name">Name *</label>
          <input id="quote-name" value={form.name} onChange={update('name')} placeholder="Your name" />
          {errors.name && <span className="stone-quote-error">{errors.name}</span>}
        </div>
        <div className="stone-quote-field">
          <label htmlFor="quote-phone">Phone *</label>
          <input id="quote-phone" type="tel" value={form.phone} onChange={update('phone')} placeholder="(202) 555-0123" />
          {errors.phone && <span className="stone-quote-error">{errors.phone}</span>}
        </div>
        <div className="stone-quote-field">
          <label htmlFor="quote-email">Email</label>
          <input id="quote-email" type="email" value={form.email} onChange={update('email')} placeholder="you@example.com" />
          {errors.email && <span className="stone-quote-error">{errors.email}</span>}
        </div>
        <div className="stone-quote-field">
          <label htmlFor="quote-zip">ZIP code</label>
          <input id="quote-zip" value={form.zip} onChange={update('zip')} placeholder="22201" />
        </div>
      </div>

      <div className="stone-quote-section">
        <h3>What are you planning?</h3>
        <div className="stone-quote-options" role="radiogroup" aria-label="Project type">
          {PROJECT_TYPES.map((project) => (
            <label className={form.projectType === project ? 'selected' : ''} key={project}>
              <input type="radio" name="projectType" value={project} checked={form.projectType === project} onChange={update('projectType')} />
              <span>{project}</span>
            </label>
          ))}
        </div>
        {errors.projectType && <span className="stone-quote-error">{errors.projectType}</span>}
      </div>

      <div className="stone-quote-grid stone-quote-grid--bottom">
        <div className="stone-quote-field">
          <label htmlFor="quote-package">Package or material</label>
          <select id="quote-package" value={form.packageChoice} onChange={update('packageChoice')}>
            <option value="">Select an option</option>
            {PACKAGES.map((choice) => <option key={choice} value={choice}>{choice}</option>)}
          </select>
        </div>
        <div className="stone-quote-field">
          <label htmlFor="quote-size">Approximate square feet</label>
          <input id="quote-size" type="number" min="1" value={form.squareFeet} onChange={update('squareFeet')} placeholder="Example: 45" />
        </div>
      </div>

      <div className="stone-quote-field stone-quote-notes">
        <label htmlFor="quote-notes">Anything else? <span>(optional)</span></label>
        <textarea id="quote-notes" value={form.notes} onChange={update('notes')} rows={4} placeholder="Material preference, edge style, timing, or questions…" />
      </div>

      <button type="submit" className="stone-quote-submit">Request my free quote <span aria-hidden="true">→</span></button>
      <p className="stone-quote-contact">Prefer to call? <a href="tel:+12022270788">(202) 227-0788</a></p>
    </form>
  )
}
