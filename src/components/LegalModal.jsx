import { useEffect } from 'react'
import './LegalModal.css'

const CONTENT = {
  privacy: {
    title: 'Privacy Policy',
    lastUpdated: 'May 31, 2026',
    sections: [
      {
        heading: '1. Information We Collect',
        body: 'When you contact us through our website, we collect personal information you voluntarily provide, including your name, email address, and any details you share in your message. We do not collect any data automatically beyond standard server logs.',
      },
      {
        heading: '2. How We Use Your Information',
        body: 'We use the information you provide solely to respond to your inquiries, discuss potential projects, and communicate with you about our services. We do not use your data for marketing purposes without your explicit consent.',
      },
      {
        heading: '3. Data Sharing',
        body: 'We do not sell, trade, or rent your personal information to third parties. We may share information with trusted service providers who assist us in operating our website, provided they agree to keep your information confidential.',
      },
      {
        heading: '4. Data Security',
        body: 'We implement industry-standard security measures to protect your personal information. However, no method of transmission over the internet is 100% secure, and we cannot guarantee absolute security.',
      },
      {
        heading: '5. Cookies',
        body: 'Our website does not use tracking cookies or third-party analytics. We may use essential cookies required for basic website functionality.',
      },
      {
        heading: '6. Your Rights',
        body: 'You have the right to request access to, correction of, or deletion of your personal data at any time. To exercise these rights, please contact us directly through our contact form.',
      },
      {
        heading: '7. Contact Us',
        body: 'If you have any questions about this Privacy Policy, please reach out to us via the contact form on this website. We are based in Spain, Europe.',
      },
    ],
  },
  terms: {
    title: 'Terms of Service',
    lastUpdated: 'May 31, 2026',
    sections: [
      {
        heading: '1. Acceptance of Terms',
        body: 'By accessing and using the Ascenda Technologies website, you accept and agree to be bound by these Terms of Service. If you do not agree to these terms, please do not use our website.',
      },
      {
        heading: '2. Services',
        body: 'Ascenda Technologies provides custom software development services including web applications, mobile applications, AI integrations, automation systems, and related technology solutions. All services are subject to separate project agreements.',
      },
      {
        heading: '3. Intellectual Property',
        body: 'All content on this website, including text, graphics, logos, and code, is the property of Ascenda Technologies and is protected by applicable intellectual property laws. You may not reproduce or distribute any content without our written permission.',
      },
      {
        heading: '4. Project Agreements',
        body: 'Specific terms for individual projects, including deliverables, timelines, payment schedules, and ownership of work product, are defined in separate project contracts signed by both parties prior to commencement of work.',
      },
      {
        heading: '5. Limitation of Liability',
        body: 'Ascenda Technologies shall not be liable for any indirect, incidental, or consequential damages arising from the use of our website or services. Our total liability shall not exceed the amount paid for the specific service in question.',
      },
      {
        heading: '6. Governing Law',
        body: 'These Terms of Service are governed by the laws of Spain. Any disputes arising from these terms shall be subject to the exclusive jurisdiction of the courts of Spain.',
      },
      {
        heading: '7. Changes to Terms',
        body: 'We reserve the right to update these Terms of Service at any time. Changes will be posted on this page with an updated date. Continued use of our website after changes constitutes acceptance of the new terms.',
      },
    ],
  },
}

export default function LegalModal({ type, onClose }) {
  const content = CONTENT[type]

  useEffect(() => {
    const handler = (e) => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', handler)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', handler)
      document.body.style.overflow = ''
    }
  }, [onClose])

  if (!content) return null

  return (
    <div className="legal-overlay" onClick={onClose} role="dialog" aria-modal="true" aria-label={content.title}>
      <div className="legal-modal" onClick={(e) => e.stopPropagation()}>
        {/* Header */}
        <div className="legal-modal__header">
          <div>
            <h2 className="legal-modal__title">{content.title}</h2>
            <p className="legal-modal__date">Last updated: {content.lastUpdated}</p>
          </div>
          <button className="legal-modal__close" onClick={onClose} aria-label="Close">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <line x1="18" y1="6" x2="6" y2="18"/>
              <line x1="6" y1="6" x2="18" y2="18"/>
            </svg>
          </button>
        </div>

        {/* Body */}
        <div className="legal-modal__body">
          {content.sections.map((s) => (
            <div className="legal-modal__section" key={s.heading}>
              <h3 className="legal-modal__section-title">{s.heading}</h3>
              <p className="legal-modal__section-body">{s.body}</p>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div className="legal-modal__footer">
          <button className="legal-modal__btn" onClick={onClose}>Close</button>
        </div>
      </div>
    </div>
  )
}
