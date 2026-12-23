import type { ReactNode } from 'react'

/*
 * Every scene is drawn on a 960 x 420 stage and shares one looping timeline with four slots.
 * `Slot` lights its content up in its slot, `Beam` ignites on the way into the next one.
 * The timing lives in scenes.css. Without animation everything simply shows in its final state.
 */

type SlotNumber = 1 | 2 | 3 | 4

export function Slot({ at, children }: { at: SlotNumber; children: ReactNode }) {
  return <g className={`slot slot-${at}`}>{children}</g>
}

export function Beam({ to, d }: { to: 2 | 3 | 4; d: string }) {
  return (
    <g className={`beam beam-${to}`}>
      <path className="beam-halo" pathLength={1} d={d} />
      <path className="beam-core" pathLength={1} d={d} />
    </g>
  )
}

export function Label({ x, y = 388, children }: { x: number; y?: number; children: string }) {
  return <text className="t-label" x={x} y={y} textAnchor="middle">{children}</text>
}

/** Rows of placeholder text */
export function Lines({ x, y, widths, gap = 16, className = 'f-mute' }: {
  x: number
  y: number
  widths: number[]
  gap?: number
  className?: string
}) {
  return (
    <>
      {widths.map((width, i) => (
        <rect key={i} className={className} x={x} y={y + i * gap} width={width} height="6" rx="3" />
      ))}
    </>
  )
}

export function Tick({ x, y }: { x: number; y: number }) {
  return <path className="s-saber" strokeWidth="4" d={`M${x - 8} ${y}l6 7 11-14`} />
}

export function Cross({ x, y }: { x: number; y: number }) {
  return <path className="s-alert" strokeWidth="4" d={`M${x - 7} ${y - 7}l14 14M${x + 7} ${y - 7}l-14 14`} />
}
