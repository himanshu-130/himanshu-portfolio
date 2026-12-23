import { useEffect, useRef, useState } from 'react'
import { Link, Outlet, ScrollRestoration, useLocation } from 'react-router'
import { Menu, X } from 'lucide-react'
import { profile } from '../data/portfolio'
import { useScroll } from '../lib/motion'
import { SectionLink, SocialLinks } from './ui'

const links = [
  { id: 'projects', label: 'Projects' },
  { id: 'publications', label: 'Research' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'contact', label: 'Contact' },
]

function Nav() {
  const { pathname } = useLocation()
  const [open, setOpen] = useState(false)
  const [solid, setSolid] = useState(false)
  const [active, setActive] = useState('')
  const progress = useRef<HTMLDivElement>(null)

  useScroll(() => {
    const root = document.documentElement
    const max = root.scrollHeight - window.innerHeight
    progress.current?.style.setProperty('transform', `scaleX(${max > 0 ? Math.min(window.scrollY / max, 1) : 0})`)
    setSolid(window.scrollY > 24)
    let current = ''
    for (const { id } of links) {
      const top = document.getElementById(id)?.getBoundingClientRect().top
      if (top !== undefined && top <= window.innerHeight * 0.4) current = id
    }
    if (current && max - window.scrollY < 4) current = 'contact'
    setActive(current)
  })

  useEffect(() => setOpen(false), [pathname])

  useEffect(() => {
    if (!open) return
    const onKey = (event: KeyboardEvent) => event.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    document.documentElement.classList.add('menu-open')
    return () => {
      window.removeEventListener('keydown', onKey)
      document.documentElement.classList.remove('menu-open')
    }
  }, [open])

  const items = (className: string) =>
    links.map(({ id, label }) => (
      <li key={id}>
        <SectionLink id={id} className={className} onClick={() => setOpen(false)} aria-current={active === id ? 'location' : undefined}>
          {label}
        </SectionLink>
      </li>
    ))

  return (
    <header className={`nav ${solid || open ? 'is-solid' : ''}`}>
      <div ref={progress} className="nav-progress" aria-hidden="true" />
      <nav aria-label="Main" className="wrap flex h-18 items-center justify-between gap-6">
        <Link to="/" viewTransition className="nav-name" onClick={() => setOpen(false)}>
          <span className="nav-blade" aria-hidden="true" />
          {profile.name}
        </Link>
        <ul className="hidden items-center gap-1 lg:flex">{items('nav-link')}</ul>
        <SocialLinks className="ml-auto hidden sm:flex lg:ml-0 lg:max-xl:hidden" />
        <button
          type="button"
          className="icon-btn lg:hidden"
          aria-expanded={open}
          aria-controls="menu"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
        </button>
      </nav>
      <div id="menu" className={`menu lg:hidden ${open ? 'is-open' : ''}`} inert={!open}>
        <ul>{items('menu-link')}</ul>
        <SocialLinks named className="gap-x-6" />
      </div>
    </header>
  )
}

export default function Shell() {
  const { pathname } = useLocation()
  const main = useRef<HTMLElement>(null)
  const previous = useRef(pathname)

  // Move keyboard and screen reader focus to the new page after a route change.
  useEffect(() => {
    if (previous.current === pathname) return
    previous.current = pathname
    main.current?.focus({ preventScroll: true })
  }, [pathname])

  return (
    <>
      <a href="#main" className="skip-link">Skip to content</a>
      <Nav />
      <main id="main" ref={main} tabIndex={-1}>
        <Outlet />
      </main>
      <footer className="footer">
        <div className="wrap flex flex-col gap-6 py-10 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} {profile.name}</p>
          <SocialLinks named className="gap-x-6" />
        </div>
      </footer>
      {/* Every first load has the key "default", so use the path there or pages would share a position. */}
      <ScrollRestoration getKey={(location) => (location.key === 'default' ? location.pathname : location.key)} />
    </>
  )
}
