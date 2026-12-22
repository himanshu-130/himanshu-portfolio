import { useEffect, useRef, type CSSProperties, type ReactNode } from 'react'

const REDUCED = '(prefers-reduced-motion: reduce)'

/** Calls `onFrame` at most once per animation frame while scrolling or resizing. */
export function useScrollFrame(onFrame: () => void) {
  const callback = useRef(onFrame)
  callback.current = onFrame

  useEffect(() => {
    let frame = 0
    const request = () => {
      if (!frame) {
        frame = requestAnimationFrame(() => {
          frame = 0
          callback.current()
        })
      }
    }
    request()
    window.addEventListener('scroll', request, { passive: true })
    window.addEventListener('resize', request)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', request)
      window.removeEventListener('resize', request)
    }
  }, [])
}

export function ScrollProgress() {
  const bar = useRef<HTMLDivElement>(null)
  useScrollFrame(() => {
    const max = document.documentElement.scrollHeight - window.innerHeight
    const progress = max > 0 ? Math.min(window.scrollY / max, 1) : 0
    if (bar.current) bar.current.style.transform = `scaleX(${progress})`
  })
  return <div ref={bar} className="scroll-progress" aria-hidden="true" />
}

/** Background layer that scrolls more slowly than the content above it. */
export function Parallax({ children }: { children: ReactNode }) {
  const layer = useRef<HTMLDivElement>(null)
  useScrollFrame(() => {
    const el = layer.current
    if (!el || window.scrollY > window.innerHeight * 1.5) return
    const speed = window.matchMedia(REDUCED).matches ? 0 : window.innerWidth < 768 ? 0.12 : 0.35
    el.style.transform = `translate3d(0, ${window.scrollY * speed}px, 0)`
  })
  return (
    <div ref={layer} className="pointer-events-none absolute inset-0" aria-hidden="true">
      {children}
    </div>
  )
}

type RevealProps = {
  children: ReactNode
  delay?: number
  className?: string
  as?: 'div' | 'li'
}

/** Fades and slides its content in the first time it enters the viewport. */
export function Reveal({ children, delay = 0, className = '', as = 'div' }: RevealProps) {
  const ref = useRef<HTMLElement>(null)
  const Tag = as as 'div'

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add('is-visible')
          observer.disconnect()
        }
      },
      { threshold: 0.1, rootMargin: '0px 0px -40px 0px' },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <Tag
      ref={ref as React.RefObject<HTMLDivElement>}
      className={`reveal ${className}`}
      style={{ '--delay': `${delay}ms` } as CSSProperties}
    >
      {children}
    </Tag>
  )
}

const MAX_TILT = 8

/** 3D tilt with a cursor-following glare. Mouse only; off for reduced motion. */
export function Tilt({ children, className = '' }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)')
    const reduced = window.matchMedia(REDUCED)
    let frame = 0

    const reset = () => {
      cancelAnimationFrame(frame)
      el.classList.remove('is-tilting')
      el.style.removeProperty('--rx')
      el.style.removeProperty('--ry')
    }
    const move = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse' || !finePointer.matches || reduced.matches) return
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        // Measured on the untransformed wrapper so the tilt cannot jitter at the edges.
        const box = el.getBoundingClientRect()
        const x = Math.min(Math.max((event.clientX - box.left) / box.width, 0), 1)
        const y = Math.min(Math.max((event.clientY - box.top) / box.height, 0), 1)
        el.classList.add('is-tilting')
        el.style.setProperty('--rx', `${(0.5 - y) * 2 * MAX_TILT}deg`)
        el.style.setProperty('--ry', `${(x - 0.5) * 2 * MAX_TILT}deg`)
        el.style.setProperty('--gx', `${x * box.width}px`)
        el.style.setProperty('--gy', `${y * box.height}px`)
      })
    }

    el.addEventListener('pointermove', move)
    el.addEventListener('pointerleave', reset)
    return () => {
      reset()
      el.removeEventListener('pointermove', move)
      el.removeEventListener('pointerleave', reset)
    }
  }, [])

  return (
    <div ref={ref} className="tilt h-full">
      <div className={`tilt-card h-full ${className}`}>
        <span className="tilt-fx" aria-hidden="true">
          <span className="tilt-glare" />
          <span className="tilt-shine" />
        </span>
        {children}
      </div>
    </div>
  )
}
