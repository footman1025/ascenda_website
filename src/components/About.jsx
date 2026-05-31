import { useEffect, useRef } from 'react'
import '../styles/about.css'
import { IconMapPin, IconCalendar, IconDollarSign } from './Icons'

function useFadeIn() {
  const ref = useRef(null)
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add('visible')
        })
      },
      { threshold: 0.15 }
    )
    const el = ref.current
    if (el) el.querySelectorAll('.fade-in').forEach((node) => observer.observe(node))
    return () => observer.disconnect()
  }, [])
  return ref
}

export default function About() {
  const sectionRef = useFadeIn()

  return (
    <section id="about" className="about section" ref={sectionRef}>
      <div className="container">
        <div className="about__inner">
          {/* Left: Text */}
          <div className="about__text">
            <div className="fade-in">
              <span className="section-label">About Us</span>
              <h2 className="section-title">
                Technology that drives<br />real business results
              </h2>
            </div>
            <p className="about__description fade-in fade-in-delay-1">
              Ascenda Technologies is a technology company focused on building high-performance
              web applications, AI-powered solutions, and intelligent automation systems.
            </p>
            <p className="about__description fade-in fade-in-delay-2">
              We help businesses scale faster, reduce operational costs, and improve efficiency
              through clean, scalable code and modern engineering practices.
            </p>

            <div className="about__meta fade-in fade-in-delay-3">
              <div className="about__meta-item">
                <div className="about__meta-icon"><IconMapPin size={18} /></div>
                <div>
                  <div className="about__meta-label">Location</div>
                  <div>Spain, Europe</div>
                </div>
              </div>
              <div className="about__meta-item">
                <div className="about__meta-icon"><IconCalendar size={18} /></div>
                <div>
                  <div className="about__meta-label">Member Since</div>
                  <div>February 25, 2026</div>
                </div>
              </div>
              <div className="about__meta-item">
                <div className="about__meta-icon"><IconDollarSign size={18} /></div>
                <div>
                  <div className="about__meta-label">Hourly Rate</div>
                  <div>$50 USD / Hour</div>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Stats */}
          <div className="about__stats">
            <div className="about__stat-card fade-in fade-in-delay-1">
              <div className="about__stat-number">50+</div>
              <div className="about__stat-title">Projects Delivered</div>
              <div className="about__stat-desc">Across web, mobile, and automation</div>
            </div>
            <div className="about__stat-card fade-in fade-in-delay-2">
              <div className="about__stat-number">10+</div>
              <div className="about__stat-title">Technologies</div>
              <div className="about__stat-desc">Modern stack expertise</div>
            </div>
            <div className="about__stat-card fade-in fade-in-delay-3">
              <div className="about__stat-number">$50</div>
              <div className="about__stat-title">Per Hour</div>
              <div className="about__stat-desc">Competitive & transparent pricing</div>
            </div>
            <div className="about__stat-card fade-in fade-in-delay-4">
              <div className="about__stat-number">100%</div>
              <div className="about__stat-title">Satisfaction</div>
              <div className="about__stat-desc">Client-first approach always</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
