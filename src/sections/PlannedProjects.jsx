import ProjectCard from '../components/ProjectCard.jsx'
import { plannedProjects } from '../data/projects.js'

export default function PlannedProjects() {
  return (
    <section className="content-section planned-section" id="planned" aria-labelledby="planned-heading">
      <div className="page-shell">
        <div className="section-heading section-heading--split">
          <div>
            <p className="eyebrow">Up next · 12—13</p>
            <h2 id="planned-heading">Ideas on the horizon.</h2>
          </div>
          <p className="section-summary">These projects are planned. They are not presented as completed or currently functional applications.</p>
        </div>
        <div className="projects-grid">
          {plannedProjects.map((project) => <ProjectCard key={project.name} project={project} />)}
        </div>
      </div>
    </section>
  )
}
