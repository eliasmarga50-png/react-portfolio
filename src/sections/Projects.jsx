import ProjectCard from '../components/ProjectCard.jsx'
import { completedProjects } from '../data/projects.js'

export default function Projects() {
  return (
    <section className="content-section projects-section" id="projects" aria-labelledby="projects-heading">
      <div className="page-shell">
        <div className="section-heading section-heading--split">
          <div>
            <p className="eyebrow">Selected work · 01—08</p>
            <h2 id="projects-heading">Projects, made<br /><span>with purpose.</span></h2>
          </div>
          <p className="section-summary">A selection of completed work across learning, community, commerce, and useful everyday tools.</p>
        </div>
        <div className="projects-grid">
          {completedProjects.map((project) => <ProjectCard key={project.name} project={project} />)}
        </div>
      </div>
    </section>
  )
}
