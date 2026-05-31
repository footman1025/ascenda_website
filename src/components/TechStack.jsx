import { useEffect, useRef } from 'react'
import '../styles/techstack.css'

const TECHNOLOGIES = [
  {
    name: 'React',
    category: 'Frontend',
    color: '#61DAFB',
    icon: (
      <svg viewBox="0 0 24 24" fill="none">
        <circle cx="12" cy="12" r="2" stroke="#61DAFB" strokeWidth="1.4"/>
        <ellipse cx="12" cy="12" rx="10" ry="3.8" stroke="#61DAFB" strokeWidth="1.4"/>
        <ellipse cx="12" cy="12" rx="10" ry="3.8" stroke="#61DAFB" strokeWidth="1.4" transform="rotate(60 12 12)"/>
        <ellipse cx="12" cy="12" rx="10" ry="3.8" stroke="#61DAFB" strokeWidth="1.4" transform="rotate(120 12 12)"/>
      </svg>
    ),
  },
  {
    name: 'Next.js',
    category: 'Frontend',
    color: '#aaaaaa',
    icon: (
      <svg viewBox="0 0 24 24" fill="none">
        <circle cx="12" cy="12" r="10" stroke="#aaaaaa" strokeWidth="1.4"/>
        <path d="M8 16V8l8 9V8" stroke="#aaaaaa" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
  },
  {
    name: 'TypeScript',
    category: 'Frontend',
    color: '#3178C6',
    icon: (
      <svg viewBox="0 0 24 24" fill="none">
        <rect x="2" y="2" width="20" height="20" rx="3" fill="#3178C6"/>
        <path d="M14.5 11H17v1.5h-2.5V17H13v-4.5H10.5V11H14.5z" fill="white"/>
        <path d="M8 11v1.5h1.5V17H11v-4.5h1.5V11H8z" fill="white"/>
      </svg>
    ),
  },
  {
    name: 'Node.js',
    category: 'Backend',
    color: '#68A063',
    icon: (
      <svg viewBox="0 0 24 24" fill="none">
        <path d="M12 2L3 7v10l9 5 9-5V7L12 2z" stroke="#68A063" strokeWidth="1.4" fill="none" strokeLinejoin="round"/>
        <path d="M12 7v10M7.5 9.5l4.5 2.5 4.5-2.5" stroke="#68A063" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
  },
  {
    name: 'Laravel',
    category: 'Backend',
    color: '#FF2D20',
    icon: (
      <svg viewBox="0 0 24 24" fill="none">
        <path d="M12 3L4 7.5v9L12 21l8-4.5v-9L12 3z" stroke="#FF2D20" strokeWidth="1.4" fill="none" strokeLinejoin="round"/>
        <path d="M12 3v18M4 7.5l8 4.5 8-4.5" stroke="#FF2D20" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
  },
  {
    name: 'Python',
    category: 'Backend',
    color: '#3776AB',
    icon: (
      <svg viewBox="0 0 24 24" fill="none">
        <path d="M12 2C9 2 7 3.5 7 5.5V8h5v1H5.5C3.5 9 2 10.5 2 13s1.5 4 3.5 4H7v-2.5c0-2 2-3.5 5-3.5s5 1.5 5 3.5V17h1.5c2 0 3.5-1.5 3.5-4s-1.5-4-3.5-4H17V8h-5V7h5V5.5C17 3.5 15 2 12 2z" stroke="#3776AB" strokeWidth="1.3" fill="none" strokeLinejoin="round"/>
        <circle cx="9.5" cy="5.5" r="0.8" fill="#3776AB"/>
        <circle cx="14.5" cy="18.5" r="0.8" fill="#FFD43B"/>
      </svg>
    ),
  },
  {
    name: 'WordPress',
    category: 'CMS',
    color: '#21759B',
    icon: (
      <svg viewBox="0 0 24 24" fill="none">
        <circle cx="12" cy="12" r="10" stroke="#21759B" strokeWidth="1.4" fill="none"/>
        <path d="M3 12h3M12 3v3M18 12h3M12 18v3" stroke="#21759B" strokeWidth="1.4" strokeLinecap="round"/>
        <path d="M7 8l2 8M12 8l-2 4 2 4M17 8l-2 8" stroke="#21759B" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
  },
  {
    name: 'Shopify',
    category: 'E-commerce',
    color: '#96BF48',
    icon: (
      <svg viewBox="0 0 24 24" fill="none">
        <path d="M15.5 5.5C15.5 5.5 15 3 12 3c-2.5 0-4 2-4 2L6 19l12 2V8l-2.5-2.5z" stroke="#96BF48" strokeWidth="1.4" fill="none" strokeLinejoin="round"/>
        <path d="M12 3v16M9 8h6" stroke="#96BF48" strokeWidth="1.3" strokeLinecap="round"/>
      </svg>
    ),
  },
  {
    name: 'OpenAI',
    category: 'AI',
    color: '#74AA9C',
    icon: (
      <svg viewBox="0 0 24 24" fill="none">
        <path d="M12 2a5 5 0 0 1 4.9 4A5 5 0 0 1 21 10.9a5 5 0 0 1-1.1 5.1A5 5 0 0 1 15 20a5 5 0 0 1-5.1-1.1A5 5 0 0 1 3 14.9a5 5 0 0 1 1.1-5.1A5 5 0 0 1 9 6" stroke="#74AA9C" strokeWidth="1.4" fill="none" strokeLinecap="round"/>
        <circle cx="12" cy="12" r="2.5" stroke="#74AA9C" strokeWidth="1.3" fill="none"/>
      </svg>
    ),
  },
  {
    name: 'PostgreSQL',
    category: 'Database',
    color: '#336791',
    icon: (
      <svg viewBox="0 0 24 24" fill="none">
        <ellipse cx="12" cy="6" rx="8" ry="3" stroke="#336791" strokeWidth="1.4" fill="none"/>
        <path d="M4 6v12c0 1.66 3.58 3 8 3s8-1.34 8-3V6" stroke="#336791" strokeWidth="1.4" fill="none"/>
        <path d="M4 12c0 1.66 3.58 3 8 3s8-1.34 8-3" stroke="#336791" strokeWidth="1.3" fill="none"/>
      </svg>
    ),
  },
  {
    name: 'MongoDB',
    category: 'Database',
    color: '#47A248',
    icon: (
      <svg viewBox="0 0 24 24" fill="none">
        <path d="M12 2C9 5 7 8 7 12c0 3 1.5 5.5 5 7.5 3.5-2 5-4.5 5-7.5 0-4-2-7-5-10z" stroke="#47A248" strokeWidth="1.4" fill="none" strokeLinejoin="round"/>
        <line x1="12" y1="19.5" x2="12" y2="22" stroke="#47A248" strokeWidth="1.4" strokeLinecap="round"/>
      </svg>
    ),
  },
  {
    name: 'Docker',
    category: 'DevOps',
    color: '#2496ED',
    icon: (
      <svg viewBox="0 0 24 24" fill="none">
        <rect x="3" y="10" width="18" height="8" rx="2" stroke="#2496ED" strokeWidth="1.4" fill="none"/>
        <rect x="5" y="7" width="3" height="3" rx="0.5" stroke="#2496ED" strokeWidth="1.2" fill="none"/>
        <rect x="9" y="7" width="3" height="3" rx="0.5" stroke="#2496ED" strokeWidth="1.2" fill="none"/>
        <rect x="13" y="7" width="3" height="3" rx="0.5" stroke="#2496ED" strokeWidth="1.2" fill="none"/>
        <rect x="9" y="4" width="3" height="3" rx="0.5" stroke="#2496ED" strokeWidth="1.2" fill="none"/>
        <path d="M21 13c1-1 1-3-1-3" stroke="#2496ED" strokeWidth="1.2" strokeLinecap="round"/>
      </svg>
    ),
  },
  {
    name: 'AWS',
    category: 'Cloud',
    color: '#FF9900',
    icon: (
      <svg viewBox="0 0 24 24" fill="none">
        <path d="M6.5 14.5C4.5 14 3 12.5 3 10.5 3 8.5 4.5 7 6.5 7c.3 0 .6 0 .9.1C8 5.3 9.8 4 12 4c2.8 0 5 2.2 5 5 0 .2 0 .4-.1.6C18.1 10 19 11.1 19 12.5c0 1.7-1.3 3-3 3" stroke="#FF9900" strokeWidth="1.4" fill="none" strokeLinecap="round"/>
        <path d="M8 19l-2-2 2-2M16 19l2-2-2-2M12 17v-5" stroke="#FF9900" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
  },
  {
    name: 'Android',
    category: 'Mobile',
    color: '#3DDC84',
    icon: (
      <svg viewBox="0 0 24 24" fill="none">
        <path d="M5 10h14v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-7z" stroke="#3DDC84" strokeWidth="1.4" fill="none"/>
        <path d="M8 10V7a4 4 0 0 1 8 0v3" stroke="#3DDC84" strokeWidth="1.4" fill="none" strokeLinecap="round"/>
        <line x1="3" y1="12" x2="3" y2="16" stroke="#3DDC84" strokeWidth="1.4" strokeLinecap="round"/>
        <line x1="21" y1="12" x2="21" y2="16" stroke="#3DDC84" strokeWidth="1.4" strokeLinecap="round"/>
        <line x1="9" y1="7" x2="7" y2="5" stroke="#3DDC84" strokeWidth="1.3" strokeLinecap="round"/>
        <line x1="15" y1="7" x2="17" y2="5" stroke="#3DDC84" strokeWidth="1.3" strokeLinecap="round"/>
      </svg>
    ),
  },
  {
    name: 'iOS',
    category: 'Mobile',
    color: '#A2AAAD',
    icon: (
      <svg viewBox="0 0 24 24" fill="none">
        <rect x="6" y="2" width="12" height="20" rx="3" stroke="#A2AAAD" strokeWidth="1.4" fill="none"/>
        <circle cx="12" cy="18.5" r="1" fill="#A2AAAD"/>
        <line x1="10" y1="4.5" x2="14" y2="4.5" stroke="#A2AAAD" strokeWidth="1.3" strokeLinecap="round"/>
      </svg>
    ),
  },
  {
    name: 'Redis',
    category: 'Database',
    color: '#DC382D',
    icon: (
      <svg viewBox="0 0 24 24" fill="none">
        <ellipse cx="12" cy="8" rx="8" ry="3" stroke="#DC382D" strokeWidth="1.4" fill="none"/>
        <path d="M4 8v4c0 1.66 3.58 3 8 3s8-1.34 8-3V8" stroke="#DC382D" strokeWidth="1.4" fill="none"/>
        <path d="M4 12v4c0 1.66 3.58 3 8 3s8-1.34 8-3v-4" stroke="#DC382D" strokeWidth="1.3" fill="none"/>
      </svg>
    ),
  },
  {
    name: 'GraphQL',
    category: 'API',
    color: '#E10098',
    icon: (
      <svg viewBox="0 0 24 24" fill="none">
        <polygon points="12,2 21,7 21,17 12,22 3,17 3,7" stroke="#E10098" strokeWidth="1.4" fill="none" strokeLinejoin="round"/>
        <circle cx="12" cy="2" r="1.5" fill="#E10098"/>
        <circle cx="21" cy="7" r="1.5" fill="#E10098"/>
        <circle cx="21" cy="17" r="1.5" fill="#E10098"/>
        <circle cx="12" cy="22" r="1.5" fill="#E10098"/>
        <circle cx="3" cy="17" r="1.5" fill="#E10098"/>
        <circle cx="3" cy="7" r="1.5" fill="#E10098"/>
        <circle cx="12" cy="12" r="2" stroke="#E10098" strokeWidth="1.2" fill="none"/>
      </svg>
    ),
  },
  {
    name: 'Stripe',
    category: 'Payments',
    color: '#635BFF',
    icon: (
      <svg viewBox="0 0 24 24" fill="none">
        <rect x="2" y="5" width="20" height="14" rx="2" stroke="#635BFF" strokeWidth="1.4" fill="none"/>
        <line x1="2" y1="10" x2="22" y2="10" stroke="#635BFF" strokeWidth="1.4"/>
        <line x1="6" y1="15" x2="10" y2="15" stroke="#635BFF" strokeWidth="1.3" strokeLinecap="round"/>
      </svg>
    ),
  },
]

export default function TechStack() {
  const sectionRef = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add('visible')
        })
      },
      { threshold: 0.08 }
    )
    const el = sectionRef.current
    if (el) el.querySelectorAll('.fade-in').forEach((node) => observer.observe(node))
    return () => observer.disconnect()
  }, [])

  return (
    <section id="techstack" className="techstack section" ref={sectionRef}>
      <div className="container">
        <div className="section-header centered fade-in">
          <span className="section-label">Tech Stack</span>
          <h2 className="section-title">Technologies We Use</h2>
          <p className="section-subtitle">
            We work with the best modern tools to deliver fast, reliable, and scalable solutions.
          </p>
        </div>

        <div className="techstack__grid">
          {TECHNOLOGIES.map((tech, i) => (
            <div
              key={tech.name}
              className={`tech-card fade-in fade-in-delay-${(i % 5) + 1}`}
            >
              <div className="tech-card__icon">{tech.icon}</div>
              <span className="tech-card__name">{tech.name}</span>
              <span className="tech-card__category">{tech.category}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
