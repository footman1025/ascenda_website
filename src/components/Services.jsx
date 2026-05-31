import { useEffect, useRef } from 'react'
import '../styles/services.css'
import {
  IconGlobe, IconShoppingCart, IconSmartphone, IconBrain,
  IconBot, IconTrendingUp, IconPlug, IconRocket, IconTable,
} from './Icons'

const SERVICES = [
  {
    Icon: IconGlobe,
    title: 'Custom Web Applications',
    desc: 'Scalable, high-performance web apps built with modern frameworks tailored to your business needs.',
    tags: ['React', 'Next.js', 'Node.js', 'Laravel'],
  },
  {
    Icon: IconShoppingCart,
    title: 'E-commerce Applications',
    desc: 'Full-featured online stores with seamless checkout, inventory management, and payment integrations.',
    tags: ['WordPress', 'Shopify', 'WooCommerce', 'Wix', 'Prestashop'],
  },
  {
    Icon: IconSmartphone,
    title: 'Mobile Applications',
    desc: 'Native and cross-platform mobile apps delivering smooth user experiences on any device.',
    tags: ['Android', 'iOS', 'React Native'],
  },
  {
    Icon: IconBrain,
    title: 'AI Integrations & Automation',
    desc: 'Embed AI capabilities into your products — from intelligent chatbots to predictive analytics.',
    tags: ['OpenAI', 'LangChain', 'Python', 'ML'],
  },
  {
    Icon: IconBot,
    title: 'Bots & Workflow Automation',
    desc: 'Automate repetitive tasks, scrape data, and build bots that work around the clock for you.',
    tags: ['Discord', 'Telegram', 'Scraping', 'Task Automation'],
  },
  {
    Icon: IconTrendingUp,
    title: 'Trading Systems',
    desc: 'Algorithmic trading bots, custom indicators, and strategy automation for crypto and financial markets.',
    tags: ['Crypto Bots', 'Indicators', 'Strategy Automation'],
  },
  {
    Icon: IconPlug,
    title: 'API Development & Integrations',
    desc: 'RESTful and GraphQL APIs, plus seamless third-party integrations to connect your ecosystem.',
    tags: ['REST', 'GraphQL', 'Webhooks', 'OAuth'],
  },
  {
    Icon: IconRocket,
    title: 'SaaS Product Development',
    desc: 'End-to-end SaaS development from architecture to launch — multi-tenancy, billing, and beyond.',
    tags: ['SaaS', 'Multi-tenant', 'Stripe', 'Auth'],
  },
  {
    Icon: IconTable,
    title: 'Excel Products',
    desc: 'Powerful Excel solutions including VBA macros, automated dashboards, and data processing tools.',
    tags: ['Excel VBA', 'Macros', 'Dashboards', 'Automation'],
  },
]

export default function Services() {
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

  return (
    <section id="services" className="services section" ref={sectionRef}>
      <div className="container">
        <div className="section-header centered fade-in">
          <span className="section-label">What We Build</span>
          <h2 className="section-title">Our Services</h2>
          <p className="section-subtitle">
            From web apps to AI automation — we cover the full spectrum of modern software development.
          </p>
        </div>

        <div className="services__grid">
          {SERVICES.map((service, i) => (
            <div
              key={service.title}
              className={`service-card fade-in fade-in-delay-${(i % 5) + 1}`}
            >
              <span className="service-card__number">0{i + 1}</span>
              <div className="service-card__icon"><service.Icon size={28} /></div>
              <h3 className="service-card__title">{service.title}</h3>
              <p className="service-card__desc">{service.desc}</p>
              <div className="service-card__tags">
                {service.tags.map((tag) => (
                  <span key={tag} className="service-card__tag">{tag}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
