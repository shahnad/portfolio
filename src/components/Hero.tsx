import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, Download, Mail } from 'lucide-react'
import { profile, techMarquee } from '../data/portfolio'
import { Magnetic } from './Effects'
import { GithubIcon, LinkedinIcon, StackOverflowIcon } from './Icons'

function useTypewriter(words: string[]) {
  const [text, setText] = useState('')
  const [i, setI] = useState(0)
  const [del, setDel] = useState(false)
  useEffect(() => {
    const word = words[i % words.length]
    const done = !del && text === word
    const t = setTimeout(() => {
      if (done) return setDel(true)
      if (del && text === '') { setDel(false); setI((n) => n + 1); return }
      setText(del ? word.slice(0, text.length - 1) : word.slice(0, text.length + 1))
    }, done ? 1600 : del ? 40 : 85)
    return () => clearTimeout(t)
  }, [text, del, i, words])
  return text
}

const fadeUp = (d: number) => ({ initial: { opacity: 0, y: 30 }, animate: { opacity: 1, y: 0 }, transition: { delay: d, duration: 0.7, ease: [0.22, 1, 0.36, 1] as const } })

export default function Hero({ ready }: { ready: boolean }) {
  const role = useTypewriter(profile.roles)
  const inner = techMarquee.slice(0, 4)
  const outer = techMarquee.slice(4, 9)
  if (!ready) return <section id="home" className="section hero" />

  return (
    <section id="home" className="section hero">
      <div>
        <motion.div {...fadeUp(0.1)} className="badge">
          {profile.available && <span className="pulse" />}
          {profile.available ? profile.relocation : profile.location}
        </motion.div>
        <motion.p {...fadeUp(0.2)} className="hero-hello">{'<hello world />'} I'm</motion.p>
        <h1 className="hero-name">
          {profile.name.split('').map((c, i) => (
            <motion.span key={i} className={`char ${i >= profile.name.indexOf(' ') ? 'grad-text' : ''}`} initial={{ opacity: 0, y: 80, rotateX: -90 }} animate={{ opacity: 1, y: 0, rotateX: 0 }} transition={{ delay: 0.3 + i * 0.045, type: 'spring', stiffness: 120, damping: 12 }}>
              {c === ' ' ? ' ' : c}
            </motion.span>
          ))}
        </h1>
        <motion.div {...fadeUp(0.7)} className="hero-role">
          <span style={{ color: 'var(--muted)' }}>I'm a </span>
          <span className="grad-text">{role}</span>
          <span className="caret" />
        </motion.div>
        <motion.p {...fadeUp(0.85)} className="hero-tagline">{profile.tagline}</motion.p>
        <motion.div {...fadeUp(1)} className="hero-actions">
          <Magnetic><a href="#projects" className="btn btn-primary">View my work <ArrowRight size={18} /></a></Magnetic>
          <Magnetic><a href={profile.resumeUrl} className="btn btn-ghost" download={profile.resumeFileName}><Download size={18} /> Resume</a></Magnetic>
        </motion.div>
        <motion.div {...fadeUp(1.15)} className="hero-socials">
          <a className="icon-btn" href={profile.socials.github} target="_blank" rel="noreferrer" aria-label="GitHub"><GithubIcon /></a>
          <a className="icon-btn" href={profile.socials.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><LinkedinIcon /></a>
          <a className="icon-btn" href={profile.socials.stackoverflow} target="_blank" rel="noreferrer" aria-label="Stack Overflow"><StackOverflowIcon /></a>
          <a className="icon-btn" href={`mailto:${profile.email}`} aria-label="Email"><Mail size={19} /></a>
        </motion.div>
      </div>

      <motion.div initial={{ opacity: 0, scale: 0.7 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.5, duration: 1, ease: [0.22, 1, 0.36, 1] }}>
        <motion.div className="orbit-wrap" animate={{ y: [0, -16, 0] }} transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}>
          <div className="orbit-ring r2">
            {outer.map((t, i) => {
              const a = (i / outer.length) * Math.PI * 2
              return <span key={t} className="orbit-chip" style={{ left: `${50 + 50 * Math.cos(a)}%`, top: `${50 + 50 * Math.sin(a)}%` }}>{t}</span>
            })}
          </div>
          <div className="orbit-ring r1">
            {inner.map((t, i) => {
              const a = (i / inner.length) * Math.PI * 2 + 0.6
              return <span key={t} className="orbit-chip" style={{ left: `${50 + 50 * Math.cos(a)}%`, top: `${50 + 50 * Math.sin(a)}%`, color: 'var(--accent)' }}>{t}</span>
            })}
          </div>
          <div className="orbit-core has-photo"><img className="orbit-photo" src={profile.photo} alt={profile.name} /></div>
        </motion.div>
      </motion.div>

      <motion.a href="#about" className="scroll-hint" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.6 }}>
        <div className="mouse"><span /></div>scroll
      </motion.a>
    </section>
  )
}
