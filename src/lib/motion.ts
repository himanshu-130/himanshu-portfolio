import { useEffect, useRef, type RefObject } from 'react'

const reducedQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
export const prefersReduced = () => reducedQuery.matches

/**
 * One animation loop for every scroll effect. It runs only while something is still moving.
 * All reads happen before all writes, so layers never force extra layout work.
 */
interface Effect {
  read: (viewport: number) => void
  /** Returns true while it still has distance to cover */
  write: (ease: number) => boolean
}

const effects = new Set<Effect>()
let frame = 0
let last = 0

function tick(now: number) {
  const ease = 1 - Math.exp(-Math.min(now - last, 64) / 90)
  last = now
  const viewport = window.innerHeight
  for (const effect of effects) effect.read(viewport)
  let moving = false
  for (const effect of effects) moving = effect.write(ease) || moving
  frame = moving ? requestAnimationFrame(tick) : 0
}

function wake() {
  if (frame) return
  last = performance.now() - 16
  frame = requestAnimationFrame(tick)
}

function register(effect: Effect) {
  if (effects.size === 0) {
    window.addEventListener('scroll', wake, { passive: true })
    window.addEventListener('resize', wake)
    reducedQuery.addEventListener('change', wake)
  }
  effects.add(effect)
  wake()
  return () => {
    effects.delete(effect)
    if (effects.size === 0) {
      cancelAnimationFrame(frame)
      frame = 0
      window.removeEventListener('scroll', wake)
      window.removeEventListener('resize', wake)
      reducedQuery.removeEventListener('change', wake)
    }
  }
}

interface ParallaxOptions {
  /** Share of the scroll distance to move by. Positive lags behind the page, negative runs ahead. */
  speed: number
  axis?: 'x' | 'y'
  /** "top" is for page heroes and starts at zero before any scrolling, "center" is zero mid-screen */
  from?: 'top' | 'center'
}

/** Glides an element at its own speed. Position is measured on its parent, which must not move. */
export function useParallax<T extends HTMLElement>({ speed, axis = 'y', from = 'center' }: ParallaxOptions): RefObject<T | null> {
  const ref = useRef<T>(null)
  useEffect(() => {
    const el = ref.current
    const parent = el?.parentElement
    if (!el || !parent) return
    let target = 0
    let current = 0
    let first = true
    const unregister = register({
      read(viewport) {
        if (prefersReduced()) {
          target = 0
          return
        }
        const box = parent.getBoundingClientRect()
        if (!first && (box.bottom < -200 || box.top > viewport + 200)) return
        const distance = from === 'top' ? window.scrollY : viewport / 2 - (box.top + box.height / 2)
        target = distance * speed * (window.innerWidth < 768 ? 0.45 : 1)
      },
      write(ease) {
        const gap = target - current
        const moving = Math.abs(gap) > 0.1
        current = first || !moving ? target : current + gap * ease
        first = false
        el.style.transform = axis === 'x' ? `translate3d(${current}px,0,0)` : `translate3d(0,${current}px,0)`
        return moving
      },
    })
    return () => {
      unregister()
      el.style.transform = ''
    }
  }, [speed, axis, from])
  return ref
}

/** Writes how far an element has travelled up the screen (0 to 1) into its --p custom property. */
export function useProgress<T extends HTMLElement>(): RefObject<T | null> {
  const ref = useRef<T>(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    let target = 0
    let current = -1
    return register({
      read(viewport) {
        const box = el.getBoundingClientRect()
        const travelled = (viewport * 0.82 - box.top) / (box.height + viewport * 0.22)
        target = prefersReduced() ? 1 : Math.min(Math.max(travelled, 0), 1)
      },
      write(ease) {
        const gap = target - current
        if (gap === 0) return false
        const moving = current >= 0 && Math.abs(gap) > 0.001
        current = moving ? current + gap * ease : target
        el.style.setProperty('--p', current.toFixed(4))
        return moving
      },
    })
  }, [])
  return ref
}

/** Calls back on scroll and resize, at most once a frame. */
export function useScroll(callback: () => void) {
  const latest = useRef(callback)
  latest.current = callback
  useEffect(() => register({ read: () => latest.current(), write: () => false }), [])
}

let observer: IntersectionObserver | undefined

/** Adds .is-in the first time an element scrolls into view. */
export function observeReveal(el: Element) {
  observer ??= new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue
        entry.target.classList.add('is-in')
        observer!.unobserve(entry.target)
      }
    },
    { rootMargin: '0px 0px -10% 0px', threshold: 0.05 },
  )
  observer.observe(el)
  return () => observer!.unobserve(el)
}
