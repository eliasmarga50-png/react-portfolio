import Navigation from './components/Navigation.jsx'
import SiteFooter from './components/SiteFooter.jsx'
import About from './sections/About.jsx'
import Hero from './sections/Hero.jsx'
import Skills from './sections/Skills.jsx'
import Projects from './sections/Projects.jsx'
import CurrentlyBuilding from './sections/CurrentlyBuilding.jsx'
import PlannedProjects from './sections/PlannedProjects.jsx'
import Contact from './sections/Contact.jsx'

export default function App() {
  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <Navigation />
      <main id="main-content">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <CurrentlyBuilding />
        <PlannedProjects />
        <Contact />
      </main>
      <SiteFooter />
    </>
  )
}
