import { personalInfo } from '../data/personalInfo.js'

const profileFacts = [
  { value: '1+', label: 'Year of experience' },
  { value: '13', label: 'Real-world projects' },
  { value: 'Team', label: 'Collaboration' },
]

export default function About() {
  return (
    <section className="content-section about-section" id="about" aria-labelledby="about-heading">
      <div className="page-shell">
        <div className="section-heading section-heading--split">
          <div>
            <p className="eyebrow">A little about me</p>
            <h2 id="about-heading">Curious by nature.<br /><span>Building by practice.</span></h2>
          </div>
          <div className="about-copy">
            {personalInfo.about.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          </div>
        </div>
        <div className="profile-facts" aria-label="Profile highlights">
          {profileFacts.map((fact) => (
            <div className="profile-fact" key={fact.label}>
              <span>{fact.value}</span>
              <p>{fact.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
