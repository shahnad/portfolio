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

// "Welcome" in the languages I speak, ending in English.
const WELCOME = [
  { text: 'സ്വാഗതം', lang: 'ml' },
  { text: 'स्वागत है', lang: 'hi' },
  { text: 'வரவேற்கிறோம்', lang: 'ta' },
  { text: 'أهلاً وسهلاً', lang: 'ar' },
  { text: 'Welcome', lang: 'en' },
]
const WORD_MS = 200
const LOADER_MS = WELCOME.length * WORD_MS + 300
const SEEN_KEY = 'welcome-seen'

export function Loader({ onDone }: { onDone: () => void }) {
  // Returning visitors in the same session skip the welcome entirely.
  const [show, setShow] = useState(() => sessionStorage.getItem(SEEN_KEY) !== '1')
  const [w, setW] = useState(0)
  useEffect(() => {
    if (!show) { onDone(); return }
    sessionStorage.setItem(SEEN_KEY, '1')
    const iv = setInterval(() => setW((n) => Math.min(n + 1, WELCOME.length - 1)), WORD_MS)
    const t = setTimeout(() => setShow(false), LOADER_MS)
    return () => { clearInterval(iv); clearTimeout(t) }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])
  const word = WELCOME[w]
  return (
    <AnimatePresence onExitComplete={onDone}>
      {show && (
        <motion.div className="loader" exit={{ clipPath: 'inset(0 0 100% 0)' }} transition={{ duration: 0.45, ease: [0.76, 0, 0.24, 1] }}>
          <div style={{ textAlign: 'center' }}>
            <div className="loader-word">
              <AnimatePresence mode="wait">
                <motion.span key={word.lang} lang={word.lang} className="grad-text" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -24 }} transition={{ duration: 0.12 }}>
                  {word.text}
                </motion.span>
              </AnimatePresence>
            </div>
            <div className="loader-sub">to {profile.name}'s portfolio</div>
            <div className="loader-bar" style={{ margin: '18px auto 0' }}>
              <motion.div initial={{ width: 0 }} animate={{ width: '100%' }} transition={{ duration: LOADER_MS / 1000, ease: 'easeInOut' }} />
            </div>
          </div>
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
