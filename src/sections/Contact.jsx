import ActionLink from '../components/ActionLink.jsx'
import SocialLinks from '../components/SocialLinks.jsx'
import { personalInfo } from '../data/personalInfo.js'

export default function Contact() {
  return (
    <section className="content-section contact-section" id="contact" aria-labelledby="contact-heading">
      <div className="page-shell contact-layout">
        <div>
          <p className="eyebrow">Say hello</p>
          <h2 id="contact-heading">Have something<br /><span>in mind?</span></h2>
        </div>
        <div className="contact-details">
          <p>Have a project idea or want to collaborate? Feel free to reach out.</p>
          <ActionLink href={`mailto:${personalInfo.email}`}>{personalInfo.email} <span aria-hidden="true">↗</span></ActionLink>
          <SocialLinks links={personalInfo.socialLinks} />
        </div>
      </div>
    </section>
  )
}
