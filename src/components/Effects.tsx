import { useEffect, useState } from 'react'
import { motion, useSpring, useScroll, AnimatePresence } from 'framer-motion'
import { profile } from '../data/portfolio'

/** Calm background: two soft glows and a faint grid. */
export function Background() {
  return (
    <div className="bg-layer" aria-hidden>
      <div className="blob blob-1" />
      <div className="blob blob-2" />
      <div className="grid-overlay" />
    </div>
  )
}

export function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30 })
  return <motion.div className="progress-bar" style={{ scaleX }} />
}

// Branded splash screen: name, title and a short progress bar, shown once per browser session.
const LOADER_MS = 1000
const SEEN_KEY = 'intro-seen'

export function Loader({ onDone }: { onDone: () => void }) {
  // Returning visitors in the same session skip the splash entirely.
  const [show, setShow] = useState(() => sessionStorage.getItem(SEEN_KEY) !== '1')
  useEffect(() => {
    if (!show) { onDone(); return }
    sessionStorage.setItem(SEEN_KEY, '1')
    const t = setTimeout(() => setShow(false), LOADER_MS)
    return () => clearTimeout(t)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])
  return (
    <AnimatePresence onExitComplete={onDone}>
      {show && (
        <motion.div className="loader" role="status" aria-label={`Loading ${profile.name}'s portfolio`} exit={{ opacity: 0 }} transition={{ duration: 0.35 }}>
          <motion.div style={{ textAlign: 'center' }} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35 }}>
            <div className="loader-name">{profile.name}</div>
            <div className="loader-sub">{profile.headline}</div>
            <div className="loader-bar">
              <motion.div initial={{ width: 0 }} animate={{ width: '100%' }} transition={{ duration: LOADER_MS / 1000, ease: 'easeInOut' }} />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

/** Plain inline wrapper (the cursor-following effect was removed for a calmer feel). */
export function Magnetic({ children }: { children: React.ReactNode; strength?: number }) {
  return <div style={{ display: 'inline-block' }}>{children}</div>
}

/** Updates --mx / --my so .spot cards get a moving spotlight. */
export const spotlight = (e: React.MouseEvent<HTMLElement>) => {
  const r = e.currentTarget.getBoundingClientRect()
  e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`)
  e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`)
}

export function SectionHead({ eyebrow, title }: { eyebrow: string; title: React.ReactNode }) {
  return (
    <motion.div className="section-head" initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-80px' }} transition={{ duration: 0.7 }}>
      <div className="eyebrow">{eyebrow}</div>
      <h2 className="section-title">{title}</h2>
    </motion.div>
  )
}
