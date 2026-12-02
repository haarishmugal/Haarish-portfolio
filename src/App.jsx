import Hero from './components/Hero'
import Navigation from './components/Navigation'
import About from './components/About'
import TechStack from './components/TechStack'
import Projects from './components/Projects'
import GitHubSnapshot from './components/GitHubSnapshot'
import Journey from './components/Journey'
import Certifications from './components/Certifications'
import Contact from './components/Contact'
import Footer from './components/Footer'
import CommandPalette from './components/CommandPalette'
import Starfield from './components/Starfield'

export default function App() {
  return (
    <>
      <Starfield />
      <div className="relative z-10 min-h-svh">
        <Navigation />
        <main>
          <Hero />
          <About />
          <TechStack />
          <Projects />
          <GitHubSnapshot />
          <Journey />
          <Certifications />
          <Contact />
        </main>
        <Footer />
      </div>
      <CommandPalette />
    </>
  )
}
