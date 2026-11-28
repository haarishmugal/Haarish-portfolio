import Hero from './components/Hero'
import Navigation from './components/Navigation'
import Projects from './components/Projects'
import Starfield from './components/Starfield'
import About from './components/About'
import TechStack from './components/TechStack'
import Journey from './components/Journey'
import Contact from './components/Contact'
import Footer from './components/Footer'
import CommandPalette from './components/CommandPalette'
import GitHubSnapshot from './components/GitHubSnapshot'

export default function App() {
  return (
    <>
      <Starfield />
      <div className="relative z-10 min-h-svh">
        <Navigation />
        <main>
          <Hero />
          <Projects />
          <About />
          <TechStack />
          <GitHubSnapshot />
          <Journey />
          <Contact />
        </main>
        <Footer />
      </div>
      <CommandPalette />
    </>
  )
}
