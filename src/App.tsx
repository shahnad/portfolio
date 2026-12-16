import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUp } from 'lucide-react'
import { Background, Loader, ScrollProgress } from './components/Effects'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import { About, Skills, Projects, Experience, Contact } from './components/Sections'
import { profile } from './data/portfolio'

export default function App() {
  const [ready, setReady] = useState(false)
  const [showTop, setShowTop] = useState(false)

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 700)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      <Loader onDone={() => setReady(true)} />
      <Background />
      <ScrollProgress />
      {ready && <Navbar />}
      <main>
        <Hero ready={ready} />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Contact />
      </main>
      <footer className="footer">
        <div>© {new Date().getFullYear()} {profile.name} · Team Lead &amp; Senior Frontend Engineer</div>
        {/* Free hits.sh counter: counts page loads on the live site only, so local testing doesn't add to it. */}
        {import.meta.env.PROD && (
          <img
            className="visit-counter"
            src="https://hits.sh/pf-7q4k2x.github.io/home.svg?label=Visits&color=8b6dff&labelColor=1b1b2f&style=flat-square"
            alt="Number of visits to this portfolio"
            height={20}
            loading="lazy"
          />
        )}
      </footer>
      <AnimatePresence>
        {showTop && (
          <motion.a href="#home" className="back-top" aria-label="Back to top" initial={{ scale: 0, rotate: -90 }} animate={{ scale: 1, rotate: 0 }} exit={{ scale: 0 }} whileHover={{ y: -4 }}>
            <ArrowUp size={20} />
          </motion.a>
        )}
      </AnimatePresence>
    </>
  )
}
