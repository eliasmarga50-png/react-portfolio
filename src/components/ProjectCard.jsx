export default function ProjectCard({ project }) {
  return (
    <article className="project-card">
      <div className="project-card__topline">
        <span className={`status-tag status-tag--${project.status}`}>
          {project.statusLabel}
        </span>
        <span className="project-card__number">{project.number}</span>
      </div>
      <h3>{project.name}</h3>
      <p className="project-card__description">{project.description}</p>
      <ul className="technology-list" aria-label={`Technologies for ${project.name}`}>
        {project.technologies.map((technology) => (
          <li key={technology}>{technology}</li>
        ))}
      </ul>
      {project.repository && (
        <a
          className="project-card__link"
          href={project.repository}
          target="_blank"
          rel="noreferrer"
        >
          View repository <span aria-hidden="true">↗</span>
        </a>
      )}
    </article>
  )
}
