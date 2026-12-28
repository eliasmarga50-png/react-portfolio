import SkillCard from '../components/SkillCard.jsx'
import { skillGroups } from '../data/skills.js'

export default function Skills() {
  return (
    <section className="content-section skills-section" id="skills" aria-labelledby="skills-heading">
      <div className="page-shell">
        <div className="section-heading section-heading--compact">
          <p className="eyebrow">Tools in my toolkit</p>
          <h2 id="skills-heading">Things I work with.</h2>
        </div>
        <div className="skills-grid">
          {skillGroups.map((group, index) => (
            <SkillCard key={group.category} category={group.category} skills={group.skills} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}
