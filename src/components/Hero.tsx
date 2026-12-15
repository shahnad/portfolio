import { motion } from 'framer-motion'
import { ArrowRight, Download, Mail } from 'lucide-react'
import { profile } from '../data/portfolio'
import { GithubIcon, LinkedinIcon, StackOverflowIcon } from './Icons'

const fadeUp = (d: number) => ({
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0 },
  transition: { delay: d, duration: 0.5, ease: [0.22, 1, 0.36, 1] as const },
})

const keyFacts = [
  { value: '8+ years', label: 'React & TypeScript' },
  { value: 'Team of 5', label: 'Engineers led' },
  { value: '6 countries', label: 'Client delivery' },
  { value: '15 days', label: 'Notice period' },
]

export default function Hero({ ready }: { ready: boolean }) {
  if (!ready) return <section id="home" className="section hero" />
  const [first, ...rest] = profile.name.split(' ')

  return (
    <section id="home" className="section hero">
      <div>
        <motion.div {...fadeUp(0.05)} className="badge">
          {profile.available && <span className="pulse" />}
          {profile.available ? profile.relocation : profile.location}
        </motion.div>

        <motion.h1 {...fadeUp(0.12)} className="hero-name">
          {first} <span className="grad-text">{rest.join(' ')}</span>
        </motion.h1>

        <motion.p {...fadeUp(0.2)} className="hero-role">
          {profile.headline.split(' · ').map((part, i) => (<span key={part} className="nowrap">{i > 0 && ' · '}{part}</span>))}
        </motion.p>
        <motion.p {...fadeUp(0.26)} className="hero-stack">{profile.stackLine}</motion.p>

        <motion.p {...fadeUp(0.32)} className="hero-tagline">{profile.tagline}</motion.p>

        <motion.dl {...fadeUp(0.38)} className="hero-facts">
          {keyFacts.map((f) => (
            <div key={f.value}>
              <dt>{f.value}</dt>
              <dd>{f.label}</dd>
            </div>
          ))}
        </motion.dl>

        <motion.div {...fadeUp(0.44)} className="hero-actions">
          <a href="#projects" className="btn btn-primary">View selected work <ArrowRight size={18} /></a>
          <a href={profile.resumeUrl} className="btn btn-ghost" download={profile.resumeFileName}><Download size={18} /> Download resume</a>
        </motion.div>

        <motion.div {...fadeUp(0.5)} className="hero-socials">
          <a className="icon-btn" href={profile.socials.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><LinkedinIcon /></a>
          <a className="icon-btn" href={profile.socials.github} target="_blank" rel="noreferrer" aria-label="GitHub"><GithubIcon /></a>
          <a className="icon-btn" href={profile.socials.stackoverflow} target="_blank" rel="noreferrer" aria-label="Stack Overflow"><StackOverflowIcon /></a>
          <a className="icon-btn" href={`mailto:${profile.email}`} aria-label="Email"><Mail size={19} /></a>
        </motion.div>
      </div>

      <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.15, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}>
        <div className="hero-photo">
          <img src={profile.photo} alt={`${profile.name}, ${profile.headline}`} />
        </div>
      </motion.div>
    </section>
  )
}
