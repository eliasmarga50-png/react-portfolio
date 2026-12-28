import ActionLink from '../components/ActionLink.jsx'
import { personalInfo } from '../data/personalInfo.js'

export default function Hero() {
  return (
    <section className="hero-section" id="home" aria-labelledby="hero-heading">
      <div className="page-shell hero-layout">
        <div className="hero-copy">
          <p className="eyebrow hero-eyebrow">Developer portfolio · 2026</p>
          <h1 id="hero-heading">
            Building useful<br />
            <span>digital things.</span>
          </h1>
          <p className="hero-introduction">Hello, I’m {personalInfo.name}. {personalInfo.introduction}</p>
          <p className="hero-role">{personalInfo.role}</p>
          <div className="hero-actions">
            <ActionLink href="#projects">Explore projects <span aria-hidden="true">↘</span></ActionLink>
            <ActionLink href="#contact" variant="secondary">Get in touch</ActionLink>
            <ActionLink href={personalInfo.cvDocument} variant="secondary" download>
              Download CV <span aria-hidden="true">↓</span>
            </ActionLink>
          </div>
        </div>
        <div className="hero-portrait-wrap">
          <div className="hero-portrait-frame">
            <img className="hero-portrait" src={personalInfo.profileImage} alt="Portrait of Elias Marga" />
          </div>
          <span className="portrait-caption">Based on ideas. Built with code.</span>
          <span className="portrait-orbit" aria-hidden="true">EM</span>
        </div>
      </div>
      <a className="hero-scroll" href="#about">Scroll to explore <span aria-hidden="true">↓</span></a>
    </section>
  )
}
