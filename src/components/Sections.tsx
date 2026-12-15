import { useEffect, useRef, useState } from 'react'
import { motion, useInView, useScroll, useTransform, animate } from 'framer-motion'
import { Code2, Layers, Server, Wrench, ExternalLink, Send, Mail, MapPin, Sparkles, Users, GraduationCap, Award, Languages, Plane, Phone } from 'lucide-react'
import { about, skills, techMarquee, projects, experience, profile, type Project } from '../data/portfolio'
import { SectionHead, spotlight, Magnetic } from './Effects'
import { GithubIcon, LinkedinIcon, NpmIcon, StackOverflowIcon } from './Icons'

const reveal = (i = 0) => ({
  initial: { opacity: 0, y: 50 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-60px' },
  transition: { delay: i * 0.1, duration: 0.7, ease: [0.22, 1, 0.36, 1] as const },
})

/* ---------------- About ---------------- */
function Counter({ to, suffix }: { to: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true })
  const [v, setV] = useState(0)
  useEffect(() => {
    if (!inView) return
    const c = animate(0, to, { duration: 2, ease: 'easeOut', onUpdate: (n) => setV(Math.round(n)) })
    return () => c.stop()
  }, [inView, to])
  return <span ref={ref}>{v}{suffix}</span>
}

export function About() {
  return (
    <section id="about" className="section">
      <SectionHead eyebrow="About" title={<>Engineering leader who <span className="grad-text">still ships code</span></>} />
      <div className="about-grid">
        <div className="about-text">
          {about.paragraphs.map((p, i) => <motion.p key={i} {...reveal(i)}>{p}</motion.p>)}
          <motion.div {...reveal(2)} style={{ display: 'flex', alignItems: 'center', gap: 10, color: 'var(--muted)' }}>
            <MapPin size={18} color="var(--accent)" /> Based in {profile.location}
          </motion.div>
          <motion.div {...reveal(2)} style={{ display: 'flex', alignItems: 'center', gap: 10, color: 'var(--muted)', marginTop: 10 }}>
            <Plane size={18} color="var(--accent)" /> {profile.relocation}
          </motion.div>
        </div>
        <div className="stats">
          {about.stats.map((s, i) => (
            <motion.div key={s.label} {...reveal(i)} className="glass stat spot" onMouseMove={spotlight}>
              <div className="stat-value grad-text"><Counter to={s.value} suffix={s.suffix} /></div>
              <div className="stat-label">{s.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
      <div className="skills-grid" style={{ marginTop: 40 }}>
        <motion.div {...reveal(0)} className="glass skill-card spot" onMouseMove={spotlight}>
          <div className="skill-head"><div className="skill-icon"><GraduationCap size={22} /></div><h3>Education</h3></div>
          <p style={{ fontWeight: 600 }}>{about.education.degree}</p>
          <p style={{ color: 'var(--accent)', fontFamily: 'var(--font-mono)', fontSize: 13, margin: '4px 0 10px' }}>{about.education.period}</p>
          <p style={{ color: 'var(--muted)', fontSize: 14 }}>{about.education.school}</p>
          <p style={{ color: 'var(--muted)', fontSize: 14, marginTop: 8 }}>{about.education.note}</p>
        </motion.div>
        <motion.div {...reveal(1)} className="glass skill-card spot" onMouseMove={spotlight}>
          <div className="skill-head"><div className="skill-icon"><Award size={22} /></div><h3>Certifications</h3></div>
          <ul style={{ color: 'var(--muted)', fontSize: 14, paddingLeft: 18, display: 'grid', gap: 8 }}>
            {about.certifications.map((c) => <li key={c}>{c}</li>)}
          </ul>
        </motion.div>
        <motion.div {...reveal(2)} className="glass skill-card spot" onMouseMove={spotlight}>
          <div className="skill-head"><div className="skill-icon"><Languages size={22} /></div><h3>Languages</h3></div>
          <ul style={{ color: 'var(--muted)', fontSize: 14, paddingLeft: 18, display: 'grid', gap: 8 }}>
            {about.languages.map((l) => <li key={l}>{l}</li>)}
          </ul>
        </motion.div>
      </div>
    </section>
  )
}

/* ---------------- Skills ---------------- */
const icons = { code: Code2, layers: Layers, server: Server, sparkles: Sparkles, wrench: Wrench, users: Users }

export function Skills() {
  const half = Math.ceil(techMarquee.length / 2)
  const rows = [techMarquee.slice(0, half), techMarquee.slice(half)]
  return (
    <section id="skills" className="section">
      <SectionHead eyebrow="Expertise" title={<>Skills &amp; <span className="grad-text">technologies</span></>} />
      <div className="skills-grid">
        {skills.map((g, gi) => {
          const Icon = icons[g.icon]
          return (
            <motion.div key={g.title} {...reveal(gi)} className="glass skill-card spot" onMouseMove={spotlight}>
              <div className="skill-head">
                <div className="skill-icon"><Icon size={22} /></div>
                <h3>{g.title}</h3>
              </div>
              <div className="tags" style={{ margin: 0 }}>
                {g.items.map((s, si) => (
                  <motion.span key={s} className="tag" initial={{ opacity: 0, scale: 0.8 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: 0.2 + si * 0.04 }}>{s}</motion.span>
                ))}
              </div>
            </motion.div>
          )
        })}
      </div>
      {rows.map((row, ri) => (
        <div key={ri} className={`marquee ${ri ? 'reverse' : ''}`}>
          <div className="marquee-track">
            {[...row, ...row].map((t, i) => <span key={i} className="tech-pill">✦ {t}</span>)}
          </div>
        </div>
      ))}
    </section>
  )
}

/* ---------------- Projects ---------------- */
function ProjectCard({ p, i }: { p: Project; i: number }) {
  return (
    <motion.article
      {...reveal(i % 3)}
      className={`glass project spot ${p.featured ? 'featured' : ''}`}
      onMouseMove={spotlight}
    >
      <div className={`project-art ${p.images?.length ? 'has-shot' : 'placeholder'}`} style={{ background: `linear-gradient(135deg, ${p.gradient[0]}, ${p.gradient[1]})` }}>
        {p.images?.length ? (
          p.images.slice(0, 2).map((src, k) => (
            <img key={src} src={src} alt={`${p.title} screenshot${p.images!.length > 1 ? ` ${k + 1}` : ''}`} loading="lazy" className={`project-shot ${k === 1 ? 'alt' : ''}`} />
          ))
        ) : (
          <>
            <span className="placeholder-title">{p.title}</span>
            <span className="placeholder-meta">{p.tags.slice(0, 3).join(' · ')}</span>
          </>
        )}
        {p.featured && <span className="featured-badge">★ Featured</span>}
      </div>
      <div className="project-body">
        <div style={{ color: 'var(--accent)', fontFamily: 'var(--font-mono)', fontSize: 12, marginBottom: 6 }}>{p.meta}</div>
        <h3>{p.title}</h3>
        <p>{p.description}</p>
        <div className="tags">{p.tags.map((t) => <span key={t} className="tag">{t}</span>)}</div>
        <div className="project-links">
          {p.live && <a href={p.live} target="_blank" rel="noreferrer"><ExternalLink size={16} /> {p.liveLabel ?? 'Live demo'}</a>}
          {p.code && <a href={p.code} target="_blank" rel="noreferrer"><GithubIcon size={16} /> Source</a>}
        </div>
      </div>
    </motion.article>
  )
}

const INITIAL_PROJECTS = 8

export function Projects() {
  const [showAll, setShowAll] = useState(false)
  const visible = showAll ? projects : projects.slice(0, INITIAL_PROJECTS)
  return (
    <section id="projects" className="section">
      <SectionHead eyebrow="Selected work" title={<>Projects I've <span className="grad-text">built and led</span></>} />
      <div className="projects-grid">
        {visible.map((p, i) => <ProjectCard key={p.title} p={p} i={i} />)}
      </div>
      {projects.length > INITIAL_PROJECTS && (
        <div style={{ display: 'flex', justifyContent: 'center', marginTop: 36 }}>
          <button
            type="button"
            className="btn btn-ghost"
            onClick={() => {
              if (showAll) document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })
              setShowAll(!showAll)
            }}
          >
            {showAll ? 'Show fewer projects' : `Show all ${projects.length} projects`}
          </button>
        </div>
      )}
    </section>
  )
}

/* ---------------- Experience ---------------- */
export function Experience() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 75%', 'end 60%'] })
  const scaleY = useTransform(scrollYProgress, [0, 1], [0, 1])
  return (
    <section id="experience" className="section">
      <SectionHead eyebrow="Experience" title={<>Professional <span className="grad-text">experience</span></>} />
      <div className="timeline" ref={ref}>
        <div className="timeline-line-bg" />
        <motion.div className="timeline-line" style={{ scaleY }} />
        {experience.map((e, i) => (
          <motion.div key={e.role} initial={{ opacity: 0, x: 60 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, margin: '-80px' }} transition={{ duration: 0.7, delay: 0.1 }} className="glass tl-item spot" onMouseMove={spotlight}>
            <motion.span className="tl-dot" initial={{ scale: 0 }} whileInView={{ scale: 1 }} viewport={{ once: true }} transition={{ delay: 0.3 + i * 0.05, type: 'spring' }} />
            <div className="tl-top">
              <div><h3>{e.role}</h3><div className="tl-company">{e.company}</div><div style={{ color: 'var(--muted)', fontSize: 14, marginTop: 4 }}>{e.summary}</div></div>
              <span className="tl-period">{e.period}</span>
            </div>
            <ul>{e.points.map((pt) => <li key={pt}>{pt}</li>)}</ul>
          </motion.div>
        ))}
      </div>
    </section>
  )
}

/* ---------------- Contact ---------------- */
type SendStatus = 'idle' | 'sending' | 'sent' | 'error'

export function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [status, setStatus] = useState<SendStatus>('idle')

  const openMailApp = () => {
    const body = encodeURIComponent(`${form.message}\n\n— ${form.name} (${form.email})`)
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent('Hello from your portfolio')}&body=${body}`
  }

  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (!profile.contactFormKey) return openMailApp()
    // Hidden "botcheck" box: real visitors never tick it, spam bots usually do.
    const botcheck = (e.currentTarget.elements.namedItem('botcheck') as HTMLInputElement | null)?.checked
    if (botcheck) return
    setStatus('sending')
    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: profile.contactFormKey,
          subject: `Portfolio: new message from ${form.name}`,
          from_name: 'Portfolio contact form',
          name: form.name,
          email: form.email,
          replyto: form.email,
          message: form.message,
        }),
      })
      const data = await res.json().catch(() => ({}))
      if (!res.ok || !data.success) throw new Error(data.message || `HTTP ${res.status}`)
      setStatus('sent')
      setForm({ name: '', email: '', message: '' })
    } catch {
      setStatus('error')
    }
  }
  return (
    <section id="contact" className="section">
      <SectionHead eyebrow="Contact" title={<>Let's <span className="grad-text">talk</span></>} />
      <motion.div {...reveal()} className="glass contact-wrap">
        <div style={{ position: 'relative' }}>
          <p className="contact-big">Open to Team Lead and <span className="grad-text">Senior Frontend roles</span></p>
          <p style={{ color: 'var(--muted)', marginTop: 16 }}>Based in India and ready to relocate to Dubai, UAE, with a 15-day notice period. Send a message or reach me directly; I usually reply within a day.</p>
          <div className="contact-info">
            <a href={`mailto:${profile.email}`}><Mail size={18} color="var(--accent)" /> {profile.email}</a>
            <a href={`tel:${profile.phone.replace(/\s/g, '')}`}><Phone size={18} color="var(--accent)" /> {profile.phone}</a>
            <div><MapPin size={18} color="var(--accent)" /> {profile.location}</div>
            <div><Plane size={18} color="var(--accent)" /> {profile.relocation}</div>
          </div>
          <p className="contact-label">Find me online</p>
          <div className="contact-socials">
            {[
              { label: 'GitHub', handle: 'github.com/shahnad', href: profile.socials.github, Icon: GithubIcon },
              { label: 'LinkedIn', handle: 'in/shahnad-s', href: profile.socials.linkedin, Icon: LinkedinIcon },
              { label: 'Stack Overflow', handle: 'users/9840345', href: profile.socials.stackoverflow, Icon: StackOverflowIcon },
              { label: 'npm', handle: 'react-edit-to-html', href: profile.socials.npm, Icon: NpmIcon },
            ].map(({ label, handle, href, Icon }) => (
              <a key={label} className="social-card" href={href} target="_blank" rel="noreferrer">
                <span className="social-icon"><Icon /></span>
                <span><strong>{label}</strong><small>{handle}</small></span>
              </a>
            ))}
          </div>
        </div>
        <form className="form" onSubmit={submit}>
          {(['name', 'email'] as const).map((f) => (
            <div className="field" key={f}>
              <input id={f} type={f === 'email' ? 'email' : 'text'} placeholder=" " required value={form[f]} onChange={(e) => setForm({ ...form, [f]: e.target.value })} />
              <label htmlFor={f}>Your {f}</label>
            </div>
          ))}
          <div className="field">
            <textarea id="message" placeholder=" " required value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} />
            <label htmlFor="message">Your message</label>
          </div>
          <input type="checkbox" name="botcheck" tabIndex={-1} autoComplete="off" aria-hidden="true" style={{ display: 'none' }} />
          <Magnetic strength={0.2}>
            <button type="submit" className="btn btn-primary" disabled={status === 'sending'}>
              {status === 'sending' ? 'Sending…' : 'Send message'} <Send size={17} />
            </button>
          </Magnetic>
          <div aria-live="polite" style={{ minHeight: 22, fontSize: 14 }}>
            {status === 'sent' && <span style={{ color: 'var(--accent)' }}>✓ Thanks! Your message was sent. I'll get back to you soon.</span>}
            {status === 'error' && (
              <span style={{ color: 'var(--pink)' }}>
                Sorry, that didn't send.{' '}
                <a href={`mailto:${profile.email}`} style={{ textDecoration: 'underline' }}>Email me directly</a> instead.
              </span>
            )}
          </div>
        </form>
      </motion.div>
    </section>
  )
}
