import '../styles/services.css'

const SERVICES = [
  {
    category: 'Web Development',
    title: 'Custom Web Applications',
    desc: 'Scalable, high-performance web apps built with modern frameworks tailored to your business needs.',
    tags: ['React', 'Next.js', 'Node.js', 'Laravel'],
    // Clean dark code editor — minimal, focused
    image: 'https://images.unsplash.com/photo-1587620962725-abab7fe55159?w=700&q=80&auto=format&fit=crop',
  },
  {
    category: 'E-commerce',
    title: 'E-commerce Applications',
    desc: 'Full-featured online stores with seamless checkout, inventory management, and payment integrations.',
    tags: ['WordPress', 'Shopify', 'WooCommerce', 'Prestashop'],
    // Clean minimal online shopping — laptop with store UI, landscape
    image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=700&q=80&auto=format&fit=crop&crop=center',
  },
  {
    category: 'Mobile',
    title: 'Mobile Applications',
    desc: 'Native and cross-platform mobile apps delivering smooth user experiences on any device.',
    tags: ['Android', 'iOS', 'React Native'],
    // Minimal hand holding phone with clean UI on screen
    image: 'https://images.unsplash.com/photo-1616348436168-de43ad0db179?w=700&q=80&auto=format&fit=crop',
  },
  {
    category: 'Artificial Intelligence',
    title: 'AI Integrations & Automation',
    desc: 'Embed AI capabilities into your products — from intelligent chatbots to predictive analytics.',
    tags: ['OpenAI', 'LangChain', 'Python', 'ML'],
    image: 'https://images.unsplash.com/photo-1591453089816-0fbb971b454c?w=700&q=80&auto=format&fit=crop',
  },
  {
    category: 'Automation',
    title: 'Bots & Workflow Automation',
    desc: 'Automate repetitive tasks, scrape data, and build bots that work around the clock for you.',
    tags: ['Discord', 'Telegram', 'Scraping', 'Task Automation'],
    // Minimal dark terminal / command line on screen
    image: 'https://images.unsplash.com/photo-1629654297299-c8506221ca97?w=700&q=80&auto=format&fit=crop',
  },
  {
    category: 'Finance & Trading',
    title: 'Trading Systems',
    desc: 'Algorithmic trading bots, custom indicators, and strategy automation for crypto and financial markets.',
    tags: ['Crypto Bots', 'Indicators', 'Strategy Automation'],
    // Clean minimal trading chart on dark background
    image: 'https://images.unsplash.com/photo-1642790106117-e829e14a795f?w=700&q=80&auto=format&fit=crop',
  },
  {
    category: 'Backend & API',
    title: 'API Development & Integrations',
    desc: 'RESTful and GraphQL APIs, plus seamless third-party integrations to connect your ecosystem.',
    tags: ['REST', 'GraphQL', 'Webhooks', 'OAuth'],
    // Clean dark code with JSON / API response on screen
    image: 'https://images.unsplash.com/photo-1593720213428-28a5b9e94613?w=700&q=80&auto=format&fit=crop',
  },
  {
    category: 'SaaS',
    title: 'SaaS Product Development',
    desc: 'End-to-end SaaS development from architecture to launch — multi-tenancy, billing, and beyond.',
    tags: ['SaaS', 'Multi-tenant', 'Stripe', 'Auth'],
    // Clean minimal UI dashboard on MacBook — light, modern, airy
    image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=700&q=80&auto=format&fit=crop',
  },
  {
    category: 'Productivity',
    title: 'Excel Products',
    desc: 'Powerful Excel solutions including VBA macros, automated dashboards, and data processing tools.',
    tags: ['Excel VBA', 'Macros', 'Dashboards', 'Automation'],
    // Minimal clean data / spreadsheet on screen
    image: 'https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?w=700&q=80&auto=format&fit=crop',
  },
]

export default function Services() {
  return (
    <section id="services" className="services section">
      <div className="container">
        <div className="section-header centered">
          <span className="section-label">What We Build</span>
          <h2 className="section-title">Our Services</h2>
          <p className="section-subtitle">
            From web apps to AI automation — we cover the full spectrum of modern software development.
          </p>
        </div>

        <div className="services__grid">
          {SERVICES.map((service, i) => (
            <div key={service.title} className="service-card__wrapper">
              <div className="service-card">
                {/* Image */}
                <div className="service-card__img-wrap">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="service-card__img"
                    loading="lazy"
                  />
                  <div className="service-card__img-overlay" />
                </div>

                {/* Body */}
                <div className="service-card__body">
                  <span className="service-card__category">{service.category}</span>
                  <h3 className="service-card__title">{service.title}</h3>
                  <p className="service-card__desc">{service.desc}</p>
                  <div className="service-card__tags">
                    {service.tags.map((tag) => (
                      <span key={tag} className="service-card__tag">{tag}</span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
