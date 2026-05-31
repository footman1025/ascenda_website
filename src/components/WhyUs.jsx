import { useEffect, useRef } from 'react'
import '../styles/whyus.css'
import { IconCode, IconMessageCircle, IconClock, IconHeadphones, IconShield, IconTarget, IconArrowRight } from './Icons'

const REASONS = [
  {
    Icon: IconCode,
    title: 'Clean & Scalable Code',
    desc: 'We write maintainable, well-documented code following industry best practices — built to grow with your business.',
  },
  {
    Icon: IconMessageCircle,
    title: 'Fast & Transparent Communication',
    desc: "You're always in the loop. We provide regular updates, clear timelines, and respond quickly to your questions.",
  },
  {
    Icon: IconClock,
    title: 'Reliable Delivery Timelines',
    desc: 'We respect deadlines. Our structured workflow ensures projects are delivered on time, every time.',
  },
  {
    Icon: IconHeadphones,
    title: 'Long-Term Technical Support',
    desc: "Our relationship doesn't end at launch. We provide ongoing support, maintenance, and feature development.",
  },
  {
    Icon: IconShield,
    title: 'Performance & Security First',
    desc: 'Every solution is optimized for speed and hardened against vulnerabilities — because your users deserve the best.',
  },
  {
    Icon: IconTarget,
    title: 'Business-Focused Thinking',
    desc: 'We combine technical expertise with business strategy — every decision is made with your growth, efficiency, and long-term success in mind.',
  },
]

export default function WhyUs() {
  const sectionRef = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible')
          }
        })
      },
      { threshold: 0.1 }
    )
    const el = sectionRef.current
    if (el) {
      el.querySelectorAll('.fade-in').forEach((node) => observer.observe(node))
    }
    return () => observer.disconnect()
  }, [])

  const scrollToContact = () => {
    const el = document.getElementById('contact')
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section id="why-us" className="whyus section" ref={sectionRef}>
      <div className="container">
        <div className="section-header centered fade-in">
          <span className="section-label">Why Choose Us</span>
          <h2 className="section-title">Our Approach</h2>
          <p className="section-subtitle">
            We don't just write code — we build partnerships. Here's what sets us apart.
          </p>
        </div>

        <div className="whyus__grid">
          {REASONS.map((reason, i) => (
            <div
              key={reason.title}
              className={`whyus-card fade-in fade-in-delay-${(i % 5) + 1}`}
            >
              <div className="whyus-card__icon"><reason.Icon size={26} /></div>
              <div className="whyus-card__body">
                <h3 className="whyus-card__title">{reason.title}</h3>
                <p className="whyus-card__desc">{reason.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Full-width CTA — outside container */}
      <div className="whyus__cta fade-in">
        <h3 className="whyus__cta-title">Ready to start your project?</h3>
        <p className="whyus__cta-desc">
          Let's discuss your requirements and build something great together.
        </p>
        <button className="btn btn-primary" onClick={scrollToContact}>
          Get in Touch
          <IconArrowRight size={16} />
        </button>
      </div>
    </section>
  )
}
