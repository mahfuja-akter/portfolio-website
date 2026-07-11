import type { PortfolioProject } from '../data/portfolio'

type ProjectCardProps = {
  project: PortfolioProject
}

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <article className="project-card" data-reveal>
      <div className="project-card__header">
        <span className="project-card__category">{project.category}</span>
        <span className="project-card__impact">{project.impact}</span>
      </div>

      <h3>{project.title}</h3>
      <p className="project-card__summary">{project.summary}</p>

      <ul className="project-card__results">
        {project.results.map((result) => (
          <li key={result}>{result}</li>
        ))}
      </ul>

      <div className="project-card__tags">
        {project.tags.map((tag) => (
          <span key={tag}>{tag}</span>
        ))}
      </div>
    </article>
  )
}