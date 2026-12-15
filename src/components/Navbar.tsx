import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X } from 'lucide-react'

const links = ['home', 'about', 'skills', 'projects', 'experience', 'contact']

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState('home')
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' },
    )
    links.forEach((id) => { const el = document.getElementById(id); if (el) obs.observe(el) })
    return () => { window.removeEventListener('scroll', onScroll); obs.disconnect() }
  }, [])

  return (
    <>
      <motion.nav className={`nav ${scrolled ? 'scrolled' : ''}`} initial={{ y: -80, opacity: 0, x: '-50%' }} animate={{ y: 0, opacity: 1, x: '-50%' }} transition={{ delay: 0.2, duration: 0.6 }} style={{ transform: undefined }}>
        <ul className="nav-links">
          {links.map((l) => (
            <li key={l}>
              <a href={`#${l}`} className={active === l ? 'active' : ''}>
                {active === l && <motion.span layoutId="pill" className="nav-pill" transition={{ type: 'spring', stiffness: 400, damping: 32 }} />}
                {l[0].toUpperCase() + l.slice(1)}
              </a>
            </li>
          ))}
        </ul>
        <a href="#contact" className="nav-cta">Contact</a>
        <button className="menu-btn" aria-label="Open menu" onClick={() => setOpen(true)}><Menu size={20} /></button>
      </motion.nav>

      <AnimatePresence>
        {open && (
          <motion.div className="mobile-menu" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <button className="menu-btn" style={{ position: 'absolute', top: 28, right: 28 }} aria-label="Close menu" onClick={() => setOpen(false)}><X size={20} /></button>
            {links.map((l, i) => (
              <motion.a key={l} href={`#${l}`} onClick={() => setOpen(false)} initial={{ y: 30, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: i * 0.06 }} className={active === l ? 'grad-text' : ''}>
                {l[0].toUpperCase() + l.slice(1)}
              </motion.a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
