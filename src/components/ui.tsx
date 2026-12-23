import { useEffect, useRef, type CSSProperties, type MouseEvent, type ReactNode } from 'react'
import { Link, useLocation } from 'react-router'
import { Mail } from 'lucide-react'
import { profile } from '../data/portfolio'
import { observeReveal, prefersReduced } from '../lib/motion'

export const external = { target: '_blank', rel: 'noreferrer' } as const

// Brand marks are inlined because lucide-react no longer ships them.
export function GithubIcon({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 .5a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2c-3.3.7-4-1.6-4-1.6-.6-1.4-1.3-1.8-1.3-1.8-1.1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1.1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.8-1.6-2.7-.3-5.5-1.3-5.5-6 0-1.3.5-2.4 1.2-3.2-.1-.3-.5-1.5.1-3.2 0 0 1-.3 3.3 1.2a11.5 11.5 0 0 1 6 0c2.3-1.5 3.3-1.2 3.3-1.2.6 1.7.2 2.9.1 3.2.8.8 1.2 1.9 1.2 3.2 0 4.6-2.8 5.6-5.5 5.9.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A12 12 0 0 0 12 .5Z" />
    </svg>
  )
}

export function LinkedinIcon({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.95v5.66H9.36V9h3.41v1.56h.05c.47-.9 1.63-1.85 3.36-1.85 3.6 0 4.27 2.37 4.27 5.45v6.29ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.72v20.56C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.72V1.72C24 .77 23.2 0 22.22 0Z" />
    </svg>
  )
}

const socials = [
  { label: 'GitHub', href: profile.github, Icon: GithubIcon, props: external },
  { label: 'LinkedIn', href: profile.linkedin, Icon: LinkedinIcon, props: external },
  { label: 'Email', href: `mailto:${profile.email}`, Icon: Mail, props: {} },
]

/** GitHub, LinkedIn and email always appear together. */
export function SocialLinks({ named = false, className = '' }: { named?: boolean; className?: string }) {
  return (
    <ul className={`flex flex-wrap items-center gap-3 ${className}`}>
      {socials.map(({ label, href, Icon, props }) => (
        <li key={label}>
          <a href={href} {...props} className={named ? 'text-link' : 'icon-btn'} aria-label={named ? undefined : label}>
            <Icon size={named ? 17 : 20} aria-hidden="true" />
            {named && label}
          </a>
        </li>
      ))}
    </ul>
  )
}

/** Fades and lifts its content in the first time it scrolls into view. */
export function Reveal({ children, delay = 0, className = '', as: Tag = 'div' }: {
  children: ReactNode
  delay?: number
  className?: string
  as?: 'div' | 'li' | 'h2'
}) {
  const ref = useRef<HTMLElement>(null)
  useEffect(() => observeReveal(ref.current!), [])
  return (
    <Tag ref={ref as never} className={`reveal ${className}`} style={{ '--delay': `${delay}ms` } as CSSProperties}>
      {children}
    </Tag>
  )
}

/** Section title with the blade that ignites beside it. */
export function Heading({ id, children }: { id: string; children: ReactNode }) {
  const ref = useRef<HTMLHeadingElement>(null)
  useEffect(() => observeReveal(ref.current!), [])
  return (
    <h2 ref={ref} id={id} className="heading">
      <span className="heading-blade" aria-hidden="true" />
      <span className="heading-text">{children}</span>
    </h2>
  )
}

/** Goes to a home page section: a smooth scroll on the home page, a page change from anywhere else. */
export function SectionLink({ id, onClick, ...rest }: {
  id: string
  className?: string
  children: ReactNode
  onClick?: () => void
  'aria-current'?: 'location'
}) {
  const { pathname } = useLocation()
  const go = (event: MouseEvent) => {
    onClick?.()
    const section = document.getElementById(id)
    if (pathname !== '/' || !section || event.metaKey || event.ctrlKey || event.shiftKey) return
    event.preventDefault()
    window.history.replaceState(window.history.state, '', `/#${id}`)
    section.focus({ preventScroll: true })
    section.scrollIntoView({ behavior: prefersReduced() ? 'auto' : 'smooth' })
  }
  return <Link to={`/#${id}`} viewTransition onClick={go} {...rest} />
}

export function Tags({ items, label = 'Technologies' }: { items: string[]; label?: string }) {
  return (
    <ul className="tags" aria-label={label}>
      {items.map((item) => <li key={item}>{item}</li>)}
    </ul>
  )
}

export function usePageMeta(title: string, description: string) {
  useEffect(() => {
    document.title = title
    document.querySelector('meta[name="description"]')?.setAttribute('content', description)
  }, [title, description])
}
