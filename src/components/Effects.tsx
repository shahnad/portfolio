import { useEffect, useRef, useState } from 'react'
import { motion, useMotionValue, useSpring, useScroll, AnimatePresence } from 'framer-motion'
import { profile } from '../data/portfolio'

/** Animated aurora blobs, grid, grain and an interactive particle network. */
export function Background() {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current!
    const ctx = canvas.getContext('2d')!
    let w = 0, h = 0, raf = 0
    const mouse = { x: -9999, y: -9999 }
    type P = { x: number; y: number; vx: number; vy: number; r: number }
    let pts: P[] = []

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio, 2)
      w = window.innerWidth; h = window.innerHeight
      canvas.width = w * dpr; canvas.height = h * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      const n = Math.min(90, Math.floor((w * h) / 16000))
      pts = Array.from({ length: n }, () => ({
        x: Math.random() * w, y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.35, vy: (Math.random() - 0.5) * 0.35, r: Math.random() * 1.6 + 0.6,
      }))
    }
    const onMove = (e: MouseEvent) => { mouse.x = e.clientX; mouse.y = e.clientY }

    const tick = () => {
      ctx.clearRect(0, 0, w, h)
      for (const p of pts) {
        p.x += p.vx; p.y += p.vy
        if (p.x < 0 || p.x > w) p.vx *= -1
        if (p.y < 0 || p.y > h) p.vy *= -1
        const dx = p.x - mouse.x, dy = p.y - mouse.y, d = Math.hypot(dx, dy)
        if (d < 120) { p.x += dx / d; p.y += dy / d }
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
        ctx.fillStyle = 'rgba(200,190,255,0.7)'; ctx.fill()
      }
      for (let i = 0; i < pts.length; i++)
        for (let j = i + 1; j < pts.length; j++) {
          const a = pts[i], b = pts[j], d = Math.hypot(a.x - b.x, a.y - b.y)
          if (d < 130) {
            ctx.strokeStyle = `rgba(124,92,255,${(1 - d / 130) * 0.35})`
            ctx.lineWidth = 0.6
            ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke()
          }
        }
      raf = requestAnimationFrame(tick)
    }
    resize(); tick()
    window.addEventListener('resize', resize)
    window.addEventListener('mousemove', onMove)
    return () => { cancelAnimationFrame(raf); window.removeEventListener('resize', resize); window.removeEventListener('mousemove', onMove) }
  }, [])

  return (
    <div className="bg-layer" aria-hidden>
      <div className="blob blob-1" />
      <div className="blob blob-2" />
      <div className="blob blob-3" />
      <div className="grid-overlay" />
      <canvas ref={ref} className="bg-canvas" />
      <div className="noise" />
    </div>
  )
}

export function Cursor() {
  const x = useMotionValue(-500), y = useMotionValue(-500)
  const gx = useSpring(x, { stiffness: 80, damping: 20 }), gy = useSpring(y, { stiffness: 80, damping: 20 })
  const dx = useSpring(x, { stiffness: 900, damping: 40 }), dy = useSpring(y, { stiffness: 900, damping: 40 })
  const [big, setBig] = useState(false)
  useEffect(() => {
    const move = (e: MouseEvent) => {
      x.set(e.clientX); y.set(e.clientY)
      setBig(!!(e.target as HTMLElement).closest('a,button,input,textarea'))
    }
    window.addEventListener('mousemove', move)
    return () => window.removeEventListener('mousemove', move)
  }, [x, y])
  return (
    <>
      <motion.div className="cursor-glow" style={{ x: gx, y: gy }} />
      <motion.div className="cursor-dot" style={{ x: dx, y: dy }} animate={{ scale: big ? 3.2 : 1 }} />
    </>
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
const WORD_MS = 380
const LOADER_MS = WELCOME.length * WORD_MS + 700

export function Loader({ onDone }: { onDone: () => void }) {
  const [show, setShow] = useState(true)
  const [w, setW] = useState(0)
  useEffect(() => {
    const iv = setInterval(() => setW((n) => Math.min(n + 1, WELCOME.length - 1)), WORD_MS)
    const t = setTimeout(() => setShow(false), LOADER_MS)
    return () => { clearInterval(iv); clearTimeout(t) }
  }, [])
  const word = WELCOME[w]
  return (
    <AnimatePresence onExitComplete={onDone}>
      {show && (
        <motion.div className="loader" exit={{ clipPath: 'inset(0 0 100% 0)' }} transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}>
          <div style={{ textAlign: 'center' }}>
            <div className="loader-word">
              <AnimatePresence mode="wait">
                <motion.span key={word.lang} lang={word.lang} className="grad-text" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -24 }} transition={{ duration: 0.18 }}>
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

/** Button/element that gently follows the cursor. */
export function Magnetic({ children, strength = 0.35 }: { children: React.ReactNode; strength?: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const x = useSpring(0, { stiffness: 200, damping: 15 }), y = useSpring(0, { stiffness: 200, damping: 15 })
  return (
    <motion.div
      ref={ref}
      style={{ x, y, display: 'inline-block' }}
      onMouseMove={(e) => {
        const r = ref.current!.getBoundingClientRect()
        x.set((e.clientX - r.left - r.width / 2) * strength)
        y.set((e.clientY - r.top - r.height / 2) * strength)
      }}
      onMouseLeave={() => { x.set(0); y.set(0) }}
    >
      {children}
    </motion.div>
  )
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
