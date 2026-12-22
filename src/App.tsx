import { useEffect, useState, type CSSProperties } from 'react'
import { ArrowRight, BadgeCheck, Download, GraduationCap, MapPin, Menu, X } from 'lucide-react'
import { profile, stats } from './data/portfolio'
import { Parallax, ScrollProgress, Tilt, useScrollFrame } from './components/effects'
import Sections, { GithubIcon, LinkedinIcon, Marquee } from './components/Sections'

const links = [
  'About', 'Skills', 'Projects', 'Publications',
  'Certifications', 'Achievements', 'Education', 'Contact',
].map((label) => ({ label, id: label.toLowerCase() }))

function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState('')

  useScrollFrame(() => {
    setScrolled(window.scrollY > 24)
    const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4
    let current = ''
    for (const { id } of links) {
      const top = document.getElementById(id)?.getBoundingClientRect().top
      if (top !== undefined && top <= window.innerHeight * 0.4) current = id
    }
    setActive(atBottom ? links[links.length - 1].id : current)
  })

  useEffect(() => {
    if (!open) return
    const onKey = (event: KeyboardEvent) => event.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  const linkProps = (id: string) => ({
    href: `#${id}`,
    'aria-current': active === id ? ('location' as const) : undefined,
    onClick: () => setOpen(false),
  })

  return (
    <header className={`nav ${scrolled || open ? 'is-scrolled' : ''}`}>
      <span className="nav-glass nav-glass-light" aria-hidden="true" />
      <span className="nav-glass nav-glass-heavy" aria-hidden="true" />
      <nav aria-label="Main" className="relative mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
        <a href="#top" className="flex items-center gap-3 font-semibold text-white" onClick={() => setOpen(false)}>
          <span className="grid h-9 w-9 place-items-center rounded-lg bg-gradient-to-br from-violet-500 to-blue-500 text-sm">
            {profile.initials}
          </span>
          <span className="lg:sr-only xl:not-sr-only">{profile.name}</span>
        </a>
        <ul className="hidden items-center lg:flex">
          {links.map(({ label, id }) => (
            <li key={id}><a {...linkProps(id)} className="nav-link">{label}</a></li>
          ))}
        </ul>
        <button
          type="button"
          className="grid h-10 w-10 place-items-center rounded-lg border border-white/10 text-zinc-200 lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
        </button>
      </nav>
      <div id="mobile-menu" className={`mobile-menu lg:hidden ${open ? 'is-open' : ''}`} inert={!open}>
        <ul className="grid gap-1 p-4">
          {links.map(({ label, id }) => (
            <li key={id}><a {...linkProps(id)} className="nav-link block py-3">{label}</a></li>
          ))}
        </ul>
      </div>
    </header>
  )
}

const enter = (ms: number) => ({ animationDelay: `${ms}ms` }) as CSSProperties

function Hero() {
  return (
    <section id="top" className="relative flex min-h-svh items-center overflow-hidden pt-28 pb-20">
      <Parallax>
        <div className="hero-grid" />
        <div className="orb -top-40 -left-40 bg-violet-600/35" />
        <div className="orb orb-slow top-1/4 -right-48 bg-blue-600/30" />
        <div className="orb -bottom-72 left-1/3 bg-indigo-600/25" />
      </Parallax>

      <div className="relative mx-auto grid w-full max-w-6xl items-center gap-16 px-5 sm:px-8 lg:grid-cols-[1.3fr_1fr]">
        <div>
          {profile.badge && (
            <p className="enter mb-6 inline-flex items-center gap-2 rounded-full border border-violet-400/30 bg-violet-500/10 px-4 py-1.5 text-sm font-medium text-violet-200" style={enter(100)}>
              <BadgeCheck size={16} aria-hidden="true" /> {profile.badge}
            </p>
          )}
          <h1 className="enter text-5xl leading-[1.05] font-bold tracking-tight sm:text-7xl" style={enter(220)}>
            <span className="name-gradient" data-text={profile.name}>{profile.name}</span>
          </h1>
          <p className="enter mt-6 text-lg font-medium text-zinc-200 sm:text-xl" style={enter(360)}>{profile.headline}</p>
          <p className="enter mt-4 max-w-xl leading-8 text-zinc-400" style={enter(480)}>{profile.intro}</p>
          <div className="enter mt-10 flex flex-wrap items-center gap-4" style={enter(620)}>
            <a href="#projects" className="btn btn-primary">
              View Projects <ArrowRight size={18} aria-hidden="true" />
            </a>
            <a href={profile.resume} download className="btn btn-ghost">
              <Download size={18} aria-hidden="true" /> Download Resume
            </a>
          </div>
          <div className="enter mt-8 flex gap-3" style={enter(760)}>
            <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub profile" className="icon-btn"><GithubIcon /></a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn profile" className="icon-btn"><LinkedinIcon /></a>
          </div>
        </div>

        <div className="enter mx-auto w-full max-w-sm" style={enter(500)}>
          <Tilt>
            <div className="relative p-8 text-center [transform-style:preserve-3d]">
              <div className="lift-lg mx-auto grid h-32 w-32 place-items-center rounded-3xl bg-gradient-to-br from-violet-500 to-blue-500 text-4xl font-bold text-white shadow-2xl shadow-violet-600/30">
                {profile.initials}
              </div>
              <p className="lift-md mt-7 text-2xl font-semibold text-white">{profile.name}</p>
              <p className="mt-3 flex items-center justify-center gap-2 text-sm text-zinc-400">
                <GraduationCap size={16} aria-hidden="true" /> {profile.university} · {profile.years}
              </p>
              <p className="mt-2 flex items-center justify-center gap-2 text-sm text-zinc-400">
                <MapPin size={16} aria-hidden="true" /> {profile.location}
              </p>
              <dl className="lift-sm mt-8 grid grid-cols-3 gap-2 border-t border-white/10 pt-6">
                {stats.map((stat) => (
                  <div key={stat.label} className="flex flex-col-reverse">
                    <dt className="mt-1 text-[11px] leading-tight text-zinc-500">{stat.label}</dt>
                    <dd className="text-xl font-bold text-white">{stat.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </Tilt>
        </div>
      </div>
    </section>
  )
}

export default function App() {
  return (
    <>
      <a href="#main" className="skip-link">Skip to content</a>
      <ScrollProgress />
      <Navbar />
      <main id="main">
        <Hero />
        <Marquee />
        <Sections />
      </main>
      <footer className="border-t border-white/5 py-10 text-center text-sm text-zinc-500">
        © {new Date().getFullYear()} {profile.name}
      </footer>
    </>
  )
}
