import type { CSSProperties, ReactNode } from 'react'
import { useParallax } from '../lib/motion'

/** A full-size background layer that moves at its own speed. Its parent must be positioned. */
export function Layer({ speed, axis, className = '', children }: {
  speed: number
  axis?: 'x' | 'y'
  className?: string
  children?: ReactNode
}) {
  const ref = useParallax<HTMLDivElement>({ speed, axis, from: 'top' })
  return <div ref={ref} className={`layer-bg ${className}`} aria-hidden="true">{children}</div>
}

export type BackdropId = 'waves' | 'versus' | 'stack' | 'text' | 'link' | 'smog' | 'road'

const range = (count: number) => Array.from({ length: count }, (_, i) => i)
const circle = (cx: number, cy: number, r: number) => `M${cx - r} ${cy}a${r} ${r} 0 1 0 ${r * 2} 0a${r} ${r} 0 1 0 ${-r * 2} 0`

/** Line drawings on a 1200 x 800 field: `far` is the dense back layer, `near` the few bright lines in front. */
const drawings: Record<BackdropId, { far: string[]; near: string[] }> = {
  waves: {
    far: range(11).map((i) => circle(900, 380, 60 + i * 58)),
    near: [circle(900, 380, 150), circle(900, 380, 382)],
  },
  versus: {
    far: range(8).flatMap((i) => [circle(560, 400, 60 + i * 62), circle(1060, 400, 60 + i * 62)]),
    near: [circle(560, 400, 250), circle(1060, 400, 250)],
  },
  stack: {
    far: range(9).map((i) => `M${560 + i * 34} ${90 + i * 52}h420v230h-420z`),
    near: ['M628 194h420v230h-420z'],
  },
  text: {
    far: range(17).map((i) => `M620 ${90 + i * 40}h${[520, 460, 500, 300, 480, 540, 410][i % 7]}`),
    near: ['M620 290h500', 'M620 530h410'],
  },
  link: {
    far: range(9).map((i) => `M480 ${240 + i * 40}C700 ${240 + i * 40} 800 ${400 - (i - 4) * 90} 1120 ${240 + i * 40}`),
    near: [circle(480, 400, 90), circle(1120, 400, 90)],
  },
  smog: {
    far: range(13).map((i) => `M300 ${110 + i * 48}${range(6).map((k) => `q90 ${k % 2 ? 46 : -46} 180 0`).join('')}`),
    near: ['M300 302q90-46 180 0t180 0 180 0 180 0 180 0'],
  },
  road: {
    far: range(13).map((i) => `M860 220L${120 + i * 125} 820`),
    near: ['M860 220L370 820', 'M860 220L1370 820', 'M300 220H1300'],
  },
}

/** Layered hero background for the detail pages. */
export function Backdrop({ id, word }: { id: BackdropId; word: string }) {
  const { far, near } = drawings[id]
  return (
    <div className="backdrop" aria-hidden="true">
      <Layer speed={0.3} className="bg-glow" />
      <Layer speed={0.22} className="bg-grid" />
      <Layer speed={0.4} className="backdrop-far">
        <svg viewBox="0 0 1200 800" preserveAspectRatio="xMaxYMid slice">
          {far.map((d) => <path key={d} d={d} />)}
        </svg>
      </Layer>
      <Layer speed={0.12} className="backdrop-near">
        <svg viewBox="0 0 1200 800" preserveAspectRatio="xMaxYMid slice">
          {near.map((d) => <path key={d} d={d} />)}
        </svg>
      </Layer>
      <Layer speed={-0.22} axis="x" className="backdrop-word"><span style={{ '--letters': word.length } as CSSProperties}>{word}</span></Layer>
    </div>
  )
}
