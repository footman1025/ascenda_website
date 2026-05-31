import { useState, useEffect, useRef } from 'react'
import '../styles/contact.css'
import {
  IconMapPin, IconDollarSign, IconCalendar, IconTimer,
  IconSend, IconLoader, IconCheckCircle,
} from './Icons'

const INITIAL_FORM = { name: '', email: '', subject: '', message: '' }
const INITIAL_ERRORS = { name: '', email: '', subject: '', message: '' }

function validate(fields) {
  const errors = { ...INITIAL_ERRORS }
  if (!fields.name.trim()) errors.name = 'Name is required.'
  else if (fields.name.trim().length < 2) errors.name = 'Name must be at least 2 characters.'
  if (!fields.email.trim()) errors.email = 'Email is required.'
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email)) errors.email = 'Enter a valid email address.'
  if (!fields.subject.trim()) errors.subject = 'Subject is required.'
  else if (fields.subject.trim().length < 4) errors.subject = 'Subject must be at least 4 characters.'
  if (!fields.message.trim()) errors.message = 'Message is required.'
  else if (fields.message.trim().length < 20) errors.message = 'Message must be at least 20 characters.'
  return errors
}

function hasErrors(errors) {
  return Object.values(errors).some(Boolean)
}

const DETAILS = [
  { Icon: IconMapPin,     label: 'Location',     value: 'Spain, Europe' },
  { Icon: IconDollarSign, label: 'Hourly Rate',   value: '$50 USD / Hour' },
  { Icon: IconCalendar,   label: 'Member Since',  value: 'February 25, 2026' },
  { Icon: IconTimer,      label: 'Response Time', value: 'Within 24 hours' },
]

/* ── Success Modal ── */
function SuccessModal({ onClose }) {
  // Close on Escape key
  useEffect(() => {
    const handler = (e) => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [onClose])

  return (
    <div className="success-overlay" onClick={onClose} role="dialog" aria-modal="true">
      <div className="success-modal" onClick={(e) => e.stopPropagation()}>
        <div className="success-modal__icon">
          <IconCheckCircle size={56} />
        </div>
        <h3 className="success-modal__title">Message Sent!</h3>
        <p className="success-modal__desc">
          Thanks for reaching out. We'll get back to you within 24 hours.
        </p>
        <button className="success-modal__btn" onClick={onClose}>
          Close
        </button>
      </div>
    </div>
  )
}

export default function Contact() {
  const [form, setForm] = useState(INITIAL_FORM)
  const [errors, setErrors] = useState(INITIAL_ERRORS)
  const [submitting, setSubmitting] = useState(false)
  const [showModal, setShowModal] = useState(false)
  const sectionRef = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add('visible')
        })
      },
      { threshold: 0.1 }
    )
    const el = sectionRef.current
    if (el) el.querySelectorAll('.fade-in').forEach((node) => observer.observe(node))
    return () => observer.disconnect()
  }, [])

  // Lock body scroll when modal is open
  useEffect(() => {
    document.body.style.overflow = showModal ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [showModal])

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const validationErrors = validate(form)
    if (hasErrors(validationErrors)) { setErrors(validationErrors); return }
    setSubmitting(true)
    await new Promise((resolve) => setTimeout(resolve, 1500))
    setSubmitting(false)
    setShowModal(true)
  }

  const handleCloseModal = () => {
    setShowModal(false)
    setForm(INITIAL_FORM)
    setErrors(INITIAL_ERRORS)
  }

  return (
    <section id="contact" className="contact section" ref={sectionRef}>
      {/* Success Modal */}
      {showModal && <SuccessModal onClose={handleCloseModal} />}

      <div className="container">
        <div className="contact__inner">
          {/* Left: Info */}
          <div className="contact__info">
            <div className="fade-in">
              <span className="section-label">Get In Touch</span>
              <h2 className="section-title">Let's build something great</h2>
            </div>
            <p className="contact__info-desc fade-in fade-in-delay-1">
              Have a project in mind? We'd love to hear about it. Send us a message and
              we'll get back to you as soon as possible.
            </p>

            <div className="contact__details fade-in fade-in-delay-2">
              {DETAILS.map(({ Icon, label, value }) => (
                <div className="contact__detail" key={label}>
                  <div className="contact__detail-icon"><Icon size={20} /></div>
                  <div className="contact__detail-body">
                    <div className="contact__detail-label">{label}</div>
                    <div className="contact__detail-value">{value}</div>
                  </div>
                </div>
              ))}
            </div>

            <div className="contact__availability fade-in fade-in-delay-3">
              <span className="contact__availability-dot" />
              Available for new projects
            </div>
          </div>

          {/* Right: Form — always visible */}
          <div className="contact__form-wrapper fade-in fade-in-delay-2">
            <form className="contact__form" onSubmit={handleSubmit} noValidate>
              <div className="form-row">
                <div className="form-group">
                  <label className="form-label" htmlFor="name">Name <span>*</span></label>
                  <input id="name" name="name" type="text"
                    className={`form-input${errors.name ? ' error' : ''}`}
                    placeholder="John Doe" value={form.name}
                    onChange={handleChange} autoComplete="name" />
                  {errors.name && <span className="form-error">{errors.name}</span>}
                </div>
                <div className="form-group">
                  <label className="form-label" htmlFor="email">Email <span>*</span></label>
                  <input id="email" name="email" type="email"
                    className={`form-input${errors.email ? ' error' : ''}`}
                    placeholder="john@example.com" value={form.email}
                    onChange={handleChange} autoComplete="email" />
                  {errors.email && <span className="form-error">{errors.email}</span>}
                </div>
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="subject">Subject <span>*</span></label>
                <input id="subject" name="subject" type="text"
                  className={`form-input${errors.subject ? ' error' : ''}`}
                  placeholder="Project inquiry" value={form.subject}
                  onChange={handleChange} />
                {errors.subject && <span className="form-error">{errors.subject}</span>}
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="message">Message <span>*</span></label>
                <textarea id="message" name="message"
                  className={`form-textarea${errors.message ? ' error' : ''}`}
                  placeholder="Tell us about your project, goals, and timeline..."
                  value={form.message} onChange={handleChange} />
                {errors.message && <span className="form-error">{errors.message}</span>}
              </div>

              <button type="submit" className="form-submit" disabled={submitting}>
                {submitting ? (
                  <>
                    <span className="form-submit__spinner"><IconLoader size={18} /></span>
                    Sending...
                  </>
                ) : (
                  <>
                    Send Message
                    <IconSend size={16} />
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
        .form-submit__spinner { animation: spin 1s linear infinite; display: flex; }
      `}</style>
    </section>
  )
}
