export default function SkillCard({ category, skills, index }) {
  return (
    <article className="skill-card">
      <span className="eyebrow">{String(index + 1).padStart(2, '0')}</span>
      <h3>{category}</h3>
      <ul>
        {skills.map((skill) => <li key={skill}>{skill}</li>)}
      </ul>
    </article>
  )
}
