import ProjectCard from '../components/ProjectCard.jsx'
import { buildingProjects } from '../data/projects.js'

export default function CurrentlyBuilding() {
  return (
    <section className="content-section building-section" id="building" aria-labelledby="building-heading">
      <div className="page-shell">
        <div className="section-heading section-heading--split">
          <div>
            <p className="eyebrow">In progress · 09—11</p>
            <h2 id="building-heading">On the workbench.</h2>
          </div>
          <p className="section-summary">Projects currently in development, with their status and technologies documented in the portfolio.</p>
        </div>
        <div className="projects-grid projects-grid--three">
          {buildingProjects.map((project) => <ProjectCard key={project.name} project={project} />)}
        </div>
      </div>
    </section>
  )
}
