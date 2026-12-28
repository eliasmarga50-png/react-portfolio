import Navigation from './components/Navigation.jsx'
import SiteFooter from './components/SiteFooter.jsx'
import About from './sections/About.jsx'
import Hero from './sections/Hero.jsx'

export default function App() {
  return (
    <>
      <Navigation />
      <main>
        <Hero />
        <About />
      </main>
      <SiteFooter />
    </>
  )
}
