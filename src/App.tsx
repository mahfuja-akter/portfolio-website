import { useEffect, useRef } from 'react'
import { ProjectCard } from './components/ProjectCard'
import { SectionHeading } from './components/SectionHeading'
import { SkillPill } from './components/SkillPill'
import { useRevealAnimations } from './hooks/useRevealAnimations'
import {
  heroStats,
  principles,
  projects,
  skills,
  timeline,
} from './data/portfolio'
import './App.css'

function App() {
  const pageRef = useRef<HTMLDivElement>(null)
  const heroCardRef = useRef<HTMLDivElement>(null)

  useRevealAnimations(pageRef)

  useEffect(() => {
    const card = heroCardRef.current

    if (!card) {
      return undefined
    }

    const clamp = (value: number, min: number, max: number) =>
      Math.min(max, Math.max(min, value))

    const updateTilt = (event: PointerEvent) => {
      const bounds = card.getBoundingClientRect()
      const x = (event.clientX - bounds.left) / bounds.width
      const y = (event.clientY - bounds.top) / bounds.height
      const tiltX = clamp((0.5 - x) * 16, -12, 12)
      const tiltY = clamp((y - 0.5) * 14, -10, 10)

      card.style.setProperty('--tilt-x', `${tiltX}deg`)
      card.style.setProperty('--tilt-y', `${tiltY}deg`)
      card.style.setProperty('--spot-x', `${x * 100}%`)
      card.style.setProperty('--spot-y', `${y * 100}%`)
    }

    const resetTilt = () => {
      card.style.setProperty('--tilt-x', '0deg')
      card.style.setProperty('--tilt-y', '0deg')
      card.style.setProperty('--spot-x', '50%')
      card.style.setProperty('--spot-y', '45%')
    }

    card.addEventListener('pointermove', updateTilt)
    card.addEventListener('pointerleave', resetTilt)
    card.addEventListener('pointerdown', updateTilt)

    return () => {
      card.removeEventListener('pointermove', updateTilt)
      card.removeEventListener('pointerleave', resetTilt)
      card.removeEventListener('pointerdown', updateTilt)
    }
  }, [])

  return (
    <div ref={pageRef} className="page-shell">
      <div className="page-glow page-glow--a" aria-hidden="true" />
      <div className="page-glow page-glow--b" aria-hidden="true" />
      <div className="page-grid" aria-hidden="true" />

      <header className="topbar" data-reveal>
        <a className="brand" href="#top" aria-label="Dipu Sardar home">
          <span className="brand__mark">DS</span>
          <span className="brand__copy">
            <strong>Dipu Sardar</strong>
            <span>AI Engineer · ML Engineer</span>
          </span>
        </a>

        <nav className="topbar__nav" aria-label="Primary">
          <a href="#work">Work</a>
          <a href="#approach">Approach</a>
          <a href="#skills">Skills</a>
          <a href="#contact">Contact</a>
        </nav>

        <a className="button button--ghost" href="#contact">
          Book a conversation
        </a>
      </header>

      <main id="top" className="main-content">
        <section className="hero section">
          <div className="hero__copy" data-reveal>
            <p className="eyebrow">Portfolio / AI systems / Product thinking</p>
            <h1>Dipu Sardar</h1>
            <p className="hero__lede">
              I design and ship AI experiences that blend model performance,
              crisp interfaces, and measurable product value.
            </p>

            <div className="hero__actions">
              <a className="button" href="#work">
                View selected work
              </a>
              <a className="button button--soft" href="#contact">
                Start a project
              </a>
            </div>

            <dl className="hero__stats">
              {heroStats.map((stat) => (
                <div key={stat.label} className="hero__stat">
                  <dt>{stat.label}</dt>
                  <dd>{stat.value}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="hero__scene" data-reveal>
            <div className="hero-card" ref={heroCardRef}>
              <div className="hero-card__light" aria-hidden="true" />
              <div className="hero-card__frame">
                <div className="hero-card__badge">Something to remember</div>
                <h2>
                  Intelligent systems should feel calm, useful, and easy to
                  trust.
                </h2>
                <p>
                  I focus on architectures that make AI useful in the real
                  world: retrieval, orchestration, evaluation, and polished
                  product delivery.
                </p>

                <div className="hero-card__meta">
                  <div>
                    <span>Specialty</span>
                    <strong>LLMs, RAG, agents</strong>
                  </div>
                  <div>
                    <span>Style</span>
                    <strong>Light, refined, responsive</strong>
                  </div>
                </div>

                <div className="hero-card__chips">
                  <span>GSAP motion</span>
                  <span>3D hover depth</span>
                  <span>Scroll reveal</span>
                </div>
              </div>

              <div className="hero-card__orbit hero-card__orbit--one" aria-hidden="true" />
              <div className="hero-card__orbit hero-card__orbit--two" aria-hidden="true" />
            </div>

            <div className="hero-note" data-reveal>
              <span>Currently building</span>
              <strong>AI products that are elegant enough to demo, robust enough to ship.</strong>
            </div>
          </div>
        </section>

        <section id="approach" className="section section--spaced">
          <SectionHeading
            eyebrow="Approach"
            title="Designed for product teams that want AI to feel practical, not experimental."
            description="Clear interfaces, strong model orchestration, and motion that supports the story instead of distracting from it."
          />

          <div className="principles" data-reveal>
            {principles.map((principle) => (
              <article key={principle.title} className="principle-card">
                <span className="principle-card__index">0{principle.index}</span>
                <h3>{principle.title}</h3>
                <p>{principle.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="work" className="section section--spaced">
          <SectionHeading
            eyebrow="Selected work"
            title="A few portfolio ideas that show the range of AI engineering work."
            description="Each concept is written like a product case study: what it solves, what it changes, and why it matters."
          />

          <div className="projects">
            {projects.map((project) => (
              <ProjectCard key={project.title} project={project} />
            ))}
          </div>
        </section>

        <section id="skills" className="section section--spaced">
          <SectionHeading
            eyebrow="Toolkit"
            title="A stack tuned for AI delivery, interface quality, and repeatable systems."
            description="From model-facing work to front-end finesse, the stack stays focused on production outcomes."
          />

          <div className="skills" data-reveal>
            {skills.map((skill) => (
              <SkillPill key={skill} label={skill} />
            ))}
          </div>
        </section>

        <section className="section section--spaced">
          <SectionHeading
            eyebrow="Timeline"
            title="Experience framed by outcomes, not just titles."
            description="Use this section to swap in your real background, milestones, and project highlights."
          />

          <div className="timeline" data-reveal>
            {timeline.map((item) => (
              <article key={item.title} className="timeline-item">
                <div className="timeline-item__year">{item.year}</div>
                <div className="timeline-item__body">
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="contact" className="section section--contact">
          <div className="contact-card" data-reveal>
            <SectionHeading
              eyebrow="Contact"
              title="Open to AI product work, ML systems, and polished portfolio builds."
              description="Replace the placeholder contact line with the real email or booking link when you are ready to publish."
              align="center"
            />

            <div className="contact-card__actions">
              <a className="button" href="mailto:hello@dipusardar.com">
                hello@dipusardar.com
              </a>
              <a className="button button--soft" href="#top">
                Back to top
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <p>Dipu Sardar · AI Engineer · ML Engineer</p>
        <p>Built with React, TypeScript, Vite, and GSAP.</p>
      </footer>
    </div>
  )
}

export default App
