import '../styles/hero.css'
import { IconArrowRight } from './Icons'

export default function Hero() {
  const scrollToSection = (id) => {
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section id="home" className="hero">
      {/* Animated Background */}
      <div className="hero__bg">
        <div className="hero__grid" />
        <div className="hero__glow-1" />
        <div className="hero__glow-2" />
      </div>

      {/* Two-column layout */}
      <div className="hero__inner">

        {/* LEFT: Text content */}
        <div className="hero__content">
          <div className="hero__badge">
            <span className="hero__badge-dot" />
            Available for new projects
          </div>

          <h1 className="hero__title">
            Build Smarter.<br />
            Scale <span className="hero__title-accent">Faster.</span>
          </h1>

          <p className="hero__tagline">
            <span>Web & Mobile</span> · SaaS · AI · Automation
          </p>

          <p className="hero__description">
            Ascenda Technologies builds high-performance web applications, AI-powered solutions,
            and intelligent automation systems that help businesses scale faster, reduce operational
            costs, and improve efficiency.
          </p>

          <div className="hero__actions">
            <button className="btn btn-primary" onClick={() => scrollToSection('services')}>
              View Services
              <IconArrowRight size={16} />
            </button>
            <button className="btn btn-outline" onClick={() => scrollToSection('contact')}>
              Contact Us
            </button>
          </div>

          <div className="hero__stats">
            <div className="hero__stat">
              <span className="hero__stat-value">50<span>+</span></span>
              <span className="hero__stat-label">Projects Delivered</span>
            </div>
            <div className="hero__stat">
              <span className="hero__stat-value">10<span>+</span></span>
              <span className="hero__stat-label">Technologies</span>
            </div>
            <div className="hero__stat">
              <span className="hero__stat-value">$<span>50</span></span>
              <span className="hero__stat-label">Per Hour</span>
            </div>
            <div className="hero__stat">
              <span className="hero__stat-value">100<span>%</span></span>
              <span className="hero__stat-label">Client Satisfaction</span>
            </div>
          </div>
        </div>

        {/* RIGHT: Custom tech dashboard visual */}
        <div className="hero__visual" aria-hidden="true">

          {/* Floating badges */}
          <div className="hero__visual-badge hero__visual-badge--tl">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#4F8EF7" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/>
            </svg>
            Full-Stack Dev
          </div>
          <div className="hero__visual-badge hero__visual-badge--br">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#4F8EF7" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>
            </svg>
            AI Powered
          </div>

          {/* Main dashboard card */}
          <div className="hero__dashboard">

            {/* Top bar */}
            <div className="hd__topbar">
              <div className="hd__dots">
                <span className="hd__dot hd__dot--red" />
                <span className="hd__dot hd__dot--yellow" />
                <span className="hd__dot hd__dot--green" />
              </div>
              <span className="hd__title">ascenda.dev — dashboard</span>
              <div className="hd__status">
                <span className="hd__status-dot" />
                Live
              </div>
            </div>

            {/* Metric row */}
            <div className="hd__metrics">
              <div className="hd__metric">
                <span className="hd__metric-val">98<span>%</span></span>
                <span className="hd__metric-label">Uptime</span>
              </div>
              <div className="hd__metric">
                <span className="hd__metric-val">1.2<span>ms</span></span>
                <span className="hd__metric-label">Response</span>
              </div>
              <div className="hd__metric">
                <span className="hd__metric-val">50<span>+</span></span>
                <span className="hd__metric-label">Projects</span>
              </div>
            </div>

            {/* Chart bars */}
            <div className="hd__chart">
              <div className="hd__chart-label">Performance</div>
              <div className="hd__bars">
                {[65, 80, 55, 90, 70, 95, 75, 88, 60, 92, 78, 85].map((h, i) => (
                  <div key={i} className="hd__bar-wrap">
                    <div className="hd__bar" style={{ '--bar-h': `${h}%`, '--bar-delay': `${i * 0.06}s` }} />
                  </div>
                ))}
              </div>
            </div>

            {/* Service pills */}
            <div className="hd__services">
              {['React', 'Node.js', 'AI/ML', 'SaaS', 'Mobile', 'API'].map((s) => (
                <span key={s} className="hd__pill">{s}</span>
              ))}
            </div>

            {/* Code snippet */}
            <div className="hd__code">
              <div className="hd__code-line">
                <span className="hd__kw">const</span>
                <span className="hd__var"> solution</span>
                <span className="hd__op"> = </span>
                <span className="hd__fn">ascenda</span>
                <span className="hd__punc">(</span>
                <span className="hd__str">'your-idea'</span>
                <span className="hd__punc">);</span>
              </div>
              <div className="hd__code-line">
                <span className="hd__kw">await</span>
                <span className="hd__var"> solution</span>
                <span className="hd__punc">.</span>
                <span className="hd__fn">build</span>
                <span className="hd__punc">()</span>
                <span className="hd__punc">.</span>
                <span className="hd__fn">deploy</span>
                <span className="hd__punc">();</span>
              </div>
              <div className="hd__code-line hd__code-line--comment">
                <span>// ✓ Delivered on time, every time</span>
              </div>
              <div className="hd__cursor" />
            </div>

          </div>
        </div>

      </div>

      {/* Scroll Indicator */}
      <div className="hero__scroll" onClick={() => scrollToSection('about')}>
        <div className="hero__scroll-line" />
        <span>Scroll</span>
      </div>
    </section>
  )
}
