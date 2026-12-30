import About from './components/About'
import Contact from './components/Contact'
import Home from './components/Home'
import Nav from './components/Nav'
import Projects from './components/Projects'
import Trail from './components/Trail'
import { profile } from './data'
import { useActiveSection } from './hooks/useActiveSection'

export default function App() {
  const active = useActiveSection()

  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-40 focus:bg-surface focus:px-3 focus:py-2">
        Skip to content
      </a>
      <Nav active={active} />
      <Trail active={active} />
      <main id="main" className="pr-4 pl-(--rail) wide:pr-[clamp(18px,5vw,64px)]">
        <Home />
        <About />
        <Projects />
        <Contact />
        <footer className="border-t border-line py-8 text-center text-[13px] text-muted">
          &copy; {new Date().getFullYear()} {profile.shortName}.
        </footer>
      </main>
    </>
  )
}
