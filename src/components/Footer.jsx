import { useState } from 'react'
import '../styles/footer.css'
import {
  IconMapPin, IconDollarSign, IconCalendar, IconTimer,
  IconTwitterX, IconLinkedIn, IconFacebook, IconGithub,
} from './Icons'
import LegalModal from './LegalModal'

const SERVICES_LINKS = [
  'Custom Web Applications',
  'E-commerce Applications',
  'Mobile Applications',
  'AI Integrations',
  'Bots & Automation',
  'Trading Systems',
]

const COMPANY_LINKS = [
  { label: 'About Us',   href: '#about' },
  { label: 'Services',   href: '#services' },
  { label: 'Why Us',     href: '#why-us' },
  { label: 'Tech Stack', href: '#techstack' },
  { label: 'Contact',    href: '#contact' },
]

const SOCIAL_LINKS = [
  { Icon: IconTwitterX,  label: 'Twitter / X', href: '#' },
  { Icon: IconLinkedIn,  label: 'LinkedIn',     href: '#' },
  { Icon: IconFacebook,  label: 'Facebook',     href: '#' },
  { Icon: IconGithub,    label: 'GitHub',       href: '#' },
]

const CONTACT_INFO = [
  { Icon: IconMapPin,     text: 'Spain, Europe' },
  { Icon: IconDollarSign, text: '$50 USD / Hour' },
  { Icon: IconCalendar,   text: 'Since Feb 2026' },
  { Icon: IconTimer,      text: '24h Response' },
]

export default function Footer() {
  const [legalModal, setLegalModal] = useState(null) // 'privacy' | 'terms' | null

  const scrollToSection = (e, href) => {
    e.preventDefault()
    const id = href.replace('#', '')
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <footer className="footer">
      {legalModal && <LegalModal type={legalModal} onClose={() => setLegalModal(null)} />}
      <div className="container">
        <div className="footer__top">
          {/* Brand */}
          <div className="footer__brand">
            <a href="#home" className="footer__logo" onClick={(e) => scrollToSection(e, '#home')}>
              <div className="footer__logo-icon">A</div>
              <span className="footer__logo-text">
                Ascenda <span>Technologies</span>
              </span>
            </a>
            <p className="footer__brand-desc">
              Building high-performance web applications, AI-powered solutions, and intelligent
              automation systems that help businesses scale faster.
            </p>
            <div className="footer__socials">
              {SOCIAL_LINKS.map(({ Icon, label, href }) => (
                <a key={label} href={href} className="footer__social"
                  aria-label={label} target="_blank" rel="noopener noreferrer">
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          {/* Services */}
          <div className="footer__col">
            <h4 className="footer__col-title">Services</h4>
            <ul className="footer__links">
              {SERVICES_LINKS.map((s) => (
                <li key={s}>
                  <button className="footer__link" onClick={(e) => scrollToSection(e, '#services')}>
                    {s}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div className="footer__col">
            <h4 className="footer__col-title">Company</h4>
            <ul className="footer__links">
              {COMPANY_LINKS.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="footer__link"
                    onClick={(e) => scrollToSection(e, link.href)}>
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="footer__col">
            <h4 className="footer__col-title">Contact</h4>
            <ul className="footer__links">
              {CONTACT_INFO.map(({ Icon, text }) => (
                <li key={text}>
                  <span className="footer__link footer__link--info">
                    <Icon size={15} />
                    {text}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="footer__bottom">
          <p className="footer__copyright">
            © {new Date().getFullYear()} <span>Ascenda Technologies</span>. All rights reserved.
          </p>
          <div className="footer__bottom-links">
            <button className="footer__bottom-link" onClick={() => setLegalModal('privacy')}>Privacy Policy</button>
            <button className="footer__bottom-link" onClick={() => setLegalModal('terms')}>Terms of Service</button>
          </div>
        </div>
      </div>
    </footer>
  )
}
